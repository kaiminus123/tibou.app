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
const colors = ["#f92672", "#a6e22e", "#66d9ef", "#e6db74", "#fd971f", "#ae81ff"];
let streams = [];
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
