const startBtn = document.getElementById("startBtn");
const screen1 = document.getElementById("screen1");
const screen2 = document.getElementById("screen2");

const envImg = document.getElementById("envImg");
const message = document.getElementById("message");

let opened = false;

// CLICK BUTTON: go to envelope screen
startBtn.addEventListener("click", () => {
  screen1.classList.add("hidden");
  screen2.classList.remove("hidden");
});

// CLICK ENVELOPE: open it + show message
envImg.addEventListener("click", () => {
  if (!opened) {
    envImg.src = "images/env_open.jpg";  // make sure this filename exists
    message.classList.remove("hidden");
    opened = true;
  }
});
