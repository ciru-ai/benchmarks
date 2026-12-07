const endpoint = '/api/humanevalsweep';
const hex = bytes => Array.from(bytes,b=>b.toString(16).padStart(2,'0')).join('');

export async function publisher() {
  const secret = hex(crypto.getRandomValues(new Uint8Array(32)));
  const id = hex(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(secret)))).slice(0,32);
  let seq = 0, pending = null, inFlight = null;
  async function send() {
    while (pending) {
      const payload = pending; pending = null;
      const result = await fetch(endpoint+'?run='+id,{method:'PUT',credentials:'omit',cache:'no-store',
        headers:{'Content-Type':'application/json','X-HumanEvalSweep':'1',Authorization:'Bearer '+secret},
        body:JSON.stringify({seq:++seq,snapshot:payload}),signal:AbortSignal.timeout(10000)});
      if (!result.ok) throw Error('Spectator update returned HTTP '+result.status+'.');
    }
  }
  return {id,url:'https://llm.ciru.ai/research/humanevalsweep/?watch='+id,
    publish(snapshot) {
      pending = snapshot;
      if (!inFlight) inFlight = send().finally(()=>{inFlight=null});
      return inFlight;
    }};
}

export async function readWatch(id) {
  if (!/^[a-f0-9]{32}$/.test(id)) throw Error('Invalid watch link.');
  const res = await fetch(endpoint+'?run='+id,{cache:'no-store',credentials:'omit',signal:AbortSignal.timeout(10000)});
  if (!res.ok) throw Error(res.status===404 ? 'This watch link has no published run yet.' : 'Spectator connection interrupted. Reconnecting…');
  return res.json();
}
