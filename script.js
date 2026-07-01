const bootScreen = document.getElementById("boot-screen");
const bootOutput = document.getElementById("boot-output");
const app = document.getElementById("app");

const terminalOutput = document.getElementById("terminal-output");
const terminalInput = document.getElementById("terminal-input");

/* ======================
MATRIX
====================== */
const canvas = document.getElementById("matrix");
const ctx = canvas.getContext("2d");

function setupMatrix() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

setupMatrix();

const chars = "01MISSIONIMPOSSIBRUT";
const fontSize = 16;
let columns = Math.floor(window.innerWidth / fontSize);
let drops = Array(columns).fill(1);

function drawMatrix() {
  ctx.fillStyle = "rgba(0,0,0,0.08)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "#00FF9C";
  ctx.font = fontSize + "px monospace";

  for (let i = 0; i < drops.length; i++) {
    const text = chars[Math.floor(Math.random() * chars.length)];
    ctx.fillText(text, i * fontSize, drops[i] * fontSize);

    if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
      drops[i] = 0;
    }

    drops[i]++;
  }
}

setInterval(drawMatrix, 35);

window.addEventListener("resize", () => {
  setupMatrix();
  columns = Math.floor(window.innerWidth / fontSize);
  drops = Array(columns).fill(1);
});

/* ======================
BOOT
====================== */
const bootLines = [
  "[BOOT] MISSION IMPOSSIBRUT INITIALIZING...",
  "[OK] Loading Core System...",
  "[OK] Establishing Secure Channel...",
  "[OK] Connecting Confidential Network...",
  "[SYSTEM READY]"
];

let bootIndex = 0;

function runBoot() {
  if (bootIndex < bootLines.length) {
    const line = document.createElement("div");
    line.textContent = bootLines[bootIndex];
    bootOutput.appendChild(line);

    bootIndex++;
    setTimeout(runBoot, 450);
  } else {
    setTimeout(() => {
      bootScreen.style.display = "none";
      app.classList.remove("hidden");
      animateCounters();
    }, 800);
  }
}

runBoot();

/* ======================
COUNTERS
====================== */
function animateValue(id, start, end, duration, suffix = "") {
  let current = start;
  const range = end - start;
  const stepTime = Math.floor(duration / range);
  const obj = document.getElementById(id);

  const timer = setInterval(() => {
    current++;
    obj.textContent = current + suffix;

    if (current >= end) {
      clearInterval(timer);
    }
  }, stepTime);
}

function animateCounters() {
  animateValue("count1", 0, 10, 1000, "+");
  animateValue("count2", 0, 99, 1400, "%");
}

/* ======================
TERMINAL LOGS
====================== */
const logs = [
  "[OK] Secure Channel Active",
  "[OK] Deployment Service Ready",
  "[OK] Technical Support Ready",
  "[OK] Confidential Protocol Enabled",
  "[ONLINE] Mission Control Active"
];

let logIndex = 0;

function updateTerminal() {
  if (terminalOutput.children.length > 7) {
    terminalOutput.innerHTML = "";
  }

  const line = document.createElement("div");
  line.textContent = logs[logIndex];
  terminalOutput.appendChild(line);

  logIndex++;
  if (logIndex >= logs.length) {
    logIndex = 0;
  }
}

setInterval(updateTerminal, 1800);

/* ======================
TERMINAL COMMANDS
====================== */
terminalInput.addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    const cmd = terminalInput.value.toLowerCase().trim();
    const line = document.createElement("div");

    if (cmd === "help") {
      line.textContent = "[CMD] help services contact whoami clear";
    } else if (cmd === "whoami") {
      line.textContent = "MISSION IMPOSSIBRUT // CLASSIFIED UNIT";
    } else if (cmd === "services") {
      line.textContent = "Document | Technical | Deployment";
    } else if (cmd === "contact") {
      line.textContent = "Open Secure Channel via WhatsApp";
    } else if (cmd === "clear") {
      terminalOutput.innerHTML = "";
      terminalInput.value = "";
      return;
    } else {
      line.textContent = "[ERROR] Unknown command";
    }

    terminalOutput.appendChild(line);
    terminalInput.value = "";
  }
});

/* ======================
TITLE GLITCH
====================== */
setInterval(() => {
  const title = document.getElementById("title");

  title.style.opacity = "0.75";

  setTimeout(() => {
    title.style.opacity = "1";
  }, 120);
}, 10000);