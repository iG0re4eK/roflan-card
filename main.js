const clickBtn = document.getElementById("clickBtn");
const headerImg = document.getElementById("headerImg");
const changeText = document.getElementById("changeText");
const myCanvas = document.getElementById("myCanvas");
const header = document.getElementById("header");

const ctx = myCanvas.getContext("2d");
const STORAGE_KEY_TEXT = "editable_text_content";
const STORAGE_KEY_SNOW = "snow_mode";
const countSnowBalls = 40;

let isSnowMode = true;
let snowBalls = [];
let animationID = null;

clickBtn.addEventListener("click", () => {
  isSnowMode = !isSnowMode;
  updateButtonState(isSnowMode);
  saveSnow();

  if (isSnowMode) {
    startSnowAnimation();
  } else {
    stopSnowAnimation();
    clearCanvas();
  }
});

function updateButtonState(state) {
  clickBtn.innerText = state ? "Снег вкл" : "Снег выкл";
  clickBtn.classList.toggle("press", !state);
}

headerImg.addEventListener("click", () => {
  headerImg.style.animation = "rotate 0.5s forwards";

  headerImg.addEventListener(
    "animationend",
    () => {
      headerImg.style.animation = "";
    },
    { once: true }
  );
});

function restoreText() {
  const savedText = localStorage.getItem(STORAGE_KEY_TEXT);
  if (savedText) {
    changeText.innerText = savedText;
  }
}

function saveText() {
  localStorage.setItem(STORAGE_KEY_TEXT, changeText.innerText);
}

function restoreSnow() {
  const savedState = localStorage.getItem(STORAGE_KEY_SNOW);
  if (savedState !== null) {
    isSnowMode = savedState === "true";
  }
}

function saveSnow() {
  localStorage.setItem(STORAGE_KEY_SNOW, isSnowMode.toString());
}

changeText.addEventListener("blur", () => {
  saveText();
});

window.addEventListener("load", () => {
  restoreText();
  restoreSnow();
  updateButtonState(isSnowMode);
  resizeCanvas();
  if (isSnowMode) {
    snowBalls = generateSnowBall(countSnowBalls, header.offsetWidth);
    startSnowAnimation();
  }
});

window.addEventListener("resize", () => {
  resizeCanvas();
  if (isSnowMode) {
    snowBalls = generateSnowBall(countSnowBalls, header.offsetWidth);
  }
});

function resizeCanvas() {
  myCanvas.width = header.offsetWidth;
  myCanvas.height = header.offsetHeight;
}

function generateSnowBall(count, validX) {
  let result = [];

  for (let i = 0; i < count; i++) {
    const snowBallConfig = {
      validX: validX * 1.1,
      x: Math.random() * validX,
      y: 0,
      dx: Math.random() * 2,
      dy: Math.random() * 2 + 1,
      dAngle: 0,
      radius: Math.random() * 5,
    };
    result.push(snowBallConfig);
  }

  return result;
}

function clearCanvas() {
  ctx.clearRect(0, 0, myCanvas.width, myCanvas.height);
}

function drawCanvasContent() {
  if (!isSnowMode || !snowBalls) return;

  ctx.clearRect(0, 0, myCanvas.width, myCanvas.height);

  snowBalls.forEach((el) => {
    el.y += el.dy;
    el.x -= el.dx;
    if (el.y > header.offsetHeight + el.radius + 10 && isSnowMode) el.y = 0;

    if (el.x < 0 - el.radius - 10 && isSnowMode)
      el.x = Math.random() * el.validX;
    ctx.fillStyle = "#ffffffff";
    ctx.beginPath();
    ctx.arc(el.x, el.y, el.radius, 0, Math.PI * 2);
    ctx.fill();
  });

  if (isSnowMode) {
    animationID = requestAnimationFrame(drawCanvasContent);
  }
}

function startSnowAnimation() {
  if (!animationID && isSnowMode) {
    snowBalls = generateSnowBall(countSnowBalls, header.offsetWidth);
    animationID = requestAnimationFrame(drawCanvasContent);
  }
}

function stopSnowAnimation() {
  if (animationID) {
    cancelAnimationFrame(animationID);
    animationID = null;
  }
}

window.addEventListener("beforeunload", () => {
  stopSnowAnimation();
});
