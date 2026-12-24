import {PRESETS} from './engine.js';
const TOTAL = 164;
const COLORS = ['#ff6866', '#5cd3ff', '#f7bc68', '#9bafff', '#63d8af', '#e99bd2'];
const STATE = {q:'Queued', r:'Running', g:'Grading', p:'Passed', f:'Failed', e:'Error', s:'Stopped'};
const LABELS = {
  ready:'Ready', preparing:'Preparing', running:'Running', completed:'Completed', stopped:'Stopped',
  error:'Error', queued:'Queued', finished:'Completed', pending:'Pending'
};
const DEFAULT = {
  name:'Racer 1', model:'main', baseUrl:'http://127.0.0.1:18753/v1', apiKey:'',
  slots:4, mode:'chat', temperature:0.6, maxTokens:'', extra:{}
};
const $ = id => document.getElementById(id);
let configs = [];
let selectedDefaults = {};
let laneViews = [];
let lastSnapshot = null;
let lastOptions = {};
let feedKey = null, standingsKey = null, featuredKey = null;
let nextRacerNumber = 2;

function node(tag, cls, value) {
  const el = document.createElement(tag);
  if (cls) el.className = cls;
  if (value !== undefined) el.textContent = value;
  return el;
}
function write(el, value) {
  const text = String(value ?? '');
  if (el.textContent !== text) el.textContent = text;
}
function clock(ms, tenths = false) {
  const seconds = Math.max(0, Math.floor((Number(ms) || 0) / 1000));
  const hr = Math.floor(seconds / 3600);
  const padded = value => String(value).padStart(2, '0');
  const minutes = padded(Math.floor(seconds / 60) % 60);
  return (hr ? hr + ':' : '') + minutes + ':' + padded(seconds % 60) + (tenths ? '.' + Math.floor((ms || 0) / 100) % 10 : '');
}
function rate(value) {
  if (!Number.isFinite(value)) return '—';
  return value.toLocaleString('en-US', {maximumFractionDigits: value < 100 ? 1 : 0});
}
function previewRacer(c) {
  return {name:c.name,model:c.model,slots:c.slots,status:'ready',elapsedMs:0,
    active:0,passed:0,failed:0,errors:0,done:0,tokens:0,tps:null,avgTps:null,states:[]};
}
export function notice(message) {
  const target = $('notice');
  write(target, message);
  target.hidden = !message;
}

function inputField(container, name, label, value, options = {}) {
  const wrap = node('label', options.full ? 'full' : '');
  wrap.append(node('span', '', label));
  const field = node(options.choices ? 'select' : options.area ? 'textarea' : 'input');
  field.name = name;
  if (options.choices) {
    for (const [key, title] of options.choices) field.add(new Option(title, key));
  } else if (options.area) {
    field.rows = 2;
  } else {
    field.type = options.type || 'text';
  }
  if (options.required) field.required = true;
  for (const key of ['min','max','step','placeholder','maxLength']) {
    if (options[key] !== undefined) field[key] = options[key];
  }
  field.autocomplete = 'off';
  field.spellcheck = false;
  field.value = value ?? '';
  field.addEventListener('input', () => field.setCustomValidity(''));
  wrap.append(field);
  if (options.help) wrap.append(node('small','',options.help));
  container.append(wrap);
  return field;
}
function updateLegends() {
  const all = [...$('config-list').children];
  $('add-racer').disabled=all.length>=16;
  all.forEach((box, index) => {
    write(box.querySelector('legend'), 'Racer ' + (index + 1));
    box.querySelector('.remove').hidden = all.length === 1;
  });
}
function addForm(c) {
  const box = node('fieldset');
  const grid = node('div','field-grid');
  box.append(node('legend'), grid);
  inputField(grid,'name','Racer name',c.name,{required:true,maxLength:80});
  inputField(grid,'model','Model ID',c.model,{required:true,maxLength:200});
  inputField(grid,'baseUrl','API base URL',c.baseUrl,{type:'url',required:true,full:true});
  inputField(grid,'apiKey','API key (optional)',c.apiKey,{type:'password',placeholder:'Bearer token'});
  inputField(grid,'mode','Request mode',c.mode,{choices:[['chat','Chat completions'],['completion','Text completions']]});
  inputField(grid,'slots','Parallel slots',c.slots,{type:'number',min:1,max:164,step:1,required:true});
  inputField(grid,'temperature','Temperature',c.temperature,{type:'number',min:0,max:2,step:'any',required:true});
  inputField(grid,'maxTokens','Output token cap (optional)',c.maxTokens,{type:'number',min:1,step:1,placeholder:'Endpoint default'});
  inputField(grid,'extra','Extra sampler parameters (JSON)',Object.keys(c.extra || {}).length ? JSON.stringify(c.extra) : '',
    {area:true,full:true,placeholder:'{"top_p":0.8,"top_k":20}'});
  const remove = node('button','remove','Remove racer');
  remove.type = 'button';
  remove.addEventListener('click', () => {
    box.remove();
    updateLegends();
    $('add-racer').focus();
  });
  const presets = Object.values(PRESETS).map(({label,config}) => {
    const preset = node('button','preset','Use '+label+' settings');
    preset.type='button';
    preset.addEventListener('click',()=>{
      const values={maxTokens:'',...config,extra:JSON.stringify(config.extra)};
      for (const [key,value] of Object.entries(values)) {
        const field=box.querySelector('[name="'+key+'"]');
        if (field) {field.value=value;field.setCustomValidity('');}
      }
    });
    return preset;
  });
  box.append(...presets,remove);
  $('config-list').append(box);
  updateLegends();
  return box;
}
function readForm(box) {
  const get = name => box.querySelector('[name="' + name + '"]');
  const config = {};
  for (const key of ['name','model','baseUrl','apiKey','mode']) config[key] = get(key).value.trim();
  for (const key of ['name','model']) {
    if (!config[key]) {
      get(key).setCustomValidity('Enter a ' + (key === 'model' ? 'model ID.' : 'racer name.'));
      get(key).reportValidity();
      return null;
    }
  }
  try {
    const url = new URL(config.baseUrl);
    if (!['http:','https:'].includes(url.protocol) || url.username || url.password || url.hash || url.search) throw new Error();
  } catch {
    get('baseUrl').setCustomValidity('Enter an HTTP or HTTPS API base URL without credentials, a query or a fragment.');
    get('baseUrl').reportValidity();
    return null;
  }
  config.slots = Number(get('slots').value);
  config.temperature = Number(get('temperature').value);
  if (config.temperature <= 0) {
    get('temperature').setCustomValidity('Choose a temperature above zero and up to 2.');
    get('temperature').reportValidity();
    return null;
  }
  config.maxTokens = get('maxTokens').value ? Number(get('maxTokens').value) : '';
  const raw = get('extra').value.trim();
  try {
    config.extra = raw ? JSON.parse(raw) : {};
    if (!config.extra || typeof config.extra !== 'object' || Array.isArray(config.extra)) throw new Error();
  } catch {
    get('extra').setCustomValidity('Enter a JSON object of sampler parameters, or leave this field blank.');
    get('extra').reportValidity();
    return null;
  }
  return config;
}
export function initView(handlers, defaults = {}) {
  selectedDefaults = {...DEFAULT, ...defaults};
  configs = [{...selectedDefaults}];
  $('configure').addEventListener('click', () => {
    $('config-list').replaceChildren();
    configs.forEach(addForm);
    $('settings').showModal();
  });
  $('close').addEventListener('click', () => $('settings').close());
  $('add-racer').addEventListener('click', () => {
    const box = addForm({...selectedDefaults,name:'Racer ' + nextRacerNumber++,apiKey:''});
    box.querySelector('input').focus();
  });
  $('racer-form').addEventListener('submit', e => {
    e.preventDefault();
    const updated = [];
    for (const box of $('config-list').children) {
      const config = readForm(box);
      if (!config) return;
      updated.push(config);
    }
    configs = updated;
    $('settings').close();
    render(lastSnapshot || {status:'ready'}, lastOptions);
  });
  $('settings').addEventListener('close', () => $('config-list').replaceChildren());
  $('copy-command').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText($('launch-command').textContent);
      write($('copy-command'), 'Copied');
    } catch {
      const range = document.createRange();
      range.selectNodeContents($('launch-command'));
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      write($('copy-command'), 'Selected');
    }
  });
  $('start').addEventListener('click', () => handlers.start(configs.map(c => ({...c,extra:{...c.extra}}))));
  $('stop').addEventListener('click', () => handlers.stop());
  $('share').addEventListener('click', () => handlers.share(configs));
  $('export').addEventListener('click', () => handlers.exportRun());
  render({status:'ready'}, {});
}

const SVG = 'http://www.w3.org/2000/svg';
function svg(tag, attrs) {
  const el = document.createElementNS(SVG, tag);
  for (const [key,value] of Object.entries(attrs)) el.setAttribute(key, value);
  return el;
}
function polar(radius, angle) {
  const a = angle * Math.PI / 180;
  return [101 + radius * Math.sin(a), 84 - radius * Math.cos(a)];
}
function arc(radius, start, end) {
  return 'M ' + polar(radius,start).join(' ') + ' A ' + radius + ' ' + radius + ' 0 ' +
    (end-start > 180 ? '1' : '0') + ' 1 ' + polar(radius,end).join(' ');
}
function gauge() {
  const el = node('div','dial');
  const cap = node('span','dial-caption','Token throughput');
  el.title = 'Output tokens returned by completed requests across all slots over the last five seconds or the last full round of slots, whichever is longer. Average throughput uses generation wall time.';
  const dial = svg('svg', {viewBox:'0 0 202 133','aria-hidden':'true'});
  dial.append(svg('path',{d:arc(76,-115,115),fill:'none',stroke:'#34393e','stroke-width':6}));
  const fill = svg('path',{d:arc(76,-115,115),fill:'none',stroke:'var(--lane)','stroke-width':6,pathLength:100});
  dial.append(fill);
  const labels = [];
  for (let i=0; i<=40; i++) {
    const angle = -115 + i * 230 / 40;
    const major = i % 10 === 0;
    const [x1,y1] = polar(68,angle);
    const [x2,y2] = polar(major ? 58 : 63,angle);
    dial.append(svg('line',{x1,y1,x2,y2,stroke:major ? '#cdd1d5' : '#777e86','stroke-width':major ? 1.4 : .8}));
    if (major) {
      const [x,y] = polar(48,angle);
      const mark = svg('text',{x,y:y+2,'text-anchor':'middle',class:'dial-tick-label'});
      dial.append(mark);
      labels.push(mark);
    }
  }
  const needle = svg('g',{});
  needle.append(svg('path',{d:'M 99.4 83.5 101 25 102.6 83.5 Z',fill:'var(--lane)'}));
  dial.append(needle,svg('circle',{cx:101,cy:84,r:4,fill:'var(--lane)'}),svg('circle',{cx:101,cy:84,r:1.6,fill:'#181b1d'}));
  const value = svg('text',{x:101,y:111,'text-anchor':'middle',class:'dial-value'});
  const unit = svg('text',{x:101,y:124,'text-anchor':'middle',class:'dial-unit'});
  unit.textContent = 'TOKENS / SEC';
  dial.append(value, unit);
  const avg = node('div','dial-avg');
  avg.append('Avg ', node('b','','—'), ' tok/s');
  const accessible = node('span','visually-hidden');
  el.append(cap,dial,accessible,avg);
  let lastScale, goal = 0, shown = 0, position = 0, finalText = '—', frame = 0, lastTime = 0, lastText = 0;
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  function place() {
    fill.setAttribute('stroke-dasharray', (position * 100) + ' 100');
    needle.setAttribute('transform','rotate(' + (-115 + 230*position) + ' 101 84)');
  }
  function settle() {
    shown = goal;
    position = Math.min(1,goal/lastScale);
    place();
    write(value,finalText);
  }
  // Glide to the newest reading on every display frame.
  function step(now) {
    const ease = 1 - Math.exp(-Math.min(100,now-lastTime)/220);
    lastTime = now;
    const target = Math.min(1,goal/lastScale);
    shown += (goal-shown)*ease;
    position += (target-position)*ease;
    if (Math.abs(target-position) < .0005 && Math.abs(goal-shown) < lastScale*.0005) {
      frame = 0;
      return settle();
    }
    place();
    if (now-lastText > 120) {lastText = now;write(value,rate(shown));}
    frame = requestAnimationFrame(step);
  }
  return {el, update(tps,mean,digits) {
    const current = Math.max(0, Number(tps) || 0);
    // Keep scale marks legible as aggregate throughput reaches thousands of tokens/s.
    const upper = Math.max(100,current);
    const power = 10 ** Math.floor(Math.log10(upper));
    const multiple = [1,2,4,8,10].find(n => n * power >= upper) || 10;
    // The dial only grows during a sweep, so its marks do not flip back and forth.
    const scale = Number.isFinite(tps) ? Math.max(lastScale || 0,multiple * power) : 100;
    if (scale !== lastScale) {
      labels.forEach((label,i) => {
        const n = scale * i / 4;
        write(label,n >= 1000 ? (n/1000) + 'k' : n);
      });
      lastScale = scale;
    }
    const displayed = Number.isFinite(tps) && digits !== undefined ? tps.toFixed(digits) : rate(tps);
    goal = current;
    finalText = displayed;
    if (!Number.isFinite(tps) || still.matches) {
      cancelAnimationFrame(frame);
      frame = 0;
      settle();
    } else if (!frame) {
      lastTime = performance.now();
      frame = requestAnimationFrame(step);
    }
    write(accessible,Number.isFinite(tps) ? displayed + ' tokens per second.' : 'Throughput unavailable.');
    write(avg.querySelector('b'),rate(mean));
  }};
}
function metric(key,label) {
  const el = node('div','metric');
  el.dataset.key = key;
  const title = node('div','metric-label',label);
  const value = node('div','metric-value');
  const main = node('span'), secondary = node('small');
  value.append(main,secondary);
  el.append(title,value);
  return {el,title,update(num,sub) {write(main,num);write(secondary,sub);}};
}
export function createRaceLane(index, {subtitle, activeLabel = 'Active slots', finishDigits} = {}) {
  const el = node('article','lane panel');
  el.style.setProperty('--lane',COLORS[index%COLORS.length]);
  const head = node('div','lane-head');
  const id = node('div','lane-id');
  const name = node('h3');
  const info = node('div','micro');
  const group = node('div');
  group.append(name,info);
  id.append(node('span','lane-index',String(index+1).padStart(2,'0')),group);
  const status = node('div','status');
  head.append(id,status);
  const body = node('div','lane-body');
  const dial = gauge();
  const telemetry = node('div','telemetry-body');
  const metrics = node('div','metrics');
  const score = metric('score','Score');
  const passRate = node('div','pass-rate');
  score.el.append(passRate);
  const done = metric('done','Tasks finished');
  const active = metric('active',activeLabel);
  active.el.title = 'Concurrent model requests in flight. The server may queue requests above its native slot count.';
  const nonpass = metric('nonpass','Failed / errors');
  metrics.append(score.el,done.el,active.el,nonpass.el);
  const section = node('div','task-section');
  const mapHead = node('div','map-head');
  mapHead.append(node('strong','','Task map'), node('span','map-axis','HumanEval/0 – 163'));
  const grid = node('div','task-map');
  grid.setAttribute('role','group');
  grid.setAttribute('aria-label','HumanEval tasks. Use arrow keys to inspect each result.');
  const foot = node('div','map-foot');
  const legend = node('div','legend');
  for (const [key,label] of Object.entries(STATE)) {
    const item = node('span');
    const swatch = node('i');
    swatch.dataset.state = key;
    item.append(swatch,label);
    if (key === 's') item.hidden = true;
    legend.append(item);
  }
  const inspector = node('div','task-inspector','Inspect a task');
  const detail = node('div','lane-detail');
  detail.hidden = true;
  foot.append(legend,inspector);
  section.append(mapHead,grid,foot,detail);
  telemetry.append(metrics,section);
  body.append(dial.el,telemetry);
  el.append(head,body);
  let activeTask = null;
  let keyboardTask = 0;
  let previousStates = '', previousNames;
  const cells = [];
  function inspect(i) {
    if (i === null || i < 0 || i >= cells.length) return;
    if (activeTask !== null && i !== activeTask) cells[activeTask].classList.remove('selected');
    activeTask = i;
    cells[i].classList.add('selected');
    write(inspector,cells[i].title);
  }
  for (let i=0; i<TOTAL; i++) {
    const cell = node('button','task');
    cell.type = 'button';
    cell.dataset.index = i;
    cell.tabIndex = i ? -1 : 0;
    grid.append(cell);
    cells.push(cell);
  }
  function indexFor(e) {
    const value = e.target.closest('.task')?.dataset.index;
    return value === undefined ? null : Number(value);
  }
  function press(i) {
    if (i === null) return;
    cells[keyboardTask].tabIndex = -1;
    keyboardTask = i;
    cells[i].tabIndex = 0;
    inspect(i);
  }
  grid.addEventListener('pointerover',e => inspect(indexFor(e)));
  grid.addEventListener('click',e => press(indexFor(e)));
  grid.addEventListener('focusin',e => press(indexFor(e)));
  grid.addEventListener('keydown',e => {
    const columns = Number(getComputedStyle(grid).getPropertyValue('--cols'));
    const offsets = {ArrowRight:1,ArrowLeft:-1,ArrowDown:columns,ArrowUp:-columns,Home:-TOTAL,End:TOTAL};
    if (!(e.key in offsets)) return;
    e.preventDefault();
    const next = Math.max(0,Math.min(TOTAL - 1,keyboardTask + offsets[e.key]));
    cells[next].focus();
  });
  return {el,update(r,names,total) {
    write(name,r.name);
    write(info,subtitle ?? ((r.model || 'Model') + ' · ' + r.slots + (r.slots === 1 ? ' slot' : ' slots')));
    write(status,LABELS[r.status] || r.status || 'Ready');
    status.dataset.state = r.status || 'ready';
    dial.update(r.tps,r.avgTps,r.status === 'completed' ? finishDigits : undefined);
    const final = Number(r.passed||0) + Number(r.failed||0) === total;
    const started = r.status !== 'ready' && r.status !== 'queued';
    write(score.title,final || !started ? 'Score' : 'Score · provisional');
    score.update(r.passed||0,' / '+total);
    write(passRate,'pass@1 ' + ((r.passed||0)*100/total).toFixed(1) + '%');
    done.update(r.done||0,' / '+total);
    active.update(r.active||0,' / '+r.slots);
    nonpass.update(r.failed||0,' / '+(r.errors||0));
    nonpass.el.title = (r.failed||0) + ' test failures and ' + (r.errors||0) + ' infrastructure errors';
    const states = Array.isArray(r.states) ? r.states.join('') : String(r.states||'');
    if (previousStates === states && previousNames === names && cells[0].title) return updateDetail(r);
    const namesChanged = previousNames !== names;
    for (let i=0; i<TOTAL; i++) {
      const code = states[i] in STATE ? states[i] : 'q';
      const cell = cells[i];
      if (!namesChanged && cell.dataset.state === code && cell.title) continue;
      cell.dataset.state = code;
      const task = names?.[i];
      const entry = typeof task === 'string' ? task : task?.entry_point;
      const label = 'HumanEval/' + i + (entry ? ' · '+entry : '') + ' · ' + STATE[code];
      cell.title = label;
      cell.setAttribute('aria-label',label);
    }
    previousStates = states;
    previousNames = names;
    legend.lastElementChild.hidden = !states.includes('s');
    if (activeTask !== null) inspect(activeTask);
    updateDetail(r);
  }};
  function updateDetail(r) {
    const msg = typeof r.detail === 'string' ? r.detail : '';
    detail.hidden = !msg;
    write(detail,msg);
  }
}

function updateStandings(racers,total) {
  const rows = racers.map(r => ({name:r.name,passed:Number(r.passed)||0,valid:(Number(r.passed)||0)+(Number(r.failed)||0) === total,
    elapsed:r.elapsedMs||0,done:r.done||0,status:r.status}));
  // Finishing time breaks ties only after both full scores are known.
  rows.sort((a,b) => b.passed - a.passed || Number(b.valid) - Number(a.valid) || (a.valid && b.valid ? a.elapsed - b.elapsed : 0));
  const key = JSON.stringify(rows.map(r => [r.name,r.passed,r.valid,clock(r.elapsed),r.done,r.status]));
  if (key === standingsKey) return;
  standingsKey = key;
  let rank = 1;
  const elements = rows.map((r,i) => {
    const prev = rows[i-1];
    if (prev && (prev.passed !== r.passed || prev.valid !== r.valid || (r.valid && prev.elapsed !== r.elapsed))) rank = i+1;
    const row = node('tr');
    const position = node('td','',r.status === 'ready' || !r.done ? '—' : String(rank).padStart(2,'0'));
    const points = node('td','',r.passed + '/' + total);
    points.title = r.valid ? 'Final score' : 'Provisional score';
    row.append(position,node('td','',r.name),points,node('td','',clock(r.elapsed)));
    return row;
  });
  if (!elements.length) {
    const row = node('tr');
    const cell = node('td','','Waiting for racer data.');
    cell.colSpan = 4;
    row.append(cell);
    elements.push(row);
  }
  $('standings').replaceChildren(...elements);
}
function updateFeed(feed,racers,status) {
  const sorted = [...(feed || [])].sort((a,b) => (b.elapsedMs||0) - (a.elapsedMs||0)).slice(0,40);
  const key = JSON.stringify([sorted,racers.map(r => r.name),status]);
  if (key === feedKey) return;
  feedKey = key;
  const output = sorted.map(event => {
    const racer = typeof event.racer === 'number' ? racers[event.racer]?.name : event.racer;
    const task = Number.isInteger(event.task) ? 'HumanEval/' + event.task : event.task;
    const body = [racer,task,event.label].filter(Boolean).join(' · ');
    const row = node('li');
    row.append(node('span','feed-time',clock(event.elapsedMs,true)), node('span','',body));
    return row;
  });
  if (!output.length) output.push(node('li','empty',status === 'ready' ? 'Events appear when the sweep starts.' : 'No events received.'));
  $('feed').replaceChildren(...output);
}
function updateFeatured(featured) {
  const key = JSON.stringify(featured || []);
  if (key === featuredKey) return;
  featuredKey = key;
  const links = [];
  let heading = null;
  for (const entry of featured || []) {
    if (!entry?.url || !entry?.label) continue;
    let url;
    try { url = new URL(entry.url,location.href); } catch { continue; }
    if (!['https:','http:'].includes(url.protocol)) continue;
    const a = node('a','',entry.label);
    a.href = url.href;
    const group = node('div','featured-run');
    const arrow = svg('svg',{'aria-hidden':'true'});
    arrow.append(svg('use',{href:'#i-arrow'}));
    a.append(arrow);
    group.append(a);
    if (entry.summary) group.append(node('span','featured-summary',entry.summary));
    if (entry.group && entry.group !== heading) {
      heading = entry.group;
      links.push(node('span','featured-heading',heading));
    }
    links.push(group);
  }
  $('featured').replaceChildren(...links);
  $('featured').hidden = !links.length;
}
export function render(snapshot = {}, options = {}) {
  lastSnapshot = snapshot || {};
  lastOptions = options;
  const watch = Boolean(options.watch);
  const status = lastSnapshot.status || 'ready';
  const busy = status === 'preparing' || status === 'running';
  const total = Number(lastSnapshot.total) || TOTAL;
  const supplied = lastSnapshot.racers || [];
  const racers = !watch && (status === 'ready' || (!supplied.length && status === 'preparing')) ? configs.map(previewRacer) : supplied;
  const timestamp = clock(lastSnapshot.elapsedMs,true);
  const [whole,fraction] = timestamp.split('.');
  const elapsed = $('elapsed');
  if (elapsed.firstChild.nodeValue !== whole) elapsed.firstChild.nodeValue = whole;
  write(elapsed.lastElementChild,'.' + fraction);
  const runState = options.stale && busy ? 'stale' : status;
  write($('run-status'),runState === 'stale' ? 'Updates delayed' : LABELS[runState] || status);
  $('run-status').dataset.state = runState;
  const meta = [];
  if (watch) meta.push(options.recorded ? 'Recorded sweep' : 'Spectator view');
  else if (options.gateway) meta.push('Local launcher');
  meta.push(racers.length + (racers.length === 1 ? ' racer' : ' racers'),total + ' tasks');
  write($('run-meta'),meta.join(' · '));
  $('start').hidden = watch || busy;
  $('configure').hidden = watch;
  $('configure').disabled = busy;
  $('stop').hidden = watch || !busy;
  $('share').disabled = !options.shareReady;
  $('export').disabled = !options.canExport;
  $('new-run').hidden = !watch;
  write($('lane-count'),String(racers.length).padStart(2,'0') + (racers.length === 1 ? ' lane' : ' lanes'));
  if (laneViews.length !== racers.length) {
    laneViews = racers.map((_,i) => createRaceLane(i));
    $('lanes').replaceChildren(...laneViews.map(l => l.el));
  }
  racers.forEach((r,i) => laneViews[i].update(r,options.taskNames,total));
  updateStandings(racers,total);
  updateFeed(lastSnapshot.feed,racers,status);
  updateFeatured(options.featured);
}
