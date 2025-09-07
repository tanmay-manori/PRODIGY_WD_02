let intervalId;
let hr = 0, min = 0, sec = 0;
let isActive = false;

const screen = document.querySelector("#display");
const btnStart = document.querySelector("#startBtn");
const btnStop = document.querySelector("#pauseBtn");
const btnReset = document.querySelector("#resetBtn");
const btnLap = document.querySelector("#lapBtn");
const lapList = document.querySelector("#laps");

// Helper --pad with zero
function pad(num) {
  return num < 10 ? "0" + num : num;
}

// Shocurrent time
function renderTime() {
  screen.innerText = `${pad(hr)}:${pad(min)}:${pad(sec)}`;
}

// Increment stopwatch
function tick() {
  sec++;
  if (sec > 59) {
    sec = 0;
    min++;
  }
  if (min > 59) {
    min = 0;
    hr++;
  }
  renderTime();
}

// Start
btnStart.onclick = () => {
  if (!isActive) {
    intervalId = setInterval(tick, 1000);
    isActive = true;
  }
};

// Pausing
btnStop.onclick = () => {
  clearInterval(intervalId);
  isActive = false;
};

// rpeat(reset_)
btnReset.onclick = () => {
  clearInterval(intervalId);
  isActive = false;
  hr = min = sec = 0;
  renderTime();
  lapList.innerHTML = "";
};

// Lap
btnLap.onclick = () => {
  if (isActive) {
    const item = document.createElement("li");
    item.textContent = `Lap-${lapList.children.length + 1} → ${screen.innerText}`;
    lapList.appendChild(item);
  }
};

// initial display
renderTime();
