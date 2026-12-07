export async function localGateway() {
  if (!['127.0.0.1','localhost'].includes(location.hostname)) return null;
  try {
    const res = await fetch('/__sweep/config',{signal:AbortSignal.timeout(1500),cache:'no-store'});
    if (!res.ok) return null;
    const config = await res.json();
    if (!config.upstream) return null;
    return {...config,
      accepts: r => (config.upstreams ?? [config.upstream]).includes(r.baseUrl.replace(/\/$/,'')),
      async run(r,requests,signal,receive) {
        const id = crypto.randomUUID();
        const headers = {'Content-Type':'application/json','X-HumanEvalSweep':'1'};
        const cancel = () => {void fetch('/__sweep/cancel',{method:'POST',headers,body:JSON.stringify({id})}).catch(()=>{});};
        signal.addEventListener('abort',cancel,{once:true});
        try {
          const response = await fetch('/__sweep/batch',{method:'POST',headers,signal,
            body:JSON.stringify({id,baseUrl:r.baseUrl,mode:r.mode,slots:r.slots,apiKey:r.apiKey,requests})});
          if (!response.ok) throw Error('Local launcher returned HTTP ' + response.status + '.');
          const reader = response.body.pipeThrough(new TextDecoderStream()).getReader();
          let pending = '';
          for (;;) {
            const {value,done} = await reader.read();
            if (done) break;
            pending += value;
            let pos;
            while ((pos=pending.indexOf('\n')) >= 0) {
              const line=pending.slice(0,pos); pending=pending.slice(pos+1);
              if (line) receive(JSON.parse(line));
            }
          }
          if (pending.trim()) throw Error('Truncated gateway response.');
        } finally { signal.removeEventListener('abort',cancel); }
      }
    };
  } catch {return null;}
}
