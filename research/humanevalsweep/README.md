# HumanEvalSweep

Runs the 164 original HumanEval Python tasks against any OpenAI-compatible model server and grades the answers with the official tests. The web console is at https://llm.ciru.ai/research/humanevalsweep/

## Run your own Mistral 5 Flash and compare it with ours

Our reference is Mistral 5 Flash CROWN v7 on one AMD Strix Halo machine: **164/164**, 48.64 output tok/s on average, 18 min 21 s. [Watch the replay](https://llm.ciru.ai/research/humanevalsweep/?result=mistral-5-flash-crown-v7).

You need Python 3.10 or newer and a running model server. Get the files:

```sh
git clone --depth 1 --filter=blob:none --sparse https://github.com/ciru-ai/benchmarks.git
cd benchmarks
git sparse-checkout set research/humanevalsweep research/flash-race-api/assets research/glm-5-3-flash-sparkdash/assets
cd research/humanevalsweep
```

### In the browser

Replace the URL with your server's API base:

```sh
python3 launch.py --preset mistral-5-flash --upstream http://127.0.0.1:8080/v1 --site-dir ../..
```

Open **Configure racers** and set your model ID. The other settings are already filled in. Start the sweep, then use **Export** to save the full run. Starting a sweep in the browser also publishes its live scoreboard to an unlisted spectator link on llm.ciru.ai. The command line below does not publish anything.

### From the command line

This also needs Node 20 or newer:

```sh
npm install --no-save playwright && npx playwright install chromium
node run.mjs --upstream http://127.0.0.1:8080/v1 --model YOUR_MODEL_ID --out my-run.json
```

### Compare

```sh
python3 compare.py my-run.json
```

This prints both scores, times and speeds, any setting that differs from ours, and the tasks your model did not pass.

## Settings in the `mistral-5-flash` preset

| Setting | Value |
| --- | --- |
| Concurrent requests | 16 |
| Temperature | 1.0 |
| top_p | 1.0 |
| min_p | 0.005 |
| reasoning_effort | low |
| Max output tokens | 8,192 |
| Answers per task | 1, no retries |
| System prompt | `Complete the requested Python function. Return the complete solution as Python code.` |

Your server must accept `min_p` and `reasoning_effort`, and have enough context for 16 requests at once. If it runs fewer at a time, the rest wait in its queue. That changes the time and speed, not the test.

## What is and isn't the same

- The tasks, prompts, sampling settings and grader are the same as in our run.
- The CROWN v7 weights and its server build are not included here. Your model build, server and hardware will differ, so this compares your setup with ours. It does not recreate our machine.
- Temperature is 1.0 with no fixed seed, so scores can move by a few tasks between runs. Ours is a single run.

## Files

- `results/mistral-5-flash-crown-v7-run.json`: every request, answer, token count, timing and verdict from our run. The server address was removed and the display name was tidied.
- `results/mistral-5-flash-crown-v7.json`: the replay shown on the site.

HumanEval is from [openai/human-eval](https://github.com/openai/human-eval/tree/b9453e8f1865df0a0057a1383767caa400acfbcf). Its license is in `LICENSE-HumanEval.txt`.
