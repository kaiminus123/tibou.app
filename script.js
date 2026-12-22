const tablist = document.querySelector(".app-menu");
const tabs = Array.from(document.querySelectorAll(".app-tab"));
const cards = tabs.map((tab) => document.getElementById(tab.getAttribute("aria-controls")));
const steps = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };

function selectTab(tab, moveFocus) {
  tabs.forEach((item, index) => {
    const isActive = item === tab;

    item.classList.toggle("is-active", isActive);
    item.setAttribute("aria-selected", String(isActive));
    item.tabIndex = isActive ? 0 : -1;
    cards[index].hidden = !isActive;
  });

  if (moveFocus) {
    tab.focus();
  }
}

tabs.forEach((tab) => {
  tab.addEventListener("click", () => selectTab(tab));
});

tablist.addEventListener("keydown", (event) => {
  const current = tabs.indexOf(document.activeElement);

  if (current === -1) {
    return;
  }

  let next;

  if (event.key in steps) {
    next = (current + steps[event.key] + tabs.length) % tabs.length;
  } else if (event.key === "Home") {
    next = 0;
  } else if (event.key === "End") {
    next = tabs.length - 1;
  } else {
    return;
  }

  event.preventDefault();
  selectTab(tabs[next], true);
});

const mailLink = document.querySelector("#mail-link");

function revealMail() {
  if (!mailLink.dataset.user) {
    return;
  }

  mailLink.href = `mailto:${mailLink.dataset.user}@${mailLink.dataset.domain}`;
  mailLink.removeAttribute("data-user");
  mailLink.removeAttribute("data-domain");
}

["pointerenter", "focus", "touchstart", "click"].forEach((type) => {
  mailLink.addEventListener(type, revealMail);
});

const canvas = document.querySelector("#code-canvas");
const context = canvas.getContext("2d");
const tokens = ["const", "app", "=>", "{}", "UI", "build", "ship", "web", "async", "route", "#f92672", "#a6e22e"];
const rootStyle = getComputedStyle(document.documentElement);
const readColors = (names) => names.map((name) => rootStyle.getPropertyValue(name).trim());
const colors = readColors(["--accent", "--accent-alt", "--glow-1", "--glow-2"]);

// Ce qui se mêle aux bouts de code selon la saison. `fall` négatif : la particule monte.
const seasonal = {
  printemps: { shape: drawPetal, colors: ["--glow-1", "--text"], fall: 0.8, sway: 0.5, size: 7 },
  ete: { shape: drawFirefly, colors: ["--accent", "--glow-1"], fall: -0.35, sway: 0.4, size: 3 },
  automne: { shape: drawLeaf, colors: ["--accent", "--accent-alt", "--glow-1"], fall: 1, sway: 0.7, size: 9 },
  hiver: { shape: drawDot, colors: ["--text", "--accent"], fall: 0.9, sway: 0.3, size: 3 },
}[document.documentElement.dataset.season];
const particleColors = readColors(seasonal.colors);
let streams = [];
let particles = [];
let animationFrame;

function resetCanvas() {
  const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.floor(window.innerWidth * pixelRatio);
  canvas.height = Math.floor(window.innerHeight * pixelRatio);
  canvas.style.width = `${window.innerWidth}px`;
  canvas.style.height = `${window.innerHeight}px`;
  context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

  const count = Math.max(26, Math.floor(window.innerWidth / 38));
  streams = Array.from({ length: count }, (_, index) => ({
    x: (index / count) * window.innerWidth + Math.random() * 28,
    y: Math.random() * window.innerHeight,
    speed: 0.35 + Math.random() * 0.75,
    color: colors[index % colors.length],
    token: tokens[index % tokens.length],
  }));

  particles = Array.from({ length: count }, (_, index) => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    speed: seasonal.fall * (0.4 + Math.random() * 0.6),
    size: seasonal.size * (0.7 + Math.random() * 0.6),
    phase: Math.random() * Math.PI * 2,
    color: particleColors[index % particleColors.length],
  }));
}

function drawPetal(size) {
  context.beginPath();
  context.ellipse(0, 0, size, size * 0.55, 0, 0, Math.PI * 2);
  context.fill();
}

function drawLeaf(size) {
  context.beginPath();
  context.moveTo(-size, 0);
  context.quadraticCurveTo(0, -size * 0.9, size, 0);
  context.quadraticCurveTo(0, size * 0.9, -size, 0);
  context.fill();
}

function drawDot(size) {
  context.beginPath();
  context.arc(0, 0, size, 0, Math.PI * 2);
  context.fill();
}

function drawFirefly(size) {
  const alpha = context.globalAlpha;

  drawDot(size);
  context.globalAlpha = alpha * 0.25;
  drawDot(size * 3);
}

function drawParticles() {
  particles.forEach((particle) => {
    particle.phase += 0.012;
    particle.y += particle.speed;
    particle.x += Math.sin(particle.phase) * seasonal.sway;

    if (particle.y > window.innerHeight + 20 || particle.y < -20) {
      particle.y = particle.speed > 0 ? -20 : window.innerHeight + 20;
      particle.x = Math.random() * window.innerWidth;
    }

    context.save();
    context.translate(particle.x, particle.y);
    context.rotate(particle.phase);
    context.fillStyle = particle.color;
    context.globalAlpha = 0.75;
    seasonal.shape(particle.size);
    context.restore();
  });
}

function draw() {
  context.clearRect(0, 0, window.innerWidth, window.innerHeight);
  context.font = "700 13px JetBrains Mono, SFMono-Regular, Consolas, monospace";

  streams.forEach((stream, index) => {
    context.fillStyle = stream.color;
    context.globalAlpha = 0.22 + (index % 4) * 0.05;
    context.fillText(stream.token, stream.x, stream.y);
    stream.y += stream.speed;

    if (stream.y > window.innerHeight + 40) {
      stream.y = -20;
      stream.x = Math.random() * window.innerWidth;
      stream.token = tokens[Math.floor(Math.random() * tokens.length)];
    }
  });

  drawParticles();
  context.globalAlpha = 1;
  animationFrame = requestAnimationFrame(draw);
}

if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  resetCanvas();
  draw();
  window.addEventListener("resize", () => {
    cancelAnimationFrame(animationFrame);
    resetCanvas();
    draw();
  });
}
