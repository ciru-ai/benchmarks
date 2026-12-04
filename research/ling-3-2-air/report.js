"use strict";

const contextButtons = Array.from(document.querySelectorAll(".context-choice"));
const formatCount = new Intl.NumberFormat("en-US");
const formatSeconds = new Intl.NumberFormat("en-US", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

function selectContext(button) {
  const row = button.closest("tr");
  const { prompt, ttft, decode, mtp, copy, accepted, drafted } = row.dataset;
  const inputLabel = formatCount.format(Number(prompt)) + " input tokens";
  const prefillSeconds = formatSeconds.format(Number(ttft));
  const decodeSeconds = formatSeconds.format(Number(decode));

  for (const choice of contextButtons) {
    const selected = choice === button;
    choice.setAttribute("aria-pressed", String(selected));
    choice.closest("tr").classList.toggle("selected", selected);
  }

  document.getElementById("context-length").textContent = inputLabel;
  document.getElementById("request-ttft").textContent = prefillSeconds;
  document.getElementById("request-prefill").textContent = prefillSeconds + " s";
  document.getElementById("request-decode").textContent = decodeSeconds + " s";
  document.getElementById("request-mtp").textContent = mtp;
  document.getElementById("request-copy").textContent = copy;
  document.getElementById("request-drafts").textContent = accepted + " / " + drafted;
  document.getElementById("request-timing-bar").style.setProperty(
    "--prefill-share",
    (Number(ttft) / (Number(ttft) + Number(decode))) * 100 + "%",
  );
  document.getElementById("request-hint").textContent = prompt === "261632"
    ? "The longest prompt leaves 512 positions for output inside the 262,144-token context window."
    : "Draft acceptance counts tokens from both learned MTP and ContextCopy.";
  document.getElementById("context-announcement").textContent =
    inputLabel + ". First token in " + prefillSeconds + " seconds, decode in " +
    decodeSeconds + " seconds, " + mtp + " MTP rounds and " + copy + " ContextCopy rounds.";
}

for (const button of contextButtons) {
  button.addEventListener("click", () => selectContext(button));
  button.previousElementSibling.hidden = true;
  button.hidden = false;
}
document.getElementById("context-interaction-note").hidden = contextButtons.length === 0;
