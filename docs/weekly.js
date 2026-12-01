/* One calendar, one score table, three fixed views. */
let sheetMode='daily', sheetQuery='', sheetHeat=true, sheetSorts={}, sheetAnchor='', sheetScroll=0, sheetSelection=null, sheetAggregation='avg';
// The kills view only exists once LWMap has published a kill snapshot.
const sheetModes=['daily','performance','activity',...(window.VS_KILLS?.snapshots?.length?['kills']:[])];
const sheetDefaults={daily:{key:'score',asc:false},performance:{key:'avg',asc:false},activity:{key:'coverage',asc:false},kills:{key:'total',asc:false}};
function sheetReset(){sheetMode='daily';sheetQuery='';sheetHeat=true;sheetSorts={};sheetAnchor='';sheetScroll=0;sheetSelection=null;sheetAggregation='avg';}
function sheetInit(){sheetReset();sheetMode=sheetModes.includes(prefs.sheetMode)?prefs.sheetMode:prefs.tab==='activity'?'activity':prefs.tab==='leaderboard'?'performance':'daily';sheetQuery=typeof prefs.sheetQuery==='string'?prefs.sheetQuery:typeof prefs.search==='string'?prefs.search:'';sheetHeat=prefs.sheetHeat!==false;sheetAggregation=prefs.sheetAggregation==='sum'?'sum':'avg';sheetSelection=Array.isArray(prefs.sheetSelection)?[...new Set(prefs.sheetSelection.filter(w=>dates.includes(w)))].sort():null;if(!sheetSelection?.length)sheetSelection=null;for(const m of sheetModes){const s=prefs.sheetSorts?.[m];if(typeof s?.key==='string'&&typeof s.asc==='boolean')sheetSorts[m]=s;}}
function sheetSettings(){return {sheetMode,sheetQuery,sheetHeat,sheetSorts,sheetSelection,sheetAggregation};}
function sheetDate(d,n){return new Date(Date.parse(d+'T00:00:00Z')+n*86400000).toISOString().slice(0,10)}
function sheetCalendar(c){
  const now=currentMonday(), first=dates[0]||now, last=[now,dates.at(-1)||now].sort().at(-1), earliest=first.slice(0,7), latest=sheetDate(last,6).slice(0,7), available=new Set(dates), selectedWeeks=new Set(c.ds), weekdays=[...dayNames(),new Intl.DateTimeFormat(lang,{weekday:'short',timeZone:'UTC'}).format(new Date('2026-01-11T00:00:00Z'))];
  let month=new Date(latest+'-01T00:00:00Z'), html='';
  while(month.toISOString().slice(0,7)>=earliest){
    const y=month.getUTCFullYear(),m=month.getUTCMonth(), monthKey=month.toISOString().slice(0,7),label=new Intl.DateTimeFormat(lang,{month:'long',year:'numeric',timeZone:'UTC'}).format(month);
    const start=sheetDate(month.toISOString().slice(0,10),-(month.getUTCDay()+6)%7), end=new Date(Date.UTC(y,m+1,0)).toISOString().slice(0,10);
    html+=`<section class="sheet-month"><h3>${esc(label)}</h3><div class="sheet-calendar-grid">${weekdays.map(d=>`<span class="sheet-weekday">${esc(d)}</span>`).join('')}<span class="sheet-weekday" title="${esc(t('league'))}">${esc(t('leagueAbbr'))}</span>`;
    for(let monday=start;monday<=end;monday=sheetDate(monday,7)){
      const active=selectedWeeks.has(monday)||($('period').value==='latestImport'&&monday===now), current=monday===now, recorded=available.has(monday), usable=recorded||current;
      for(let i=0;i<7;i++){
        const d=sheetDate(monday,i),inside=d.slice(0,7)===monthKey,text=fmt(Number(d.slice(-2)),0);
        if(!inside){html+='<span></span>';continue;}
        if(usable)html+=`<button class="sheet-day ${active?'chosen':''} ${current?'current':''} ${i===6?'rest':''}" data-sheet-week="${monday}" aria-pressed="${active}" aria-label="${esc(t('week')+' '+date(monday)+' – '+date(sheetDate(monday,6)))}" title="${esc(date(monday)+' – '+date(sheetDate(monday,6)))}">${text}</button>`;
        else html+=`<span class="sheet-day unavailable">${text}</span>`;
      }
      const lg=leagueOf(monday), tag=weekTag(monday), info=[lg?leagueText(lg):'',tag?t(tag.tag)+(tag.note?' — '+tag.note:''):''].filter(Boolean).join(' · ');
      html+=`<span class="sheet-league ${lg?.week===1?'start':''} ${tag?'tag-'+tag.tag:''}" title="${esc(info)}">${lg?esc(lg.num+'·'+lg.week):''}</span>`;
    }
    html+='</div></section>';month=new Date(Date.UTC(y,m-1,1));
  }
  return html;
}
// Calendar selection uses actual Monday keys, not just the endpoints of a range.
function selectSheetWeek(w,active,e={}){
 const ctrl=e.ctrlKey||e.metaKey, shift=e.shiftKey;
 if(!dates.includes(w)){if(!ctrl&&!shift){$('period').value='latestImport';sheetSelection=null;sheetAnchor='';}return;}
 let next;
 if(shift){const anchor=dates.includes(sheetAnchor)?sheetAnchor:(active.at(-1)||w);const [lo,hi]=[anchor,w].sort();next=dates.filter(d=>d>=lo&&d<=hi);sheetAnchor=anchor;}
 else if(ctrl){const set=new Set(active);if(set.has(w)){if(set.size>1)set.delete(w);}else set.add(w);next=[...set].sort();sheetAnchor=set.has(w)?w:next.at(-1);}
 else{next=[w];sheetAnchor=w;}
 sheetSelection=next;$('period').value='custom';$('from').value=next[0];$('to').value=next.at(-1);
}
// League and tag of the selection, shown next to the table title.
function sheetLeagueInfo(ds){if(!ds.length)return '';const ls=ds.map(leagueOf),same=ls.every(l=>l&&l.key===ls[0].key),note=ds.length===1?weekTag(ds[0])?.note:'';return `<span class="sheet-league-info">${same?esc(ds.length===1?leagueText(ls[0]):t('league')+' '+ls[0].num):''} ${ds.length===1?tagBadge(ds[0]):''}${note?` <small class="subtle">${esc(note)}</small>`:''}</span>`;}
function sheetRanks(rows,key){const ordered=rows.filter(r=>r[key]!=null).sort((a,b)=>b[key]-a[key]);let prior=null,rank=0;return new Map(ordered.map((r,i)=>{const v=r[key];if(i===0||v!==prior)rank=i+1;prior=v;return [r.id,rank]}));}
function sheetData(c){
 const single=c.ds.length===1, official=c.weeklyDates.length>0, denominator=total(c.stats.flatMap(p=>official?p.scores:p.days));
 return c.stats.map(p=>{const recorded=valid(p.days), lastRow=p.rows.filter(Boolean).at(-1), officialTotal=total(p.scores), recordedTotal=total(recorded), lastSeen=c.ds.flatMap((d,i)=>p.rows[i]?.daily.flatMap((v,j)=>v!=null?[sheetDate(d,j)]:[])??[]).at(-1)??null;
  const aggregate=sheetMode==='daily'&&!single&&sheetAggregation==='sum'?total:avg;
  const daily=Array.from({length:6},(_,i)=>single?p.rows[0]?.daily[i]??null:aggregate(p.rows.map(r=>r?.daily[i])));
  const dailyAggregateScore=aggregate(official?p.scores:p.rows.map(r=>total(r?.daily??[])));
  const sameWeek=single?W.find(w=>w.start===sheetDate(c.ds[0],-7)):null, prior=sameWeek?.rows.find(r=>r.id===p.id), row=p.rows[0];
  const comparable=single&&row&&prior?row.daily.flatMap((v,i)=>v!=null&&prior.daily[i]!=null?[[v,prior.daily[i]]]:[]):[];
  const dailyTrend=single&&comparable.length?delta(sum(comparable.map(v=>v[0])),sum(comparable.map(v=>v[1]))):null;
  const trend=single?(row?.weekly!=null&&prior?.weekly!=null?delta(row.weekly,prior.weekly):dailyTrend):p.trend;
  const rankChange=single?(row?.rank!=null&&prior?.rank!=null?prior.rank-row.rank:null):null;
  return {...p,name:lastRow?.name??p.name,...Object.fromEntries(daily.map((v,i)=>['d'+i,v])),recordedTotal,officialTotal,dailyAggregateScore,score:official?officialTotal:recordedTotal,coverage:recorded.length,goals:c.dg>0?recorded.filter(v=>v>=c.dg).length:null,lastSeen,trend,rankChange,share:denominator>0&&(official?officialTotal:recordedTotal)!=null?(official?officialTotal:recordedTotal)/denominator:null};
 });
}
const sheetModeLabels={daily:'sheetDaily',performance:'sheetPerformance',activity:'activity',kills:'kills'};
function sheetSidebar(c){return `<aside class="panel sheet-sidebar"><h2>${esc(t('sheetCalendar'))}</h2><p class="hint">${esc(t('sheetCalendarHelp'))}</p><div class="sheet-calendar-tools sheet-shortcuts">${['latestImport','last1','last4','currentLeague','prevLeague','tagPush','tagSave','all'].filter(periodAvailable).map(k=>`<button data-sheet-period="${k}" class="${$('period').value===k?'active':''}">${esc(t(k))}</button>`).join('')}</div><div class="sheet-calendars">${sheetCalendar(c)}</div></aside>`;}
function sheetModeBar(){return `<div class="sheet-modes" role="group" aria-label="${esc(t('scores'))}">${sheetModes.map(m=>`<button data-sheet-mode="${m}" aria-pressed="${sheetMode===m}" class="${sheetMode===m?'active':''}">${esc(t(sheetModeLabels[m]))}</button>`).join('')}</div>`;}
const sheetRememberScroll=()=>{sheetScroll=document.querySelector('.sheet-calendars').scrollTop;};
// View buttons, period shortcuts and calendar.
function sheetBindNav(c){
 document.querySelectorAll('[data-sheet-mode]').forEach(b=>b.onclick=()=>{sheetRememberScroll();sheetMode=b.dataset.sheetMode;render()});
 document.querySelectorAll('[data-sheet-period]').forEach(b=>b.onclick=()=>{sheetScroll=0;sheetAnchor='';sheetSelection=null;$('period').value=b.dataset.sheetPeriod;render()});
 document.querySelectorAll('[data-sheet-week]').forEach(b=>b.onclick=e=>{sheetRememberScroll();selectSheetWeek(b.dataset.sheetWeek,c.ds,e);render()});
 const scroller=document.querySelector('.sheet-calendars');scroller.scrollTop=sheetScroll;const chosen=scroller.querySelector('.sheet-day.chosen');if(chosen&&sheetScroll===0){const offset=chosen.getBoundingClientRect().top-scroller.getBoundingClientRect().top;if(offset>scroller.clientHeight)scroller.scrollTop=offset-40;}scroller.onscroll=()=>{sheetScroll=scroller.scrollTop;};
}
function weeklySheet(c){
 if(sheetMode==='kills'){$('view').innerHTML=`<div class="sheet-layout">${sheetSidebar(c)}<section class="panel sheet-main">${sheetModeBar()}<div id="killsSheet"></div></section></div>`;killsSheet(c);sheetBindNav(c);saveSettings();return;}
 const single=c.ds.length===1, official=c.weeklyDates.length>0, rows=sheetData(c), daily=dayNames(), dailyKeys=daily.map((_,i)=>'d'+i), label=c.ds.length?date(c.ds[0])+' – '+date(sheetDate(c.ds.at(-1),5)):t('empty');
 const multiDaily=sheetMode==='daily'&&c.ds.length>1, totalKey=official?'officialTotal':'recordedTotal', tableTotalKey=multiDaily?'dailyAggregateScore':totalKey;
 const aggregationLabel=t(sheetAggregation==='sum'?'sheetCumulative':'avg');
 const keyLabel=k=>k==='dailyAggregateScore'?t(official?(sheetAggregation==='sum'?'sheetOfficialTotal':'sheetOfficialMean'):(sheetAggregation==='sum'?'sheetRunningTotal':'sheetProvisionalMean')):dailyKeys.includes(k)?daily[Number(k[1])]+(multiDaily?' · '+aggregationLabel:''):t(({name:'player',recordedTotal:'sheetRunningTotal',officialTotal:single?'weekly':'sheetOfficialTotal',coverage:'sheetCoverage',lastSeen:'sheetLastDaily',rankChange:'sheetRankChange'})[k]||k);
 const keys=sheetMode==='daily'?['name',...dailyKeys,tableTotalKey,...(single&&official?['rank']:[])]:sheetMode==='performance'?['name',...(official?['rank']:[]),totalKey,...(!single&&official?['avg','median','best']:[]),'trend',...(single&&official?['rankChange']:[]),'share',...(!single&&official?['weeklyEvolution']:[])]:['name','lastSeen','coverage',...(!single&&official?['weeks','missingWeeks']:[]),...(official&&c.wg>0?['weeklyHit']:[]),...(!single&&official?['regularity']:[])];
 const scoreKey=sheetMode==='daily'?tableTotalKey:sheetMode==='performance'?(!single&&official?'avg':totalKey):'coverage';
 let sort=sheetSorts[sheetMode]||sheetDefaults[sheetMode];if(!keys.includes(sort.key))sort={key:scoreKey,asc:false};
 const dailyTotals=dailyKeys.map(k=>total(rows.map(r=>r[k]))), dayMeans=dailyKeys.map((_,i)=>avg(rows.map(r=>r.dayMeans[i]))), participants=rows.filter(r=>r.coverage||r.officialTotal!=null).length;
 $('view').innerHTML=`<div class="sheet-layout">${sheetSidebar(c)}<section class="panel sheet-main">${sheetModeBar()}<h2>${esc(label)}${c.ds.length>1?` · ${fmt(c.ds.length,0)} ${esc(t('sheetSelectedWeeks'))}`:''} <span class="sheet-status">${esc(c.ds.length?(official?t('sheetOfficial'):t('sheetProvisional')):'')}</span>${sheetLeagueInfo(c.ds)}</h2><div class="cards sheet-cards">${metric('participants',fmt(participants,0)+' / '+fmt(rows.length,0))}${metric(official?(single?'weekly':'sheetOfficialTotal'):'sheetRunningTotal',compact(total(rows.map(r=>r[totalKey]))))}${metric(multiDaily?'sheetDisplayedMedian':'sheetMedian',compact(med(rows.map(r=>r[tableTotalKey]))))}</div><div class="tools"><input id="sheetSearch" placeholder="${esc(t('search'))}" aria-label="${esc(t('search'))}" value="${esc(sheetQuery)}"><span class="subtle" id="sheetCount"></span><select id="sheetScope" aria-label="${esc(t('scope'))}" title="${esc(t('scope'))}"><option value="any">${esc(t('sheetAllPlayers'))}</option><option value="recent">${esc(t('sheetRecentPlayers'))}</option></select>${multiDaily?`<div class="sheet-aggregation" role="group" aria-label="${esc(t('sheetAggregation'))}">${['avg','sum'].map(k=>`<button data-sheet-aggregation="${k}" aria-pressed="${sheetAggregation===k}" class="${sheetAggregation===k?'active':''}">${esc(t(k==='avg'?'avg':'sheetCumulative'))}</button>`).join('')}</div>`:''}${sheetMode==='daily'?`<label class="sheet-check"><input type="checkbox" id="sheetHeat" ${sheetHeat?'checked':''}> ${esc(t('heatmap'))}</label>`:''}<button id="sheetCsv" ${c.ds.length?'':'disabled'}>${esc(t('sheetExportSelection'))}</button></div><p class="hint">${esc(t('sheetMissingHelp'))} ${official&&c.weeks.some(w=>!hasWeekly(w))?esc(t('dailyOnlyNotice')):''} ${sheetMode==='daily'&&sheetHeat?esc(t(multiDaily?'sheetAggregateHeatHelp':'heatHelp')):''} ${multiDaily?esc(t(sheetAggregation==='avg'?'sheetAverageHelp':'sheetCumulativeHelp')):''} ${sheetMode==='performance'?esc(t('sheetTrendHelp')):''} ${sheetMode==='activity'?esc(t('cvHelp')):''}</p><p class="hint" id="sheetRankHelp"></p><div class="tablewrap sheet-tablewrap"><table class="sheet-table" id="sheetTable"><thead><tr><th scope="col">#</th>${keys.map(k=>`<th scope="col">${k==='weeklyEvolution'?esc(keyLabel(k)):`<button data-sheet-sort="${k}">${esc(keyLabel(k))}</button>`}</th>`).join('')}</tr></thead><tbody id="sheetBody"></tbody>${sheetMode==='daily'&&single?`<tfoot><tr><td>—</td><td>${esc(t('total'))}</td>${dailyTotals.map((v,i)=>`<td>${compact(v)}<small>${fmt(rows.filter(r=>r[dailyKeys[i]]!=null).length,0)}/${fmt(rows.length,0)}</small></td>`).join('')}<td>${compact(total(rows.map(r=>r[totalKey])))}</td>${official?'<td>—</td>':''}</tr></tfoot>`:''}</table></div>${sheetMode==='daily'&&single?`<p class="hint">${esc(t('sheetTotalsHelp'))}</p>`:''}</section></div>`;
 const ascKeys=['name','rank','regularity','missingWeeks'];
 function draw(){
  const k=sort.key, rankKey=keys.includes(k)&&!['name','rank','lastSeen','missingWeeks','regularity','weeklyEvolution'].includes(k)?k:scoreKey;
  const ranks=sheetRanks(rows,rankKey),list=rows.filter(r=>matches(r,sheetQuery));
  list.sort((a,b)=>{let x=a[k],y=b[k];if(x==null||y==null)return x==null?(y==null?a.name.localeCompare(b.name,lang):1):-1;return (sort.asc?1:-1)*(typeof x==='string'?x.localeCompare(y,lang):x-y)||a.name.localeCompare(b.name,lang)});
  $('sheetCount').textContent=fmt(list.length,0)+' / '+fmt(rows.length,0);$('sheetRankHelp').textContent=t('sheetPositionHelp')+' '+keyLabel(rankKey)+'.';
  $('sheetTable').querySelectorAll('[data-sheet-sort]').forEach(b=>{const active=b.dataset.sheetSort===k;b.textContent=keyLabel(b.dataset.sheetSort)+(active?(sort.asc?' ↑':' ↓'):'');b.parentElement.setAttribute('aria-sort',active?(sort.asc?'ascending':'descending'):'none')});
  function cell(r,k){const v=r[k];if(k==='name')return playerLink(r);if(k==='weeklyEvolution')return spark(r.scores);if(k==='lastSeen')return v?date(v):'—';if(k==='goals')return v==null?'—':fmt(v,0)+' / '+fmt(r.coverage,0);if(k==='coverage')return fmt(v,0)+' / '+fmt(c.ds.length*6,0);if(['rank','weeks','missingWeeks'].includes(k))return fmt(v,0);if(k==='rankChange')return v==null?'—':(v>0?'+':'')+fmt(v,0);if(['trend','share','regularity','weeklyHit','dailyHit'].includes(k))return pct(v);return compact(v);}
  $('sheetBody').innerHTML=list.length?list.map(r=>`<tr><td>${fmt(ranks.get(r.id),0)}</td>${keys.map(k=>{const i=dailyKeys.indexOf(k),v=r[k],heatValue=i<0?null:r.dayMeans[i],ratio=heatValue==null?null:c.dg>0?heatValue/c.dg:dayMeans[i]>0?heatValue/dayMeans[i]:1,color=ratio==null?'':ratio>=1?'#185c4c':ratio>=.7?'#69602b':ratio>=.4?'#81502f':'#782e3a';return `<td class="${k==='name'?'sheet-name':v==null?'sheet-missing':''} ${['trend','rankChange'].includes(k)&&v!=null?(v>=0?'positive':'negative'):''}" ${sheetHeat&&color?`style="background:${color}"`:''} ${i>=0&&v!=null?`title="${esc(fmt(v,0)+(sheetHeat?' · '+(multiDaily? t('avg')+': '+compact(heatValue)+' · ':'')+pct(ratio):''))}"`:''}>${cell(r,k)}</td>`}).join('')}</tr>`).join(''):`<tr><td colspan="${keys.length+1}">${esc(t('empty'))}</td></tr>`;sheetSorts[sheetMode]=sort;saveSettings();
 }
 function rememberScroll(){sheetScroll=document.querySelector('.sheet-calendars').scrollTop;}
 $('sheetScope').value=$('scope').value;$('sheetScope').onchange=e=>{rememberScroll();$('scope').value=e.target.value;render()};
 $('sheetSearch').oninput=e=>{sheetQuery=e.target.value;draw()};if($('sheetHeat'))$('sheetHeat').onchange=e=>{sheetHeat=e.target.checked;draw()};
 $('sheetTable').onclick=e=>{const b=e.target.closest('[data-sheet-sort]');if(!b)return;const k=b.dataset.sheetSort,active=sort.key===k;sort={key:k,asc:active?!sort.asc:ascKeys.includes(k)};draw()};
 document.querySelectorAll('[data-sheet-aggregation]').forEach(b=>b.onclick=()=>{rememberScroll();sheetAggregation=b.dataset.sheetAggregation;render()});
 $('sheetCsv').onclick=()=>{const url=URL.createObjectURL(new Blob([exportHistoryCsv(c.weeks)],{type:'text/csv;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='1lob-vs-selection.csv';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000)};
 draw();sheetBindNav(c);
}
