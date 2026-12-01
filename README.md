# 1LoB VS Analytics

Static, six-language dashboard for alliance VS performance. Open `docs/index.html` in a browser or serve the `docs` directory with `python -m http.server --directory docs 8000`.

## Publish

Requires Git and GitHub CLI (`gh`). From this directory on Windows, run `powershell -ExecutionPolicy Bypass -File .\publish.ps1`. The script creates a new public repository and configures GitHub Pages to publish from `main:/docs`. It does not overwrite an existing repository. A Git identity must be configured. GitHub may take a short while to deploy; check its Actions tab. The website URL is printed by the script.

**Public access:** names, scores and stable player identifiers in the data file are publicly readable. The noindex meta tag is not authentication. Do not publish if private access is required.

## Update weekly scores

After publishing, run `powershell -ExecutionPolicy Bypass -File .\update.ps1` and enter an absolute CSV path when prompted. Alternatively run `python tools/import_scores.py "C:\path\weekly.csv"`, commit `docs/data/history.js`, and push. Only the normalized dataset is committed. CSVs are ignored. The importer validates headers, dates, duplicate identifiers, integers and missing values. It merges by week and player UID, preserves earlier weeks, and requires `--replace` (or `-Replace` for the update script) to overwrite changed data for an existing week. Multiple CSVs or a quoted glob are supported by the Python importer. Re-importing identical data does not change history.

## Data validation

Every push to `main` runs `.github/workflows/deploy.yml`: `tools/validate_history.py` checks `docs/data/history.js` (format, Monday-dated sorted weeks, unique player IDs, integer scores) and compares it with the previous version. A removed week or invalid data fails the run and the site is not deployed; the previous version stays online and GitHub emails a failure notice. A sharp drop in players or a change to an older week only produces a warning. Requires GitHub Pages source set to "GitHub Actions". Run locally with `python tools/validate_history.py [--previous old.js]`.

## Leagues and week tags

Push/save marks are set in LWMap (VS page → "Semaines push / save"), stored in its `progression.sqlite3` (table `vs_week_tags`) and published as `docs/data/tags.js` (`window.VS_TAGS = {"schema":1,"weeks":{"2026-11-16":{"tag":"push","note":"…"}}}`); saving starts a GitHub sync. LWMap's table is the whole truth: a mark removed there disappears online.

`docs/data/config.js` is edited by hand by the repository owner (on GitHub: open the file, click the pencil, commit). LWMap never writes it. Its `weekTags` remain a manual fallback; `tags.js` wins for the same week.

```js
window.VS_CONFIG = {
  "league": {"starts": ["2026-10-19"], "weeks": 4},
  "weekTags": {
    "2026-11-16": {"tag": "push", "note": "optional comment"},
    "2026-11-23": {"tag": "save"}
  }
};
```

- `league.starts`: Monday of a league start, used only for weeks outside the leagues read in game (`league.js`). Leagues then repeat every `weeks` weeks.
- `weekTags`: Monday of the week → `push` or `save`, with an optional note. Keep the JSON valid (double quotes, no trailing comma); the validation workflow refuses an invalid file and the site keeps its previous version.
- The dashboard shows league/week numbers in the calendar, table titles, chart axes and player history, shades tagged weeks on weekly charts, adds a "Weekly totals by league" chart, and offers Current league, Previous league, Push weeks and Save weeks shortcuts. Tags never change how scores are computed.

## League data (`docs/data/league.js`)

Written by LWMap (`lwmap/modules/vs/vs_league.py`, published with `history.js` by `vs_github.py`), from the game's own league screen data (`DataCenter.LeagueMatchManager`). LWMap keeps every league it has seen in the `vs_league` table of its `progression.sqlite3`; `league.js` keeps every published league.

```js
window.VS_LEAGUE = {"schema": 1, "seasons": [{
  "season": 39, "start": "2026-11-16", "weeks": 4, "week": 3, "group": "27_3_1",
  "up": 0, "down": 5, "own": "<our alliance id>", "observed": "2026-12-01T09:44Z",
  "alliances": [{"id": "…", "server": 1670, "tag": "HOT4", "name": "…", "rank": 1, "position": 1, "move": 0, "results": [1, 1], "wins": 2}],
  "duels": {"2": [[{"id": "…", "tag": "1LoB", "days": 6, "points": 13, "score": 12889452312}, {"…": "opponent"}]]}
}]};
```

- A league seen only as "previous league" has standings but no `duels`.
- Weeks inside a known league use its real number and dates everywhere on the dashboard; other weeks fall back to `config.js` (`league.starts`), numbered from the first known league.
- League format: week 1 is drawn at random (`position`, draw slot) and pairs 1-2, 3-4…; each later week pairs, inside each group of identical results so far, the alliances in draw order. Places follow that tree (week-1 result first, then draw order). Relegation and promotion count wins: with 16 alliances over 4 weeks exactly 1 + 4 alliances finish with 0 or 1 win, the 5 relegated places (league 38 confirmed it, `move` = game `upOrDown`, 2 = relegated). Hence "safe from 2 wins".
- The League tab shows our duels (duel points, 7 of 13 win a duel; next opponent for each own result, assuming current point leads hold), the group standings with draw slot and status (safe / at risk / relegated / promoted), duel points, days won and average alliance score (finished weeks only), group strength, top players over the league weeks, every duel of the group and the league history.
- Validation refuses an invalid `league.js` or a league removed from it.

## Kill tracking (`docs/data/kills.js`)

LWMap (`lwmap/modules/vs/vs_kills.py`) takes one snapshot of every current member's all-time kill counter per game day, 2 minutes after the 02:00 UTC reset or as soon as the game and LWMap run (the game's member list request, `AlRank`, as used by its War Report). It is kept in `progression.sqlite3` (`vs_kill_snapshots`) and published with the other files. Kills of day D are the D+1 snapshot minus the D snapshot; a week runs from its Monday snapshot to the next Monday's. A day without both snapshots is not measured; days using a snapshot taken more than 1 h late are marked `~`. Published days are never rewritten (the validation refuses it).

## Statistical definitions

- The week is identified by its Monday date; daily observations are Monday–Saturday. Official weekly scores are independent of the sum of daily observations. Missing values are not zeros. No missing weekly score is reconstructed.
- Each player is indexed by a string UID. The name displayed is the latest known name, and observed name changes retain their first observation date. The selected period limits scores, not name history.
- Scope defaults to all players observed in the selected period. The optional recent-score scope retains players with a recorded daily or official weekly score in the final imported week of the selected period (including zero). It is not a membership roster. Totals and percentages are computed for the selected scope.
- Average/median/maximum use observed scores only. Trend compares the final two selected weeks with official scores and is unavailable when the prior score is zero or missing. The rolling mean requires four consecutive available observations within the period. CV is population standard deviation divided by mean, for at least two observed weekly scores and a positive mean. Lower CV means greater stability, not necessarily better performance.
- Goals are optional, in millions of points, and saved in the browser. Attainment denominators include known scores (including zero); missing scores are excluded. A blank or zero goal disables the rate. No alliance-wide target is assumed.
- Weekly metrics, ranks, coverage and weekly charts exclude weeks with no official weekly score anywhere in the dataset. The latest official-score week is shown in the period summary. Last week and Last 4 weeks select the latest one or four weeks with official scores. Current week selects the current UTC Monday week, with no fallback to older data. First visit opens Scores on Current week if imported, otherwise Last week; the active tab, period, custom dates, player scope, selected player, comparisons, table search/sort and heatmap week are saved locally in the browser. Reset restores the default period and filters. Daily statistics use all observed daily scores in the selected period, including the current week. Scores and Overview use the global period; the calendar updates that period. No weekly total is inferred from daily scores.
- The heatmap compares daily scores with the configured daily target or the mean for that day among the selected players and week. It uses thresholds 40%, 70%, and 100%. Gray indicates missing. Profile comparison uses official weekly scores.
- Scores and identifiers are not proof of activity, absence or alliance membership. Historical gaps may reflect incomplete observations.

## Dependencies

Plotly.js 3.3.1 (MIT), bundled locally. Native HTML/CSS/JS tables, no build step or external CDN. See `docs/assets/LICENSE-Plotly.txt`.

### Scores calendar

Scores consolidates the former Daily Analysis, Leaderboard and Activity tabs into three fixed views (Daily scores, Performance, Activity). The calendar and global period selectors share one selection; click a week, Shift-click a range, Ctrl/Command-click to toggle individual weeks, or use the shortcuts. Exact non-consecutive selections are remembered. For multiple weeks, Daily scores offers Average (default) or Cumulative, remembered in the browser. Day columns and the weekly score use the selected aggregation; absent observations are excluded, zeros are counted. The heatmap always uses weekday means and the alliance total card remains cumulative. In a daily-only period, the provisional weekly average uses each recorded week’s daily sum, excluding weeks without any observations. The table displays only one total: official scores where the period includes official weeks, otherwise a clearly labelled provisional sum of recorded daily scores. Performance hides redundant averages, median, best week and sparklines for a single week. Daily goal attainment columns are omitted from the score table; the heatmap shows the daily target. Goals and reset are in the header Settings menu. Scores uses its own calendar, search and compact scope control; Overview retains period and scope; Players has no period controls: all known players and their full history are available, independently of the selected calendar period. Daily evolution shows dated Monday–Saturday observations, including the current partial week, while Average by day uses weekday means. Weekly and comparison charts continue to use official weekly scores. Ranks are calculated for the selected numeric metric; the official rank is retained separately. The same scope, search and selected period apply to all three views. Missing scores never count as zero or as failed goals. Default daily goal is 7.2 million, with custom preferences preserved. Overview retains historical daily charts. New visitors open Scores on the current week if imported, otherwise the latest official week. Existing browser preferences are migrated; each preset remembers its own sort. Selected CSV and full-history CSV/JSON exports remain available.
