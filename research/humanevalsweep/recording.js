import {recentRate} from './engine.js';

// The five values in each public task record are dispatch, response and verdict
// times in milliseconds, output tokens, and the original pass/fail verdict.
export function recordedFrame(record, time) {
  const {snapshot,events} = record;
  const original=snapshot.racers[0];
  const credits=events.filter(e=>e[1]<=time).map(e=>({time:e[1],count:e[3]})).sort((a,b)=>a.time-b.time);
  if (time >= snapshot.elapsedMs)
    return {...snapshot,racers:[{...original,tps:recentRate(credits,original.generationMs,original.slots)}]};
  const states=[], feed=[];
  let active=0,passed=0,failed=0,tokens=0,received=0,lastResponse=0;
  for (const [index,[start,response,scored,count,pass]] of events.entries()) {
    let state='q';
    if (time>=start) state='r';
    if (time>=response) {
      state='g';
      received++;
      tokens+=count;
      lastResponse=Math.max(lastResponse,response);
    }
    if (time>=scored) {
      state=pass?'p':'f';
      if (pass) passed++; else failed++;
      feed.push({elapsedMs:scored,racer:original.name,task:'HumanEval/'+index,label:pass?'Passed':'Failed tests'});
    }
    if (state==='r') active++;
    states.push(state);
  }
  feed.sort((a,b)=>b.elapsedMs-a.elapsedMs);
  const generationMs=received===events.length?lastResponse:time;
  const racer={...original,status:'running',elapsedMs:time,states,active,passed,failed,errors:0,done:passed+failed,tokens,
    received,metered:received,generationMs,tps:received?recentRate(credits,generationMs,original.slots):null,
    avgTps:generationMs>0&&received?tokens*1000/generationMs:null};
  return {status:'running',total:snapshot.total,elapsedMs:time,racers:[racer],feed:feed.slice(0,24)};
}

export function attachRecording(record,show) {
  const box=document.getElementById('recording'), button=document.getElementById('replay'), slider=document.getElementById('seek');
  const config=record.config;
  document.getElementById('record-name').textContent=config.model+' · '+config.label;
  document.getElementById('record-metrics').textContent=config.gpu+' · '+config.wallSeconds.toFixed(3)+' s through grading · '+
    config.genSeconds.toFixed(3)+' s generating · '+config.tokens.toLocaleString('en-US')+' output tokens';
  const method=document.getElementById('record-method');
  method.textContent=config.method ?? 'Ciru Blackwell '+config.release+' on SGLang with MTP-3. '+config.peakActive+' concurrent sequences observed. '+
    'Non-thinking chat, temperature '+config.temperature+', top-p '+config.sampler.top_p+', top-k '+config.sampler.top_k+
    ', presence penalty '+config.sampler.presence_penalty+'. The run used a '+config.context.toLocaleString('en-US')+
    '-token configured context and a '+config.kvTokens.toLocaleString('en-US')+'-token effective KV pool.';
  box.hidden=false;
  slider.max=record.snapshot.elapsedMs;
  let position=record.snapshot.elapsedMs, anchor=0, from=0, playing=false, handle=0;
  // Long sweeps start fast. Clock and token rates always show the recorded values.
  const long=record.snapshot.elapsedMs>120000;
  let speed=long?30:1;
  const speeds=(long?[1,10,30,60]:[1,2,4]).map(value=>{
    const choice=document.createElement('button');
    choice.type='button';
    choice.textContent=value+'×';
    choice.setAttribute('aria-label',value===1?'Original speed':value+' times speed');
    choice.setAttribute('aria-pressed',String(value===speed));
    choice.addEventListener('click',()=>{
      if (playing) advance();
      speed=value;
      from=position;anchor=performance.now();
      for (const other of speeds) other.setAttribute('aria-pressed',String(other===choice));
    });
    return choice;
  });
  document.getElementById('speeds').replaceChildren(...speeds);
  function advance() {position=Math.min(record.snapshot.elapsedMs,from+(performance.now()-anchor)*speed);}
  function paint() {
    slider.value=Math.round(position);
    slider.setAttribute('aria-valuetext',(position/1000).toFixed(1)+' seconds');
    button.textContent=playing?'Pause replay':position===record.snapshot.elapsedMs?'Replay sweep':'Play replay';
    show(recordedFrame(record,position));
  }
  function tick() {
    advance();
    if (position===record.snapshot.elapsedMs) playing=false;
    paint();
    if (playing) handle=setTimeout(tick,80);
  }
  button.addEventListener('click',()=>{
    clearTimeout(handle);
    if (playing) {playing=false;paint();return;}
    if (position>=record.snapshot.elapsedMs) position=0;
    from=position;anchor=performance.now();
    playing=true;tick();
  });
  slider.addEventListener('input',()=>{
    clearTimeout(handle);playing=false;position=Number(slider.value);paint();
  });
  paint();
}
