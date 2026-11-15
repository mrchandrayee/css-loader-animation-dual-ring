const loader = document.querySelector(".loader");
const speedSelect = document.getElementById("speed");
const toggleButton = document.getElementById("toggle");
const copyButton = document.getElementById("copy");
const status = document.getElementById("status");

let paused = false;

speedSelect.addEventListener("change", () => {
  const multiplier = Number(speedSelect.value);
  loader.style.animationDuration = `${multiplier}s`;
  loader.style.setProperty("--inner-duration", `${multiplier * 0.7}s`);
  loader.style.setProperty("--inner-animation", `spinReverse ${multiplier * 0.7}s linear infinite`);
  loader.style.setProperty("animation-play-state", paused ? "paused" : "running");
  status.textContent = "Animation speed updated.";
});

const innerStyle = document.createElement("style");
innerStyle.textContent = ".loader::before { animation-duration: var(--inner-duration, .7s); animation-play-state: var(--play-state, running); }";
document.head.appendChild(innerStyle);

toggleButton.addEventListener("click", () => {
  paused = !paused;
  loader.style.animationPlayState = paused ? "paused" : "running";
  loader.style.setProperty("--play-state", paused ? "paused" : "running");
  toggleButton.textContent = paused ? "Resume animation" : "Pause animation";
  status.textContent = paused ? "Animation paused." : "Animation resumed.";
});

copyButton.addEventListener("click", async () => {
  const source = `.loader {
  width: 200px;
  height: 200px;
  border-radius: 50%;
  border: 10px solid rgba(255,255,255,0.1);
  border-top-color: #d608e9;
  border-right-color: #b966d8;
  animation: spin 1s linear infinite;
  position: relative;
}
.loader::before {
  content: "";
  position: absolute;
  inset: 10px;
  border-radius: 50%;
  border: 4px solid transparent;
  border-bottom-color: #4f570c;
  animation: spinReverse 0.7s linear infinite;
}
.loader::after {
  content: "";
  position: absolute;
  width: 8px;
  height: 8px;
  background: #fff;
  border-radius: 50%;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  box-shadow: 0 0 15px rgba(255,255,255,0.8);
}
@keyframes spin { to { transform: rotate(360deg); } }
@keyframes spinReverse { to { transform: rotate(-360deg); } }`;
  try {
    await navigator.clipboard.writeText(source);
    status.textContent = "Loader CSS copied to clipboard.";
  } catch {
    status.textContent = "Clipboard unavailable. Copy the CSS from style.css.";
  }
});
