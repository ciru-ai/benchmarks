import {initView,render,notice} from './view.js';
import {PRESETS,normalizeRacer,runRace} from './engine.js';
import {prepareGrader,grade} from './grader.js';
import {localGateway} from './gateway.js';
import {publisher,readWatch} from './sharing.js';

const wait = ms=>new Promise(resolve=>setTimeout(resolve,ms));
const query = new URL(location.href).searchParams;
const watchId = query.get('watch');
const record = query.get('result');
const watch = watchId !== null || record !== null;
let displayed = {status:'ready',racers:[],total:164,elapsedMs:0,feed:[]};
let recordingData = null;
let race = null, host = null, lastPublished = false, starting = false, preparation = 0;
let taskNames = [], featured = [], stale = false, watchTime = 0, lastUpdate = 0, link = null;
let timer, broadcasting = false, lobby = null;
const broadcastWarnings = new Set();
const gateway = watch ? null : await localGateway();
const tasksPromise = fetch('./tasks.json').then(async r=>{
  if (!r.ok) throw Error('The HumanEval dataset could not be loaded.');
  const tasks = await r.json();
  if (tasks.length !== 164 || tasks.some((t,i)=>t.task_id!=='HumanEval/'+i || !t.test || !t.entry_point || !t.prompt))
    throw Error('The HumanEval task manifest is incomplete.');
  taskNames = tasks.map(t=>t.entry_point);
  return tasks;
});
tasksPromise.then(()=>draw()).catch(e=>notice(e.message));
const featuredPromise=fetch('./featured.json',{cache:'no-cache'}).then(r=>r.ok ? r.json() : []).then(data=>{featured=data;draw();}).catch(()=>{});

function draw() {
  render(displayed,{watch,stale,recorded:!!recordingData,taskNames,featured,gateway:gateway?.upstream,
    shareReady:(!watch && displayed.status==='ready') || (!!link && (watch || lastPublished)),canExport:watch ? !!lastUpdate : !!race && !starting});
}
function refresh() { if (race) displayed = race.snapshot(); draw(); }
async function broadcast(target, snapshot) {
  try {
    await target.publish(snapshot);
    if (target===host && !lastPublished) {lastPublished=true;draw();}
    return true;
  } catch {
    if (target===host && !broadcastWarnings.has(target)) {
      broadcastWarnings.add(target);
      notice('The spectator connection is reconnecting. Local scoring continues.');
    }
    return false;
  }
}
async function start(inputs) {
  if (watch || starting || displayed.status==='running') return;
  try { inputs = inputs.map(normalizeRacer); }
  catch (e) {notice(e.message);return;}
  if (!inputs.length || inputs.length>16) {notice('Choose between one and 16 racers.');return;}
  clearInterval(timer);
  const mine=++preparation;
  const reserved=lobby; lobby=null;
  starting=true;race=null;host=null;link=null;lastPublished=false;
  notice('Loading the Python grader before starting the clock…');
  displayed={status:'preparing',racers:[],elapsedMs:0,total:164,feed:[]};draw();
  try {
    const [tasks, , writer]=await Promise.all([tasksPromise,prepareGrader(),reserved || publisher()]);
    if (mine!==preparation) return;
    host=writer;link=writer.url;
    document.getElementById('share').dataset.watchUrl=link;
    notice('');
    race=runRace(inputs,tasks,{grade,batch:gateway});
    starting=false;
    refresh();
    let lastTick=performance.now();
    const publishTick = async () => {
      if (broadcasting) return;
      broadcasting=true;
      try { await broadcast(writer,race.snapshot()); } finally {broadcasting=false;}
    };
    void publishTick();
    timer=setInterval(()=>{
      refresh();
      if (performance.now()-lastTick>=1600) {lastTick=performance.now();void publishTick();}
    },150);
    await race.finished;
    clearInterval(timer);refresh();
    // Publish the terminal frame before another race can take its place.
    const final=race.snapshot();
    void (async ()=>{
      let delay=1000;
      while (!await broadcast(writer,final)) {
        if (host===writer) notice('The sweep is scored. Reconnecting to send the final score to spectators…');
        await wait(delay);
        delay=Math.min(15000,delay*2);
      }
      if (host===writer && broadcastWarnings.has(writer)) {notice('Final score published.');}
    })();
    if (mine===preparation && final.status==='error') {
      const why=final.racers.find(r=>r.detail)?.detail;
      notice((why || 'A racer could not finish.')+' Check Configure racers. Local HTTP endpoints can use the Python launcher.');
    }
  } catch(e) {
    if (mine!==preparation) return;
    starting=false;
    displayed={status:'error',total:164,elapsedMs:0,racers:[],feed:[]};draw();
    notice(e.message || 'Could not start the sweep.');
  }
}
function stop() {
  if (watch) return;
  if (starting) {
    ++preparation;starting=false;displayed={status:'ready',racers:[],feed:[],elapsedMs:0,total:164};
    notice('Preparation stopped.');draw();
  } else race?.stop();
}
async function share(configs) {
  if (!watch && !starting && displayed.status==='ready') {
    try {
      const racers=configs.map(normalizeRacer).map(r=>({name:r.name,model:r.model,slots:r.slots,
        status:'preparing',elapsedMs:0,states:Array(164).fill('q'),tokens:0,tps:null,avgTps:null,
        generationMs:0,received:0,metered:0}));
      lobby ??= publisher();
      const writer=await lobby;
      host=writer;link=writer.url;
      document.getElementById('share').dataset.watchUrl=link;
      if (!await broadcast(writer,{status:'preparing',total:164,elapsedMs:0,racers,feed:[]})) return;
    } catch(e) {return notice(e.message);}
  }
  if (!link) return;
  try { await navigator.clipboard.writeText(link);notice('Spectator link copied.'); }
  catch {notice(link);}
}
function exportRun() {
  const data=watch ? {benchmark:'HumanEvalSweep',...(recordingData || {snapshot:displayed})} : race?.exportRun();
  if (!data) return;
  const url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));
  const a=document.createElement('a');a.href=url;a.download='HumanEvalSweep-'+(watch?'scoreboard':'run')+'.json';a.click();
  setTimeout(()=>URL.revokeObjectURL(url),10000);
}
async function loadRecording(id) {
  if (!/^[a-z0-9-]{1,70}$/.test(id)) throw Error('Unknown recorded sweep.');
  const response=await fetch('./results/'+id+'.json');
  if (!response.ok) throw Error('Recorded sweep unavailable.');
  const data=await response.json();
  recordingData=data;
  displayed=data.snapshot;
  lastUpdate=Math.max(1,lastUpdate);
  if (data.events && data.config) {
    const {attachRecording}=await import('./recording.js');
    const repeat=document.getElementById('new-run');
    repeat.href='./?preset='+(data.config.preset ?? 'blackwell')+'&slots='+data.config.clientSlots;
    repeat.firstChild.textContent='Use these racer settings ';
    attachRecording(data,s=>{displayed=s;draw();});
  }
  draw();
}
async function startWatching() {
  link='https://llm.ciru.ai/research/humanevalsweep/'+location.search;draw();
  if (record && !watchId) {
    try {await loadRecording(record);} catch(e) {notice(e.message);}
    return;
  }
  if (!/^[0-9a-f]{32}$/.test(watchId ?? '')) return notice('Invalid spectator link.');
  displayed={status:'preparing',total:164,elapsedMs:0,racers:[],feed:[]};draw();
  for (;;) {
    try {
      const update=await readWatch(watchId);
      if (update.seq>lastUpdate) {
        displayed=update.snapshot;
        lastUpdate=update.seq;watchTime=update.updatedAt;
      }
      stale=displayed.status==='running' && Date.now()-watchTime>12000;
      notice(stale && displayed.status==='running' ? 'Waiting for the host to publish another update.' : '');
      draw();
      if (['completed','error','stopped'].includes(displayed.status)) {
        await featuredPromise;
        const official=featured.find(f=>f.watch===watchId);
        if (official) {
          try {await loadRecording(new URL(official.url,location.href).searchParams.get('result'));} catch { /* Retain the live terminal score. */ }
        }
        return;
      }
    } catch(e) {stale=!!lastUpdate;notice(e.message);draw();}
    await wait(document.hidden ? 4000 : 1100);
  }
}
const presetId=[query.get('preset'),gateway?.preset].find(id=>Object.hasOwn(PRESETS,id ?? ''));
const preset=presetId ? PRESETS[presetId].config : null;
const selectedSlots=Number(query.get('slots'));
const defaults={...(preset ?? {}),...(gateway?{baseUrl:gateway.upstream}:{}),
  ...(gateway?.slots?{slots:gateway.slots}:{}),
  ...(preset && Number.isInteger(selectedSlots) && selectedSlots>=1 && selectedSlots<=164?{slots:selectedSlots}:{})};
initView({start,stop,share,exportRun},defaults);
draw();
if (watch) void startWatching();
window.addEventListener('beforeunload',e=>{
  if (!watch && (starting || displayed.status==='running')) {e.preventDefault();e.returnValue='';}
});
