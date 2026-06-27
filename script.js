const tabs = Array.from(document.querySelectorAll(".app-tab"));
const cards = Array.from(document.querySelectorAll("[data-app-card]"));

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const target = tab.dataset.target;

    tabs.forEach((item) => item.classList.toggle("is-active", item === tab));
    cards.forEach((card) => card.classList.toggle("is-visible", card.id === target));
  });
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
