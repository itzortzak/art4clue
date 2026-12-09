export function dailyCase(cases,date=new Date()){const core=cases.filter(c=>c.routeIds.length===0&&c.access==="FREE").sort((a,b)=>a.number-b.number);if(!core.length)throw Error("No free core cases");const day=Math.floor(Date.UTC(date.getFullYear(),date.getMonth(),date.getDate())/86400000);return core[((day%core.length)+core.length)%core.length]}
export function record(previous={},score){if(!Number.isInteger(score)||score<0||score>100)throw Error("Invalid score");return {...previous,attempts:(previous.attempts||0)+1,best:Math.max(previous.best||0,score)}}
export function scorePercent(correct,count){return count?Math.floor(correct*100/count):0}
export function toggleSaved(previous={}){return {...previous,saved:!previous.saved}}

export function zoomStep(value,direction){return Math.min(4,Math.max(1,Math.round((value+Math.sign(direction)*.5)*2)/2))}
export function completion(cases,progress){return {count:cases.filter(c=>Number(progress[c.id]?.attempts)>0).length,total:cases.length}}

export function achievementProgress(cases, routes, progress) {
  const playable = cases.filter(entry => entry.access === "FREE");
  const started = playable.some(entry => Number(progress[entry.id]?.attempts) > 0);
  const perfect = playable.some(entry => progress[entry.id]?.best === 100);
  const playableIds = new Set(playable.map(entry => entry.id));
  const finishedRoutes = routes.filter(route => {
    const ids = route.caseIds.filter(id => playableIds.has(id));
    return ids.length > 0 && ids.every(id => Number(progress[id]?.attempts) > 0);
  }).map(route => route.id);
  return { started, perfect, finishedRoutes };
}
