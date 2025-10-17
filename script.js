let timer;
let timeLeft;

const input = document.getElementById("timeInput");
const display = document.getElementById("display");
const startBtn = document.getElementById("startBtn");
const stopBtn = document.getElementById("stopBtn");

startBtn.addEventListener("click", () => {
  clearInterval(timer);
  timeLeft = parseInt(input.value);

  if (isNaN(timeLeft) || timeLeft <= 0) {
    alert("Введите число больше 0");
    return;
  }

  display.textContent = "Осталось: " + timeLeft + " секунд";

  timer = setInterval(() => {
    timeLeft--;
    display.textContent = "Осталось: " + timeLeft + " секунд";

    if (timeLeft <= 0) {
      clearInterval(timer);
      display.textContent = "Время вышло!";
    }
  }, 1000);
});

stopBtn.addEventListener("click", () => {
  clearInterval(timer);
  display.textContent = "Таймер остановлен!";
});