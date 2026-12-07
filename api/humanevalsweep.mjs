import {createHash} from 'node:crypto';
import {get,put,BlobPreconditionFailedError} from '@vercel/blob';

const statuses = new Set(['preparing','running','completed','stopped','error']);
const terminal = new Set(['completed','stopped','error']);
const labels = new Set(['Passed','Failed tests','Endpoint or grader error']);
const unsigned = (v,max=Number.MAX_SAFE_INTEGER) => typeof v === 'number' && Number.isFinite(v) && v >= 0 && v <= max;
const word = (v,max) => typeof v === 'string' && v.length > 0 && v.length <= max;
const rate = v => v === null || unsigned(v,1e9);

export function publicSnapshot(body) {
  if (!body || !statuses.has(body.status) || body.total !== 164 || !unsigned(body.elapsedMs) ||
      !Array.isArray(body.racers) || !body.racers.length || body.racers.length > 16 || !Array.isArray(body.feed)) throw Error();
  const racers = body.racers.map(r => {
    if (!r || !word(r.name,100) || !word(r.model,240) || !statuses.has(r.status) ||
      !Number.isInteger(r.slots) || r.slots < 1 || r.slots > 164 || !unsigned(r.elapsedMs) ||
      !Array.isArray(r.states) || r.states.length !== 164 || r.states.some(s=>!['q','r','g','p','f','e','s'].includes(s)) ||
      !rate(r.tps) || !rate(r.avgTps) || !unsigned(r.tokens) || !unsigned(r.generationMs) ||
      !unsigned(r.received,164) || !unsigned(r.metered,r.received)) throw Error();
    const count = state => r.states.filter(s => s === state).length;
    const passed = count('p'), failed = count('f'), errors = count('e');
    return {name:r.name, model:r.model, slots:r.slots, status:r.status, elapsedMs:r.elapsedMs,
      active:count('r'), passed,failed,errors,done:passed+failed+errors,states:r.states,
      tokens:r.tokens,tps:r.tps,avgTps:r.avgTps,generationMs:r.generationMs,received:r.received,metered:r.metered};
  });
  const feed = body.feed.slice(0,24).map(f=>{
    if (!f || !unsigned(f.elapsedMs) || !racers.some(r=>r.name===f.racer) ||
      !/^HumanEval\/(?:0|[1-9]\d{0,2})$/.test(f.task) || Number(f.task.slice(10))>163 || !labels.has(f.label)) throw Error();
    return {elapsedMs:f.elapsedMs,racer:f.racer,task:f.task,label:f.label};
  });
  return {status:body.status,total:164,elapsedMs:body.elapsedMs,racers,feed};
}

export default async function handler(req,res) {
  res.setHeader('Cache-Control','private, no-store');
  res.setHeader('X-Content-Type-Options','nosniff');
  const id = req.query?.run ?? new URL(req.url,'http://localhost').searchParams.get('run');
  if (!/^[0-9a-f]{32}$/.test(id ?? '')) return res.status(400).json({error:'Invalid watch ID.'});
  const pathname = 'sweeps/' + id + '.json';
  if (req.method !== 'GET' && req.method !== 'PUT') return res.status(405).end();
  if (req.method === 'PUT') {
    const secret = (req.headers.authorization ?? '').replace(/^Bearer /,'');
    if (!/^[0-9a-f]{64}$/.test(secret) || createHash('sha256').update(secret).digest('hex').slice(0,32) !== id)
      return res.status(403).json({error:'A host key is required to update this run.'});
  }
  try {
    if (req.method === 'GET') {
      const obj = await get(pathname,{access:'private',useCache:false});
      if (!obj) return res.status(404).json({error:'Watch link not found.'});
      const saved = await new Response(obj.stream).json();
      return res.status(200).json(saved);
    }
    if (Number(req.headers['content-length'] || 0)>80000) return res.status(413).end();
    let snapshot, seq;
    try {
      const update = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
      seq = update.seq;
      if (!Number.isSafeInteger(seq) || seq<1) throw Error();
      snapshot = publicSnapshot(update.snapshot);
    } catch { return res.status(400).json({error:'Invalid race update.'}); }
    // A compressed representation carries a weak ETag. Blob conditional writes
    // need the strong ETag for the underlying bytes.
    const prior = await get(pathname,{access:'private',useCache:false,headers:{'Accept-Encoding':'identity'}});
    const previous = prior ? await new Response(prior.stream).json() : null;
    if (previous && (previous.seq >= seq || terminal.has(previous.snapshot.status))) return res.status(200).json({seq:previous.seq});
    const updatedAt = Date.now();
    if (previous && !terminal.has(snapshot.status) && updatedAt-previous.updatedAt < 850) return res.status(429).json({error:'Publish at most once per second.'});
    const data = JSON.stringify({seq,updatedAt,snapshot});
    await put(pathname,data,{access:'private',addRandomSuffix:false,allowOverwrite:!!prior,contentType:'application/json',
      ...(prior ? {ifMatch:prior.blob.etag} : {})});
    return res.status(200).json({seq});
  } catch (e) {
    if (e instanceof BlobPreconditionFailedError) return res.status(409).json({error:'A newer update is available.'});
    return res.status(503).json({error:'The live scoreboard is temporarily unavailable.'});
  }
}
