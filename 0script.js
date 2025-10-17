function createTimer() {
  let seconds = 0; 

  return {
    getTime: function() {
      return seconds;
    },
    tick: function() {
      seconds++;
    },
    reset: function() {
      seconds = 0;
    }
  };
}

const display = document.getElementById("display");
const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const resetBtn = document.getElementById("resetBtn");

let timerObj = createTimer();
let interval = null;

function formatTime(sec) {
  let minutes = Math.floor(sec / 60);
  let seconds = sec % 60;
  return `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;
}

function updateDisplay() {
  display.textContent = formatTime(timerObj.getTime());
}

startBtn.addEventListener("click", () => {
  if (interval) return; 
  interval = setInterval(() => {
    timerObj.tick();
    updateDisplay();
  }, 1000);
});

pauseBtn.addEventListener("click", () => {
  clearInterval(interval);
  interval = null;
});

resetBtn.addEventListener("click", () => {
  clearInterval(interval);
  interval = null;
  timerObj.reset();
  updateDisplay();
});

updateDisplay(); 
