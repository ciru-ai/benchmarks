import { createRaceLane } from '../humanevalsweep/view.js';
import { recordedFrame } from '../humanevalsweep/recording.js';

const {records, taskNames} = JSON.parse(document.getElementById('replay-data').textContent);
const duration = Math.max(...records.map(record => record.snapshot.elapsedMs));
const controls = document.getElementById('controls');
const clock = document.getElementById('race-clock');
const button = document.getElementById('playback');
const buttonIcon = document.getElementById('play-icon');
const buttonLabel = button.querySelector('span');
const speed = document.getElementById('speed');
const seek = document.getElementById('seek');
const laneRoot = document.getElementById('race-lanes');
const tracks = document.querySelectorAll('[data-track]');
const board = document.querySelector('.race-board');

const lanes = records.map((record, index) => {
  const view = createRaceLane(index, {
    subtitle: record.setup + ' · Pass ' + record.passNumber,
    activeLabel: 'Active clients',
    finishDigits: 1
  });
  const track = tracks[index];
  // Carry the race track's livery through to the shared HumanEvalSweep instruments.
  view.el.style.setProperty('--lane', getComputedStyle(track).getPropertyValue('--lane'));
  laneRoot.append(view.el);
  return {
    record, view,
    status: view.el.querySelector('.status'),
    caption: view.el.querySelector('.dial-caption'),
    dial: view.el.querySelector('.dial'),
    distance: track.querySelector('.distance'),
    marker: track.querySelector('.marker'),
    count: track.querySelector('[data-track-count]').firstChild,
    time: track.querySelector('[data-track-time]')
  };
});

let position = duration;
let playing = false;
let timer = 0;
let anchorReal = 0;
let anchorRace = 0;
let multiplier = Number(speed.value);
let interacted = false;

function formatClock(ms) {
  const centiseconds = Math.round(ms / 10);
  const seconds = Math.floor(centiseconds / 100);
  return Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2, '0') + '.' +
    String(centiseconds % 100).padStart(2, '0');
}

function paint() {
  clock.textContent = formatClock(position);
  board.dataset.playing = String(playing);
  seek.value = String(Math.round(position));
  seek.setAttribute('aria-valuetext', (position / 1000).toFixed(1) + ' seconds');
  seek.style.setProperty('--progress', (position / duration * 100) + '%');
  buttonLabel.textContent = playing ? 'Pause race' : position >= duration ? 'Replay race' : 'Play race';
  buttonIcon.setAttribute('d', playing ? 'M5 4h5v16H5zM14 4h5v16h-5z' : 'M7 4L21 12 7 20Z');
  lanes.forEach(lane => {
    const {record} = lane;
    const frame = recordedFrame(record, Math.min(position, record.snapshot.elapsedMs));
    const racer = frame.racers[0];
    const finished = position >= record.snapshot.elapsedMs;
    const progress = (racer.done / frame.total * 100) + '%';
    lane.view.update({...racer, name:record.name, tps:finished ? racer.avgTps : racer.tps}, taskNames, frame.total);
    if (finished) {
      lane.status.textContent = record.snapshot.elapsedMs < duration ? 'Finished first' : 'Finished second';
    } else if (!playing) {
      lane.status.textContent = 'Paused';
      lane.status.dataset.state = 'paused';
    }
    lane.view.el.dataset.finished = String(finished);
    lane.caption.textContent = finished ? 'Run average' : 'Last 5 seconds';
    lane.dial.title = finished ? 'Output tokens divided by this pass’s generation wall time.' :
      'Output tokens received across all clients in the last five seconds.';
    lane.distance.style.width = progress;
    lane.marker.style.left = progress;
    lane.count.nodeValue = racer.done + ' ';
    lane.time.textContent = formatClock(Math.min(position, record.snapshot.elapsedMs));
  });
}

function setAnchor() {
  anchorReal = performance.now();
  anchorRace = position;
}
function updatePosition() {
  position = Math.min(duration, anchorRace + (performance.now() - anchorReal) * multiplier);
}
function tick() {
  updatePosition();
  if (position >= duration) playing = false;
  paint();
  if (playing) timer = window.setTimeout(tick, 110);
}
function start() {
  window.clearTimeout(timer);
  if (position >= duration) position = 0;
  playing = true;
  setAnchor();
  tick();
}
function pause() {
  if (playing) updatePosition();
  window.clearTimeout(timer);
  playing = false;
  paint();
}
button.addEventListener('click', () => {
  interacted = true;
  if (playing) pause();
  else start();
});
document.getElementById('restart').addEventListener('click', () => {
  interacted = true;
  position = 0;
  start();
});
seek.addEventListener('input', () => {
  interacted = true;
  window.clearTimeout(timer);
  playing = false;
  position = Number(seek.value);
  paint();
});
speed.addEventListener('change', () => {
  interacted = true;
  if (playing) updatePosition();
  multiplier = Number(speed.value);
  setAnchor();
  paint();
});
document.addEventListener('visibilitychange', () => {
  if (document.hidden && playing) pause();
});

paint();
controls.hidden = false;
document.getElementById('scrubber').hidden = false;
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => {
    if (!entries.some(entry => entry.isIntersecting)) return;
    observer.disconnect();
    if (!interacted && !document.hidden) start();
  }, {threshold: 0.35});
  observer.observe(board);
}

// Load the full server logs only when a reader opens one.
document.querySelectorAll('details[data-log]').forEach(details => {
  const pre = details.querySelector('pre');
  let loaded = false;
  let pending = false;
  details.addEventListener('toggle', async () => {
    if (!details.open || loaded || pending) return;
    pending = true;
    pre.hidden = false;
    pre.textContent = 'Loading…';
    try {
      const response = await fetch(details.dataset.log);
      if (!response.ok) throw new Error(String(response.status));
      pre.textContent = await response.text();
      loaded = true;
    } catch {
      pre.textContent = 'Could not load this preview. Open the raw file above, or reopen this panel to retry.';
    } finally {
      pending = false;
    }
  });
});
