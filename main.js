

const time = document.querySelector('.time');
const startButton = document.querySelector('.startButton');
const stopButton = document.querySelector('.stopButton');
const resetButton = document.querySelector('.resetButton');

let startTime;
let stopTime = 0;
let intervalTime;

function displayTime() {
  intervalTime = setInterval(function() {
    stopTime = Date.now() - startTime;
    let h = Math.floor(stopTime / 1000 / 60 / 60);
    let m = Math.floor((stopTime / 1000 / 60) % 60);
    let s = Math.floor((stopTime / 1000) % 60);
    let ms = Math.floor((stopTime % 1000) / 100);
    time.textContent = `${h}:${m}:${s}.${ms}`;
  }, 8);
}

startButton.addEventListener('click', () => {
  startButton.disabled = true;
  stopButton.disabled = false;
  resetButton.disabled = true;
  startTime = Date.now() - stopTime;
  displayTime();
});

stopButton.addEventListener('click', function() {
  startButton.disabled = false;
  stopButton.disabled = true;
  resetButton.disabled = false;
  clearInterval(intervalTime);
});

resetButton.addEventListener('click', function() {
  startButton.disabled = false;
  stopButton.disabled = true;
  resetButton.disabled = true;
  time.textContent = '0:0:0:0';
  stopTime = 0;
});






