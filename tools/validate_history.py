#!/usr/bin/env python3
"""Validate docs/data/history.js, optionally against the previous published version.

Errors (exit code 1) block the deployment: the file is unreadable, its structure is
invalid, or weeks present in the previous version have disappeared.
Warnings are reported without blocking: older weeks were modified, or the number of
players in a week dropped sharply.
"""
import argparse, datetime as dt, json, os, sys
from pathlib import Path

PREFIX = 'window.VS_DATA = '
CONFIG_PREFIX = 'window.VS_CONFIG = '
DEFAULT = Path(__file__).resolve().parents[1] / 'docs/data/history.js'
DEFAULT_CONFIG = DEFAULT.with_name('config.js')
TAGS = ('push', 'save')
MAX_INT = 2**53 - 1
PLAYER_DROP = 0.2  # warn when a week loses more than 20% of its rows


def parse(text, prefix=PREFIX):
    if not text.startswith(prefix) or not text.rstrip().endswith(';'):
        raise ValueError(f'file must start with {prefix!r} and end with ";"')
    return json.loads(text[len(prefix):].rstrip()[:-1])


def monday(value):
    try:
        d = dt.date.fromisoformat(value)
    except (TypeError, ValueError):
        return False
    return d.weekday() == 0


def check_config(cfg, errors):
    """League cycle and push/save week tags, edited by hand in docs/data/config.js."""
    if not isinstance(cfg, dict):
        errors.append('config: must be an object'); return
    league = cfg.get('league')
    if not isinstance(league, dict):
        errors.append('config: "league" must be an object')
    else:
        starts = league.get('starts')
        if not isinstance(starts, list) or not starts or not all(monday(s) for s in starts):
            errors.append('config: league.starts must be a non-empty list of Monday dates (YYYY-MM-DD)')
        weeks = league.get('weeks')
        if type(weeks) is not int or weeks < 1:
            errors.append('config: league.weeks must be a positive integer')
    tags = cfg.get('weekTags', {})
    if not isinstance(tags, dict):
        errors.append('config: "weekTags" must be an object'); return
    for key, value in tags.items():
        if not monday(key): errors.append(f'config: week tag {key!r} is not a Monday date (YYYY-MM-DD)')
        if not isinstance(value, dict) or value.get('tag') not in TAGS:
            errors.append(f'config: week {key}: tag must be one of {", ".join(TAGS)}')
        elif 'note' in value and not isinstance(value['note'], str):
            errors.append(f'config: week {key}: note must be text')


def score(v):
    return v is None or (type(v) is int and 0 <= v <= MAX_INT)


def check_structure(data, errors):
    if not isinstance(data, dict) or data.get('schema') != 1:
        errors.append('schema must be 1'); return
    weeks = data.get('weeks')
    if not isinstance(weeks, list) or not weeks:
        errors.append('"weeks" must be a non-empty list'); return
    latest_allowed = dt.date.today() + dt.timedelta(days=7)
    previous = None
    for wi, w in enumerate(weeks):
        where = f'week #{wi}'
        if not isinstance(w, dict):
            errors.append(f'{where}: not an object'); continue
        try:
            start = dt.date.fromisoformat(w.get('start'))
        except (TypeError, ValueError):
            errors.append(f'{where}: invalid start date {w.get("start")!r}'); continue
        where = f'week {w["start"]}'
        if start.weekday() != 0: errors.append(f'{where}: start is not a Monday')
        if start > latest_allowed: errors.append(f'{where}: start is in the future')
        if previous and start <= previous: errors.append(f'{where}: weeks are not sorted or duplicated')
        previous = start
        rows = w.get('rows')
        if not isinstance(rows, list) or not rows:
            errors.append(f'{where}: "rows" must be a non-empty list'); continue
        seen = set()
        for ri, r in enumerate(rows):
            rw = f'{where}, row {ri + 1}'
            if not isinstance(r, dict):
                errors.append(f'{rw}: not an object'); continue
            uid = r.get('id')
            if not isinstance(uid, str) or not uid.isdigit(): errors.append(f'{rw}: invalid player id {uid!r}')
            elif uid in seen: errors.append(f'{rw}: duplicate player id {uid}')
            seen.add(uid)
            if not isinstance(r.get('name'), str) or not r['name'].strip(): errors.append(f'{rw}: missing player name')
            rank = r.get('rank')
            if rank is not None and not (type(rank) is int and rank >= 1): errors.append(f'{rw}: invalid rank {rank!r}')
            if not score(r.get('weekly')): errors.append(f'{rw}: invalid weekly score {r.get("weekly")!r}')
            daily = r.get('daily')
            if not isinstance(daily, list) or len(daily) != 6 or not all(score(v) for v in daily):
                errors.append(f'{rw}: "daily" must be 6 scores (integer or null)')


def compare(old, new, errors, warnings):
    old_weeks = {w['start']: w for w in old.get('weeks', []) if isinstance(w, dict) and 'start' in w}
    new_weeks = {w['start']: w for w in new['weeks']}
    for key in sorted(set(old_weeks) - set(new_weeks)):
        errors.append(f'week {key} was removed')
    # The two most recent weeks may legitimately be corrected by LWMap.
    settled = sorted(old_weeks)[:-2]
    for key in sorted(set(old_weeks) & set(new_weeks)):
        before, after = len(old_weeks[key].get('rows', [])), len(new_weeks[key]['rows'])
        if before and after < before * (1 - PLAYER_DROP):
            warnings.append(f'week {key}: players dropped from {before} to {after}')
        if key in settled and old_weeks[key] != new_weeks[key]:
            warnings.append(f'week {key}: older week was modified')


def report(errors, warnings, info):
    gha = os.environ.get('GITHUB_ACTIONS') == 'true'
    for kind, items in (('error', errors), ('warning', warnings)):
        for msg in items:
            print(f'::{kind} file=docs/data/history.js::{msg}' if gha else f'{kind.upper()}: {msg}')
    print(info)
    summary = os.environ.get('GITHUB_STEP_SUMMARY')
    if summary:
        lines = ['## Data validation', '', info, '']
        lines += [f'- :x: {m}' for m in errors] + [f'- :warning: {m}' for m in warnings]
        if not errors and not warnings: lines.append(':white_check_mark: No issue found.')
        with open(summary, 'a', encoding='utf-8') as f: f.write('\n'.join(lines) + '\n')


def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument('file', nargs='?', type=Path, default=DEFAULT)
    p.add_argument('--previous', type=Path, help='previous version of history.js to compare with')
    p.add_argument('--config', type=Path, default=DEFAULT_CONFIG, help='league and week tag configuration')
    args = p.parse_args()
    errors, warnings = [], []
    try:
        data = parse(args.file.read_text(encoding='utf-8'))
    except (OSError, ValueError) as exc:
        report([f'unreadable data: {exc}'], [], 'Validation failed.'); return 1
    check_structure(data, errors)
    try:
        check_config(parse(args.config.read_text(encoding='utf-8'), CONFIG_PREFIX), errors)
    except (OSError, ValueError) as exc:
        errors.append(f'config: unreadable ({exc})')
    if not errors and args.previous:
        try:
            compare(parse(args.previous.read_text(encoding='utf-8')), data, errors, warnings)
        except (OSError, ValueError) as exc:
            warnings.append(f'previous version not comparable: {exc}')
    weeks = data.get('weeks') if isinstance(data, dict) else None
    info = 'Validation failed.' if errors else (f'{len(weeks)} weeks, {weeks[0]["start"]} to {weeks[-1]["start"]}, '
            f'{len(weeks[-1]["rows"])} players in the latest week.')
    report(errors, warnings, info)
    return 1 if errors else 0


if __name__ == '__main__':
    sys.exit(main())
