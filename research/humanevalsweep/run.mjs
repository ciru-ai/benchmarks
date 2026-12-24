// Run a HumanEvalSweep preset from the command line and save the full result.
// Uses the same page, launcher and grader as the web console.
// Setup: npm install --no-save playwright && npx playwright install chromium
// Usage: node run.mjs --upstream http://127.0.0.1:8080/v1 --model MODEL_ID [--name NAME] [--preset mistral-5-flash] [--slots 16] [--out my-run.json]
// If the server needs a key, set SWEEP_API_KEY. The key is not saved in the result.
import {spawn} from 'node:child_process';
import {writeFile} from 'node:fs/promises';
import {once} from 'node:events';
import {dirname, resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {parseArgs} from 'node:util';
import {PRESETS} from './engine.js';

const {values:args} = parseArgs({options:{
  upstream:{type:'string'}, model:{type:'string'}, name:{type:'string'}, slots:{type:'string'},
  preset:{type:'string',default:'mistral-5-flash'}, out:{type:'string',default:'my-run.json'}
}});
if (!args.upstream || !args.model || !Object.hasOwn(PRESETS,args.preset)) {
  console.error('Usage: node run.mjs --upstream http://127.0.0.1:8080/v1 --model MODEL_ID [--name NAME] [--preset '+
    Object.keys(PRESETS).join('|')+'] [--slots N] [--out FILE]');
  process.exit(2);
}
const {chromium} = await import('playwright').catch(()=>{
  console.error('Install the browser driver first: npm install --no-save playwright && npx playwright install chromium');
  process.exit(2);
});
const here = dirname(fileURLToPath(import.meta.url)), site = resolve(here,'../..');
const config = {...PRESETS[args.preset].config, baseUrl:args.upstream.replace(/\/$/,''), model:args.model,
  name:args.name ?? args.model, apiKey:process.env.SWEEP_API_KEY ?? ''};
if (args.slots) config.slots = Number(args.slots);

const launcher = spawn(process.env.PYTHON ?? 'python3',[resolve(here,'launch.py'),'--site-dir',site,'--no-browser',
  '--upstream',config.baseUrl,'--port','0'],{stdio:['ignore','pipe','inherit']});
let browser;
try {
  const line = await Promise.race([
    once(launcher.stdout,'data').then(([data])=>data.toString()),
    once(launcher,'exit').then(()=>{throw Error('The launcher did not start.');})
  ]);
  browser = await chromium.launch({args:['--disable-background-timer-throttling','--disable-renderer-backgrounding']});
  const page = await browser.newPage();
  page.on('console',m=>{if (m.text().startsWith('sweep ')) console.log(m.text().slice(6));});
  await page.goto(line.trim().split(/\s+/).at(-1));
  const run = await page.evaluate(async config=>{
    const [{runRace},{prepareGrader,grade},{localGateway}] =
      await Promise.all([import('./engine.js'),import('./grader.js'),import('./gateway.js')]);
    const [batch,tasks] = await Promise.all([localGateway(),fetch('./tasks.json').then(r=>r.json()),prepareGrader()]);
    if (!batch || tasks.length !== 164) throw Error('The sweep could not load its launcher or tasks.');
    const race = runRace([config],tasks,{grade,batch});
    const report = ()=>{
      const r = race.snapshot().racers[0];
      console.log(`sweep ${Math.round(r.elapsedMs/1000)}s  ${r.done}/164 done  ${r.passed} passed  ${r.failed} failed`);
    };
    const clock = setInterval(report,15000);
    await race.finished;
    clearInterval(clock);
    report();
    return race.exportRun();
  },config);
  for (const racer of run.racers) delete racer.config.baseUrl;
  await writeFile(args.out,JSON.stringify(run,null,1)+'\n');
  const result = run.snapshot.racers[0];
  console.log('Saved '+args.out);
  if (result.status !== 'completed') {
    console.error('The sweep did not finish: '+result.detail);
    process.exitCode = 1;
  }
} finally {
  await browser?.close();
  launcher.kill();
}
