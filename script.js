let steps = 0;
let lastY = 0;
let threshold = 12;

const stepsDisplay = document.getElementById("steps");
const startBtn = document.getElementById("startBtn");

function handleMotion(event) {
  let y = event.accelerationIncludingGravity.y;

  if (Math.abs(y - lastY) > threshold) {
    steps++;
    stepsDisplay.textContent = steps;
    lastY = y;
  }
}

startBtn.addEventListener("click", async () => {
  if (typeof DeviceMotionEvent.requestPermission === "function") {
    const permission = await DeviceMotionEvent.requestPermission();
    if (permission === "granted") {
      window.addEventListener("devicemotion", handleMotion);
    }
  } else {
    window.addEventListener("devicemotion", handleMotion);
  }
});