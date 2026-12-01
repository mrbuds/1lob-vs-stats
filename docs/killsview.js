/* Kills view of the Scores tab, and the player's kill chart. Data: data/kills.js, published by LWMap: one snapshot of every member's all-time
   kill counter per game day, taken after the 02:00 UTC reset.
   Kills of day D = counter(D+1 snapshot) - counter(D snapshot). Nothing is interpolated. */
const KILL_LATE_MS=3600000;
const killSnaps=new Map((window.VS_KILLS?.schema===1&&Array.isArray(window.VS_KILLS.snapshots)?window.VS_KILLS.snapshots:[]).filter(s=>typeof s?.day==='string'&&Number.isFinite(s.at)&&s.kills).map(s=>[s.day,s]));
const killDays=[...killSnaps.keys()].sort();
const killNames=window.VS_KILLS?.names||{};
const killName=id=>players.get(id)?.name??killNames[id]??id;
const killLate=s=>s.at-Date.parse(s.day+'T02:00:00Z')>KILL_LATE_MS;
const killMonday=d=>sheetDate(d,-(new Date(d+'T00:00:00Z').getUTCDay()+6)%7);
function killDelta(from,to,id){const a=from?.kills[id],b=to?.kills[id];return Number.isFinite(a)&&Number.isFinite(b)&&b>=a?b-a:null;}
// One game day: needs the snapshots at both ends. approx when either one was taken late.
function killDay(d,id){const a=killSnaps.get(d),b=killSnaps.get(sheetDate(d,1)),v=killDelta(a,b,id);return v==null?null:{v,approx:killLate(a)||killLate(b)};}
// A week: first to last snapshot between its Monday reset and the next one (gaps inside do not matter).
function killWeek(monday){const end=sheetDate(monday,7),days=killDays.filter(d=>d>=monday&&d<=end),first=killSnaps.get(days[0]),last=killSnaps.get(days.at(-1)),measured=days.length>1;
  const full=measured&&first.day===monday&&last.day===end&&!killLate(first)&&!killLate(last);
  return {first,last,measured,full,value:id=>measured?killDelta(first,last,id):null};}
const killDateTime=ms=>new Intl.DateTimeFormat(lang,{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit',timeZone:'UTC'}).format(new Date(ms))+' UTC';
const killCell=c=>c==null?'—':(c.approx?`<span class="kill-approx" title="${esc(t('killsApproxHelp'))}">~${esc(compact(c.v))}</span>`:esc(compact(c.v)));

// One row per member over the selected weeks. Several weeks: each weekday and the week total are
// averaged or summed over what was measured (same switch as the daily scores).
function killRows(ds){
  const weeks=ds.map(killWeek),ids=new Set(ds.flatMap(m=>Array.from({length:8},(_,i)=>sheetDate(m,i))).flatMap(d=>Object.keys(killSnaps.get(d)?.kills||{})));
  const combine=sheetAggregation==='sum'?total:avg;
  return [...ids].map(id=>{
    const cells=Array.from({length:7},(_,i)=>{const found=ds.map(m=>killDay(sheetDate(m,i),id)).filter(Boolean);return found.length?{v:ds.length===1?found[0].v:combine(found.map(c=>c.v)),approx:found.some(c=>c.approx)}:null;});
    const totals=weeks.map(w=>({v:w.value(id),full:w.full})).filter(x=>x.v!=null);
    return {id,name:killName(id),cells,...Object.fromEntries(cells.map((c,i)=>['d'+i,c?.v??null])),total:totals.length?(ds.length===1?totals[0].v:combine(totals.map(x=>x.v))):null,partial:totals.some(x=>!x.full),
      allTime:killSnaps.get(killDays.at(-1)).kills[id]??null};
  });
}
function killsSheet(c){
  const ds=c.ds,single=ds.length===1,weeks=ds.map(killWeek),measured=weeks.filter(w=>w.measured),rows=killRows(ds),latest=killSnaps.get(killDays.at(-1));
  const weekdays=Array.from({length:7},(_,i)=>new Intl.DateTimeFormat(lang,{weekday:'short',timeZone:'UTC'}).format(new Date(Date.UTC(2026,0,5+i))));
  const columns=[['name',t('player')],...weekdays.map((d,i)=>['d'+i,d]),['total',t('killsWeekTotal')],['allTime',t('killsAllTime')]];
  const best=rows.filter(r=>r.total>0).sort((a,b)=>b.total-a.total)[0],label=ds.length?date(ds[0])+' – '+date(sheetDate(ds.at(-1),6)):t('empty');
  const coverage=!measured.length?t('killsWaiting'):single?(weeks[0].full?t('killsFull'):t('killsPartial').replace('{from}',killDateTime(weeks[0].first.at)).replace('{to}',killDateTime(weeks[0].last.at))):t('killsWeeksMeasured').replace('{n}',fmt(measured.length,0)).replace('{len}',fmt(ds.length,0));
  $('killsSheet').innerHTML=`<h2>${esc(label)}${ds.length>1?` · ${fmt(ds.length,0)} ${esc(t('sheetSelectedWeeks'))}`:''}${sheetLeagueInfo(ds)}</h2>
    <div class="cards sheet-cards">${metric('killsAlliance',compact(total(rows.map(r=>r.total))))}${metric('killsActive',measured.length?fmt(rows.filter(r=>r.total>0).length,0)+' / '+fmt(rows.length,0):'—')}${metric('killsBest',best?best.name+' · '+compact(best.total):'—')}</div>
    <div class="tools"><input id="sheetSearch" placeholder="${esc(t('search'))}" aria-label="${esc(t('search'))}" value="${esc(sheetQuery)}"><span class="subtle" id="sheetCount"></span>${ds.length>1?`<div class="sheet-aggregation" role="group" aria-label="${esc(t('sheetAggregation'))}">${['avg','sum'].map(k=>`<button data-sheet-aggregation="${k}" aria-pressed="${sheetAggregation===k}" class="${sheetAggregation===k?'active':''}">${esc(t(k==='avg'?'avg':'sheetCumulative'))}</button>`).join('')}</div>`:''}<button id="sheetCsv" ${rows.length?'':'disabled'}>${esc(t('sheetExportSelection'))}</button></div>
    <p class="hint">${esc(coverage)} ${esc(t('killsHelp'))} ${esc(t('killsLastSnapshot'))}: ${esc(killDateTime(latest.at))}.</p>
    <div class="tablewrap sheet-tablewrap"><table class="sheet-table" id="sheetTable"><thead><tr><th scope="col">#</th>${columns.map(([k])=>`<th scope="col"><button data-sheet-sort="${k}"></button></th>`).join('')}</tr></thead><tbody id="sheetBody"></tbody></table></div>`;
  let sort=sheetSorts.kills||sheetDefaults.kills;if(!columns.some(x=>x[0]===sort.key))sort=sheetDefaults.kills;
  function draw(){
    const k=sort.key,q=sheetQuery.toLocaleLowerCase(),list=rows.filter(r=>r.name.toLocaleLowerCase().includes(q)||r.id.includes(q)||(players.has(r.id)&&matches(players.get(r.id),sheetQuery)));
    list.sort((a,b)=>{const x=a[k],y=b[k];if(x==null||y==null)return x==null?(y==null?(b.allTime??0)-(a.allTime??0):1):-1;return (sort.asc?1:-1)*(typeof x==='string'?x.localeCompare(y,lang):x-y)||a.name.localeCompare(b.name,lang)});
    $('sheetCount').textContent=fmt(list.length,0)+' / '+fmt(rows.length,0);
    $('sheetTable').querySelectorAll('[data-sheet-sort]').forEach(b=>{const on=b.dataset.sheetSort===k;b.textContent=columns.find(x=>x[0]===b.dataset.sheetSort)[1]+(on?(sort.asc?' ↑':' ↓'):'');b.parentElement.setAttribute('aria-sort',on?(sort.asc?'ascending':'descending'):'none')});
    $('sheetBody').innerHTML=list.length?list.map((r,i)=>`<tr><td>${fmt(i+1,0)}</td><td class="sheet-name">${players.has(r.id)?playerLink(r):`<bdi>${esc(r.name)}</bdi>`}</td>${r.cells.map(x=>`<td class="${x==null?'sheet-missing':''}">${killCell(x)}</td>`).join('')}<td><b>${r.total==null?'—':killCell({v:r.total,approx:r.partial})}</b></td><td>${compact(r.allTime)}</td></tr>`).join(''):`<tr><td colspan="${columns.length+1}">${esc(t('empty'))}</td></tr>`;
    sheetSorts.kills=sort;saveSettings();
  }
  $('sheetSearch').oninput=e=>{sheetQuery=e.target.value;draw()};
  $('sheetTable').onclick=e=>{const b=e.target.closest('[data-sheet-sort]');if(!b)return;const key=b.dataset.sheetSort;sort={key,asc:sort.key===key?!sort.asc:key==='name'};draw()};
  document.querySelectorAll('[data-sheet-aggregation]').forEach(b=>b.onclick=()=>{sheetRememberScroll();sheetAggregation=b.dataset.sheetAggregation;render()});
  $('sheetCsv').onclick=()=>{
    const head=['week_start','player_uid','player_name','monday','tuesday','wednesday','thursday','friday','saturday','sunday','week_total','all_time_latest'];
    const lines=[head.join(','),...ds.flatMap(m=>killRows([m]).map(r=>[m,r.id,spreadsheetSafeName(r.name),...r.cells.map(x=>x?.v??null),r.total,r.allTime].map(csvCell).join(',')))];
    const url=URL.createObjectURL(new Blob(['\uFEFF'+lines.join('\r\n')+'\r\n'],{type:'text/csv;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='1lob-vs-kills.csv';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000)};
  draw();
}
// Player page: kills of each measured day.
function profileKillsChart(id){const days=killDays.filter(d=>killSnaps.has(sheetDate(d,1))),values=days.map(d=>killDay(d,id)?.v??null);
  chart('profileKills',[{...bar(t('killsPerDay'),days,values),customdata:days.map(d=>date(d)),hovertemplate:'%{customdata}<br>%{y:,}<extra></extra>'}],{xaxis:{type:'category',gridcolor:'#29374a',automargin:true,tickvals:days,ticktext:labels(days)},yaxis:{gridcolor:'#29374a',automargin:true,rangemode:'tozero'}});}
