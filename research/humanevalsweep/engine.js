export const DATASET_REVISION = 'b9453e8f1865df0a0057a1383767caa400acfbcf';
export const CHAT_INSTRUCTION = 'Complete the requested Python function. Return the complete solution as Python code.';
export const BLACKWELL = {
  name: 'Qwen4 Blackwell Edition', model: 'main', slots: 32, mode: 'chat', temperature: 0.7,
  extra: {top_p: 0.8, top_k: 20, min_p: 0, presence_penalty: 1.5, repetition_penalty: 1,
    chat_template_kwargs: {enable_thinking: false}}
};
export const MISTRAL_FLASH = {
  name: 'Mistral 5 Flash', model: 'main', slots: 16, mode: 'chat', temperature: 1, maxTokens: 8192,
  extra: {top_p: 1, min_p: 0.005, reasoning_effort: 'low'}
};
export const PRESETS = {
  blackwell: {label: 'Qwen4 Blackwell', config: BLACKWELL},
  'mistral-5-flash': {label: 'Mistral 5 Flash', config: MISTRAL_FLASH}
};
const allowedExtra = new Set(['top_p','top_k','min_p','presence_penalty','frequency_penalty',
  'repetition_penalty','chat_template_kwargs','seed','reasoning_effort','stop']);

// Tokens arrive in one lump when a request completes. Average over at least five
// seconds and one completion per slot, so slow models do not read as bursts and gaps.
export function recentRate(credits, now, slots) {
  const boundary = credits.length > slots ? credits[credits.length-slots-1].time : 0;
  const from = Math.max(0,Math.min(boundary,now-5000));
  let count = 0;
  for (let i=credits.length-1; i>=0 && credits[i].time>from; i--) count += credits[i].count;
  return now > from ? count*1000/(now-from) : null;
}

export function normalizeRacer(input) {
  const url = new URL(input.baseUrl);
  if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password || url.search || url.hash)
    throw Error('Enter an HTTP(S) API base URL without credentials, a query or a fragment.');
  const slots = Number(input.slots), temperature = Number(input.temperature);
  if (!Number.isInteger(slots) || slots < 1 || slots > 164) throw Error('Choose 1–164 slots per racer.');
  if (!Number.isFinite(temperature) || temperature <= 0 || temperature > 2) throw Error('Choose a temperature above 0 and up to 2.');
  const maxTokens = input.maxTokens === '' || input.maxTokens == null ? null : Number(input.maxTokens);
  if (maxTokens !== null && (!Number.isSafeInteger(maxTokens) || maxTokens < 1)) throw Error('The optional output limit must be a positive whole number.');
  const model = String(input.model || '').trim(), name = String(input.name || '').trim();
  if (!model || !name || !['chat','completion'].includes(input.mode)) throw Error('Enter a racer name, model ID and API mode.');
  const extra = input.extra ?? {};
  if (typeof extra !== 'object' || Array.isArray(extra) || Object.keys(extra).some(k => !allowedExtra.has(k)))
    throw Error('Advanced settings accept sampling parameters, stop, reasoning_effort and chat_template_kwargs.');
  return {baseUrl:url.href.replace(/\/$/,''), apiKey:input.apiKey || '', model, name, slots, temperature, maxTokens, mode:input.mode, extra};
}

export function makeRequest(config, task) {
  const body = {model: config.model, temperature: config.temperature, ...config.extra, stream: false};
  if (config.maxTokens) body.max_tokens = Number(config.maxTokens);
  if (config.mode === 'completion') body.prompt = task.prompt;
  else body.messages = [{role:'system',content:CHAT_INSTRUCTION},{role:'user',content:task.prompt}];
  return body;
}

export function readAnswer(raw, mode) {
  const choice = raw?.choices?.[0];
  if (!choice || typeof raw.model !== 'string' || !raw.model.trim() ||
      !['stop','length','tool_calls','function_call','content_filter'].includes(choice.finish_reason))
    throw Error('Endpoint returned an incomplete or invalid completion envelope.');
  if (mode === 'chat' ? !choice.message || !('content' in choice.message) : typeof choice.text !== 'string')
    throw Error('Endpoint omitted the expected completion text field.');
  const text = mode === 'completion' ? choice.text : choice.message.content;
  if (text != null && typeof text !== 'string') throw Error('Endpoint returned an unsupported content format.');
  const count = raw.usage?.completion_tokens;
  return {text:text ?? '', finish:choice.finish_reason, tokens:Number.isSafeInteger(count) && count >= 0 ? count : null};
}

export async function requestOne(config, task, index, body, signal) {
  const path = config.mode === 'chat' ? 'chat/completions' : 'completions';
  const headers = {'Content-Type':'application/json'};
  if (config.apiKey) headers.Authorization = 'Bearer ' + config.apiKey;
  const response = await fetch(config.baseUrl + '/' + path, {
    method:'POST', headers, body:JSON.stringify(body), signal, credentials:'omit',
    redirect:'error', cache:'no-store', referrerPolicy:'no-referrer'
  });
  if (!response.ok) throw Error('Model endpoint returned HTTP ' + response.status + '. Check the URL, model ID, key and sampler.');
  return response.json();
}

export function runRace(inputs, tasks, {grade, request=requestOne, batch, onChange=()=>{}}) {
  const configs = inputs.map(normalizeRacer);
  const start = performance.now(), startedAt = new Date().toISOString();
  const elapsed = () => performance.now() - start;
  let end = null, stopped = false;
  const feed = [];
  const lanes = configs.map(cfg => ({
    cfg, controller:new AbortController(), states:Array(tasks.length).fill('q'), samples:Array(tasks.length).fill(null),
    status:'running', detail:'', tokens:0, metered:0, received:0, credits:[], lastResponse:0, end:null
  }));

  function log(lane, index, label) {
    feed.unshift({elapsedMs:Math.round(elapsed()), racer:lane.cfg.name, task:tasks[index].task_id, label});
    feed.length = Math.min(feed.length, 24);
  }
  function failLane(lane, index, error) {
    if (lane.controller.signal.aborted) return;
    lane.status = 'error';
    lane.detail = String(error?.message || error).slice(0,350);
    if (Number.isInteger(index)) {
      lane.states[index] = 'e';
      lane.samples[index].error = lane.detail;
      log(lane,index,'Endpoint or grader error');
    }
    lane.controller.abort();
  }
  function begin(lane, index) {
    if (lane.states[index] !== 'q') throw Error('Duplicate task dispatch.');
    lane.states[index] = 'r';
    lane.samples[index] = {task_id:tasks[index].task_id, startedMs:elapsed(), request:makeRequest(lane.cfg,tasks[index])};
  }
  function receive(lane, index, raw, grading) {
    const sample = lane.samples[index];
    if (!sample || lane.states[index] !== 'r') throw Error('Received a response for a task outside its slot.');
    const now = elapsed();
    sample.receivedMs = now;
    sample.response = raw;
    const answer = readAnswer(raw,lane.cfg.mode);
    lane.lastResponse = now;
    lane.received++;
    if (answer.tokens !== null) {
      lane.tokens += answer.tokens;
      lane.metered++;
      lane.credits.push({time:now,count:answer.tokens});
    }
    lane.states[index] = 'g';
    const job = (async () => {
      const verdict = ['stop','length'].includes(answer.finish) && answer.text.trim()
        ? await grade(tasks[index],answer.text,lane.cfg.mode,lane.controller.signal)
        : {passed:false,detail:answer.finish === 'length' ? 'Output limit reached' : 'No complete code answer (' + answer.finish + ')'};
      if (lane.controller.signal.aborted) return;
      sample.verdict = verdict;
      sample.scoredMs = elapsed();
      lane.states[index] = verdict.passed ? 'p' : 'f';
      log(lane,index,verdict.passed ? 'Passed' : 'Failed tests');
      onChange();
    })().catch(e=>failLane(lane,index,e));
    grading.push(job);
  }
  async function runLane(lane) {
    const grading = [];
    let next = 0;
    const signal = lane.controller.signal;
    async function worker() {
      while (!signal.aborted && next < tasks.length) {
        const index = next++;
        begin(lane,index);
        try {
          const raw = await request(lane.cfg,tasks[index],index,lane.samples[index].request,signal);
          if (!signal.aborted) receive(lane,index,raw,grading);
        } catch (e) { failLane(lane,index,e); }
      }
    }
    try {
      if (batch?.accepts(lane.cfg)) {
        const requests = tasks.map(t=>makeRequest(lane.cfg,t));
        await batch.run(lane.cfg,requests,signal,event=>{
          if (signal.aborted) return;
          if (!Number.isInteger(event.index) || event.index < 0 || event.index >= tasks.length) throw Error('Invalid gateway event.');
          if (event.kind === 'start') begin(lane,event.index);
          else if (event.kind === 'answer') receive(lane,event.index,event.response,grading);
          else if (event.kind === 'error') failLane(lane,event.index,Error(event.message));
          else throw Error('Unexpected gateway event.');
        });
        if (!signal.aborted && lane.received !== tasks.length) throw Error('Gateway stream ended before every request returned.');
      } else {
        await Promise.all(Array.from({length:Math.min(lane.cfg.slots,tasks.length)},worker));
      }
    } catch (e) { failLane(lane,null,e); }
    await Promise.allSettled(grading);
    lane.end = elapsed();
    if (signal.aborted) {
      lane.states = lane.states.map(s=>'qrg'.includes(s) ? 's' : s);
      if (lane.status !== 'error') lane.status = 'stopped';
    } else lane.status = 'completed';
  }
  const finished = Promise.all(lanes.map(runLane)).then(()=>{
    end = Math.max(...lanes.map(l=>l.end));
    onChange();
  });
  function snapshot() {
    const now = end ?? elapsed();
    const racers = lanes.map(l=>{
      const time = l.end ?? now, states = [...l.states];
      const count = s => states.filter(x=>x === s).length;
      const passed = count('p'), failed = count('f'), errors = count('e');
      const generationMs = l.received === tasks.length || l.end !== null ? l.lastResponse : time;
      const metered = l.metered > 0 && l.metered === l.received;
      return {name:l.cfg.name,model:l.cfg.model,slots:l.cfg.slots,status:l.status,elapsedMs:Math.round(time),
        active:count('r'),passed,failed,errors,done:passed+failed+errors,states,tokens:l.tokens,
        metered:l.metered, received:l.received, generationMs:Math.round(generationMs),
        tps:metered ? recentRate(l.credits,generationMs,l.cfg.slots) : null,
        avgTps:metered && generationMs>0 ? l.tokens*1000/generationMs : null, detail:l.detail};
    });
    const status = end === null ? 'running' : lanes.some(l=>l.status==='error') ? 'error' : stopped ? 'stopped' : 'completed';
    return {status, total:tasks.length,elapsedMs:Math.round(now),racers,feed:[...feed]};
  }
  return {finished,snapshot,stop(){
    stopped=true; for(const l of lanes) if(l.end === null) l.controller.abort();
  },exportRun(){
    return {benchmark:'HumanEvalSweep',version:1,dataset:'openai/human-eval',revision:DATASET_REVISION,startedAt,
      samplePolicy:'First sample per task, no retries',snapshot:snapshot(),
      racers:lanes.map(l=>{const {apiKey, ...config}=l.cfg; return {config,samples:l.samples};})};
  }};
}
