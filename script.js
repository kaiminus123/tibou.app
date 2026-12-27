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

  history.replaceState(null, "", `#${tab.getAttribute("aria-controls")}`);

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

// Lien direct vers un projet : #kelloggs, #digijava…
function openTabFromHash() {
  const index = cards.findIndex((card) => `#${card.id}` === location.hash);

  if (index === -1) {
    return;
  }

  selectTab(tabs[index]);
  cards[index].scrollIntoView();
}

function init() {
  window.addEventListener("hashchange", openTabFromHash);
  openTabFromHash();
}

init();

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

function fitCanvas(target, targetContext) {
  const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
  target.width = Math.floor(window.innerWidth * pixelRatio);
  target.height = Math.floor(window.innerHeight * pixelRatio);
  target.style.width = `${window.innerWidth}px`;
  target.style.height = `${window.innerHeight}px`;
  targetContext.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
}

function resetCanvas() {
  fitCanvas(canvas, context);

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

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!reducedMotion) {
  resetCanvas();
  draw();
  window.addEventListener("resize", () => {
    cancelAnimationFrame(animationFrame);
    resetCanvas();
    draw();
  });
}

// Fêtes : `data-fete` est posé par le script du <head>. Rien n'est chargé les autres jours.
function addFeteImage(name, src) {
  const layer = document.createElement("div");
  const image = document.createElement("img");

  layer.className = `fete-layer fete-${name}`;
  layer.setAttribute("aria-hidden", "true");
  image.src = src;
  image.alt = "";
  layer.append(image);
  document.body.append(layer);
}

function addNewYearGreeting() {
  const now = new Date();
  const year = now.getMonth() === 0 ? now.getFullYear() : now.getFullYear() + 1;
  const greeting = document.createElement("p");

  greeting.className = "fete-greeting";
  greeting.lang = "en";
  greeting.textContent = `Happy New Year ${year}`;
  document.querySelector(".hero-content").prepend(greeting);
}

function startFireworks() {
  const sky = document.createElement("canvas");
  const skyContext = sky.getContext("2d");
  const hues = readColors(["--pink", "--green", "--yellow", "--orange", "--blue", "--violet"]);
  const pick = (list) => list[Math.floor(Math.random() * list.length)];
  const gravity = 90;
  let rockets = [];
  let sparks = [];
  let nextLaunch = 0;
  let previous = performance.now();

  sky.className = "fete-sky";
  sky.setAttribute("aria-hidden", "true");
  document.body.prepend(sky);
  fitCanvas(sky, skyContext);
  window.addEventListener("resize", () => fitCanvas(sky, skyContext));

  function launch() {
    const targetY = window.innerHeight * (0.12 + Math.random() * 0.38);

    rockets.push({
      x: window.innerWidth * (0.08 + Math.random() * 0.84),
      y: window.innerHeight,
      targetY,
      speed: (window.innerHeight - targetY) / (0.9 + Math.random() * 0.4),
      color: pick(hues),
    });
  }

  function explode(rocket) {
    const count = 120 + Math.floor(Math.random() * 50);
    const power = 130 + Math.random() * 130;
    const second = pick(hues);

    for (let index = 0; index < count; index += 1) {
      const angle = (index / count) * Math.PI * 2;
      const speed = power * (index % 3 === 0 ? 0.3 + Math.random() * 0.3 : 0.8 + Math.random() * 0.3);

      sparks.push({
        x: rocket.x,
        y: rocket.y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        age: 0,
        life: 1.2 + Math.random(),
        color: index % 3 === 0 ? second : rocket.color,
      });
    }
  }

  // Une traînée longue et pâle, une courte et vive : la tête paraît plus lumineuse.
  function streak(x, y, vx, vy, color, alpha) {
    skyContext.strokeStyle = color;

    [[0.32, 0.35], [0.1, 1]].forEach(([length, strength]) => {
      skyContext.globalAlpha = alpha * strength;
      skyContext.beginPath();
      skyContext.moveTo(x - vx * length, y - vy * length);
      skyContext.lineTo(x, y);
      skyContext.stroke();
    });
  }

  function drawSky(now) {
    // Durée bornée : au retour d'un onglet en arrière-plan, l'animation ne saute pas.
    const delta = Math.min((now - previous) / 1000, 0.05);
    previous = now;
    nextLaunch -= delta;

    if (nextLaunch <= 0) {
      launch();
      nextLaunch = 0.25 + Math.random() * 0.6;
    }

    skyContext.clearRect(0, 0, window.innerWidth, window.innerHeight);
    skyContext.lineWidth = 2.6;
    skyContext.lineCap = "round";

    rockets = rockets.filter((rocket) => {
      rocket.y -= rocket.speed * delta;
      streak(rocket.x, rocket.y, 0, -rocket.speed, rocket.color, 0.8);

      if (rocket.y > rocket.targetY) {
        return true;
      }

      explode(rocket);
      return false;
    });

    const drag = Math.exp(-delta * 1.4);

    sparks = sparks.filter((spark) => {
      spark.age += delta;
      spark.vx *= drag;
      spark.vy = spark.vy * drag + gravity * delta;
      spark.x += spark.vx * delta;
      spark.y += spark.vy * delta;
      streak(spark.x, spark.y, spark.vx, spark.vy, spark.color, Math.max(0, 1 - (spark.age / spark.life) ** 2));

      return spark.age < spark.life;
    });

    requestAnimationFrame(drawSky);
  }

  requestAnimationFrame(drawSky);
}

const fete = document.documentElement.dataset.fete;

if (fete === "noel" && !reducedMotion) {
  addFeteImage("noel", "assets/fete_traineau.svg");
} else if (fete === "halloween") {
  addFeteImage("halloween", "assets/fete_citrouille.svg");
} else if (fete === "nouvel-an") {
  addNewYearGreeting();

  if (!reducedMotion) {
    startFireworks();
  }
}
