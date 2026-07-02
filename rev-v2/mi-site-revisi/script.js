const SITE_VERSION = "2.1.1";
const TESTIMONIAL_API = "/mi-api/testimonials";

const bootScreen = document.getElementById("boot-screen");
const bootOutput = document.getElementById("boot-output");
const app = document.getElementById("app");
const terminalOutput = document.getElementById("terminal-output");
const terminalInput = document.getElementById("terminal-input");
const title = document.getElementById("title");
const testimonialTrack = document.getElementById("testimonial-track");

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ======================
MATRIX
====================== */
const canvas = document.getElementById("matrix");
const ctx = canvas ? canvas.getContext("2d") : null;

const chars = "01MISSIONIMPOSSIBRUT";
const fontSize = 16;
const frameInterval = 35;
let columns = Math.floor(window.innerWidth / fontSize);
let drops = Array(columns).fill(1);
let matrixAnimation;
let lastMatrixFrame = 0;

function setupMatrix() {
  if (!canvas) return;

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  columns = Math.floor(window.innerWidth / fontSize);
  drops = Array(columns).fill(1);
}

function drawMatrix(timestamp = 0) {
  if (!ctx || !canvas || prefersReducedMotion) return;

  if (timestamp - lastMatrixFrame < frameInterval) {
    matrixAnimation = requestAnimationFrame(drawMatrix);
    return;
  }

  lastMatrixFrame = timestamp;
  ctx.fillStyle = "rgba(0,0,0,0.08)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "#00FF9C";
  ctx.font = `${fontSize}px monospace`;

  drops.forEach((drop, i) => {
    const text = chars[Math.floor(Math.random() * chars.length)];
    ctx.fillText(text, i * fontSize, drop * fontSize);

    if (drop * fontSize > canvas.height && Math.random() > 0.975) {
      drops[i] = 0;
    }

    drops[i]++;
  });

  matrixAnimation = requestAnimationFrame(drawMatrix);
}

setupMatrix();
if (!prefersReducedMotion) {
  matrixAnimation = requestAnimationFrame(drawMatrix);
}

window.addEventListener("resize", setupMatrix);

/* ======================
BOOT
====================== */
const bootLines = [
  "[BOOT] MISSION IMPOSSIBRUT INITIALIZING...",
  "[OK] Loading Core System...",
  "[OK] Establishing Secure Channel...",
  "[OK] Connecting Confidential Network...",
  `[OK] Interface Version ${SITE_VERSION}`,
  "[SYSTEM READY]"
];

let bootIndex = 0;

function finishBoot() {
  if (matrixAnimation) cancelAnimationFrame(matrixAnimation);
  if (bootScreen) bootScreen.style.display = "none";
  if (app) app.classList.remove("hidden");
  animateCounters();
  updateTerminal();
  loadTestimonials();
}

function runBoot() {
  if (!bootOutput || prefersReducedMotion) {
    finishBoot();
    return;
  }

  if (bootIndex < bootLines.length) {
    const line = document.createElement("div");
    line.textContent = bootLines[bootIndex];
    bootOutput.appendChild(line);
    bootIndex++;
    setTimeout(runBoot, 380);
  } else {
    setTimeout(finishBoot, 600);
  }
}

runBoot();

/* ======================
COUNTERS
====================== */
function animateValue(id, start, end, duration, suffix = "") {
  const obj = document.getElementById(id);
  if (!obj) return;

  if (prefersReducedMotion || end <= start) {
    obj.textContent = `${end}${suffix}`;
    return;
  }

  let current = start;
  const range = end - start;
  const stepTime = Math.max(Math.floor(duration / range), 16);

  const timer = setInterval(() => {
    current++;
    obj.textContent = `${current}${suffix}`;

    if (current >= end) clearInterval(timer);
  }, stepTime);
}

function animateCounters() {
  animateValue("count1", 0, 10, 1000, "+");
}

/* ======================
TERMINAL LOGS
====================== */
const logs = [
  "[OK] Secure Channel Active",
  "[OK] Document Mission Ready",
  "[OK] Technical Support Ready",
  "[OK] Deployment Service Ready",
  "[OK] Testimonial Loader Standby",
  "[OK] Confidential Protocol Enabled",
  "[ONLINE] Mission Control Active"
];

let logIndex = 0;
let terminalTimer;

function appendTerminalLine(text) {
  if (!terminalOutput) return;

  if (terminalOutput.children.length > 8) {
    terminalOutput.innerHTML = "";
  }

  const line = document.createElement("div");
  line.textContent = text;
  terminalOutput.appendChild(line);
  terminalOutput.scrollTop = terminalOutput.scrollHeight;
}

function updateTerminal() {
  appendTerminalLine(logs[logIndex]);
  logIndex = (logIndex + 1) % logs.length;
}

if (!prefersReducedMotion) {
  terminalTimer = setInterval(updateTerminal, 1800);
}

/* ======================
TERMINAL COMMANDS
====================== */
const commands = {
  help: "[CMD] help services process contact version testimonials whoami clear",
  whoami: "MISSION IMPOSSIBRUT // CLASSIFIED TECHNICAL UNIT",
  services: "Document | Technical | Deployment | Digital Solution",
  process: "Send Brief -> Scope Check -> Deal -> Execution -> Delivery",
  contact: "Lead Control: 0877-5716-0132 | Staff 01: Sahrul | Staff 02: Agoy",
  version: `MI Interface v${SITE_VERSION}`,
  testimonials: "Static fallback active. Auto-upload endpoint standby: /mi-api/testimonials"
};

if (terminalInput) {
  terminalInput.addEventListener("keydown", (e) => {
    if (e.key !== "Enter") return;

    const cmd = terminalInput.value.toLowerCase().trim();

    if (cmd === "clear") {
      if (terminalOutput) terminalOutput.innerHTML = "";
      terminalInput.value = "";
      return;
    }

    appendTerminalLine(`> ${cmd || "empty"}`);
    appendTerminalLine(commands[cmd] || "[ERROR] Unknown command. Type: help");
    terminalInput.value = "";
  });
}

/* ======================
TESTIMONIAL LOADER
- Keeps current static images as fallback.
- Later, secret uploader can expose /mi-api/testimonials.
- Expected response: { "items": [{"url":"/uploads/testimonials/file.webp", "alt":"Client testimonial"}] }
====================== */
function normalizeTestimonials(payload) {
  if (!payload) return [];

  const items = Array.isArray(payload) ? payload : payload.items;
  if (!Array.isArray(items)) return [];

  return items
    .map((item, index) => {
      if (typeof item === "string") {
        return { url: item, alt: `Client testimonial ${index + 1}` };
      }

      if (item && typeof item.url === "string") {
        return {
          url: item.url,
          alt: item.alt || `Client testimonial ${index + 1}`
        };
      }

      return null;
    })
    .filter(Boolean)
    .filter((item) => /\.(png|jpe?g|webp)(\?.*)?$/i.test(item.url));
}

function renderTestimonials(items) {
  if (!testimonialTrack || items.length === 0) return;

  testimonialTrack.innerHTML = "";
  testimonialTrack.dataset.source = "api";

  const duplicatedItems = [...items, ...items];

  duplicatedItems.forEach((item, index) => {
    const img = document.createElement("img");
    img.src = item.url;
    img.alt = item.alt;
    img.loading = "lazy";
    img.decoding = "async";

    if (index >= items.length) {
      img.setAttribute("aria-hidden", "true");
    }

    testimonialTrack.appendChild(img);
  });
}

async function loadTestimonials() {
  if (!testimonialTrack) return;

  try {
    const response = await fetch(`${TESTIMONIAL_API}?v=${Date.now()}`, {
      method: "GET",
      cache: "no-store",
      headers: {
        "Accept": "application/json"
      }
    });

    if (!response.ok) return;

    const payload = await response.json();
    const testimonials = normalizeTestimonials(payload);

    if (testimonials.length > 0) {
      renderTestimonials(testimonials);
      appendTerminalLine(`[OK] Loaded ${testimonials.length} testimonial assets`);
    }
  } catch (error) {
    appendTerminalLine("[INFO] Static testimonial fallback active");
  }
}

/* ======================
TITLE GLITCH
====================== */
if (title && !prefersReducedMotion) {
  setInterval(() => {
    title.classList.add("glitching");
    setTimeout(() => title.classList.remove("glitching"), 140);
  }, 10000);
}
