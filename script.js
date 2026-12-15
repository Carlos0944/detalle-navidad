const openBtn = document.getElementById('open-btn');
const introCard = document.getElementById('intro-card');
const messageCard = document.getElementById('message-card');
const bgMusic = document.getElementById('bg-music');

let isOpened = false;
let animTime = 0;

openBtn.addEventListener('click', () => {
  introCard.classList.add('hidden');
  messageCard.classList.remove('hidden');
  messageCard.classList.add('card-animate');
  isOpened = true;

  if (bgMusic) {
    bgMusic.volume = 0.5;
    bgMusic.play().catch(() => {});
  }
});

const canvas = document.getElementById('snow');
const ctx = canvas.getContext('2d');

let width = (canvas.width = window.innerWidth);
let height = (canvas.height = window.innerHeight);

window.addEventListener('resize', () => {
  width = canvas.width = window.innerWidth;
  height = canvas.height = window.innerHeight;
});

// Destellos suaves para la pantalla inicial (antes de abrir)
const introSparkles = Array.from({ length: 45 }, () => ({
  x: Math.random() * width,
  y: Math.random() * height,
  r: Math.random() * 2.5 + 1,
  phase: Math.random() * Math.PI * 2,
  speedY: Math.random() * 0.4 + 0.15
}));

// Bolas y copos de nieve para cuando se abre el mensaje
const snowBalls = Array.from({ length: 65 }, () => ({
  x: Math.random() * width,
  y: Math.random() * height,
  r: Math.random() * 5 + 2.5,
  speedY: Math.random() * 1.4 + 0.7,
  driftX: (Math.random() - 0.5) * 0.7
}));

// FONDO 1: Antes de abrir ("Tienes un detalle navideño")
function drawIntroBackground() {
  const bg = ctx.createLinearGradient(0, 0, width, height);
  bg.addColorStop(0, '#590d22');
  bg.addColorStop(0.5, '#800f2f');
  bg.addColorStop(1, '#2b0918');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  // Luz dorada suave en el centro
  const centerGlow = ctx.createRadialGradient(
    width * 0.5,
    height * 0.5,
    10,
    width * 0.5,
    height * 0.5,
    Math.max(width, height) * 0.5
  );
  centerGlow.addColorStop(0, 'rgba(255, 209, 102, 0.22)');
  centerGlow.addColorStop(1, 'rgba(255, 209, 102, 0)');
  ctx.fillStyle = centerGlow;
  ctx.fillRect(0, 0, width, height);

  // Destellos dorados flotando suavemente
  for (const s of introSparkles) {
    s.phase += 0.04;
    s.y -= s.speedY;
    if (s.y < -10) {
      s.y = height + 10;
      s.x = Math.random() * width;
    }

    const alpha = 0.3 + 0.6 * Math.abs(Math.sin(s.phase));
    ctx.fillStyle = `rgba(255, 224, 130, ${alpha})`;
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.fill();
  }
}

// FONDO 2: Al abrir el mensaje (Paisaje invernal con personajes animados)
function drawOpenedScene() {
  const sky = ctx.createLinearGradient(0, 0, 0, height);
  sky.addColorStop(0, '#1d3557');
  sky.addColorStop(0.55, '#457b9d');
  sky.addColorStop(1, '#fde68a');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, width, height);

  // Resplandor detrás de la tarjeta
  const glow = ctx.createRadialGradient(
    width * 0.5,
    height * 0.45,
    20,
    width * 0.5,
    height * 0.45,
    Math.max(width, height) * 0.55
  );
  glow.addColorStop(0, 'rgba(255, 224, 130, 0.35)');
  glow.addColorStop(1, 'rgba(255, 224, 130, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, width, height);

  // Colina y suelo nevado
  const groundY = height * 0.78;
  ctx.fillStyle = '#fffdf5';
  ctx.beginPath();
  ctx.moveTo(0, groundY + 15);
  ctx.quadraticCurveTo(width * 0.5, groundY - 35, width, groundY + 10);
  ctx.lineTo(width, height);
  ctx.lineTo(0, height);
  ctx.closePath();
  ctx.fill();

  const scale = Math.max(0.65, Math.min(1.15, width / 1100));

  const treeX = width * 0.16;
  const snowmanX = width * 0.28 + Math.sin(animTime * 1.5) * 18;
  const snowmanJump = Math.abs(Math.sin(animTime * 4)) * 10;

  const santaTravel = Math.sin(animTime * 0.9) * (width * 0.14);
  const santaX = width * 0.80 - santaTravel;
  const santaBounce = Math.abs(Math.sin(animTime * 5)) * 6;
  const santaTilt = Math.sin(animTime * 5) * 0.06;

  drawChristmasTree(treeX, groundY - 5, scale);
  drawSnowman(snowmanX, groundY + 5 - snowmanJump, scale);
  drawSanta(santaX, groundY + 5 - santaBounce, scale, santaTilt);
  drawFallingSnowBalls();
}

function drawChristmasTree(x, baseY, scale) {
  ctx.save();
  ctx.translate(x, baseY);
  ctx.scale(scale, scale);

  ctx.fillStyle = '#6f4518';
  ctx.fillRect(-14, -25, 28, 28);

  const tiers = [
    { yTop: -165, yBot: -95, halfW: 52 },
    { yTop: -125, yBot: -55, halfW: 68 },
    { yTop: -85, yBot: -18, halfW: 85 }
  ];

  ctx.fillStyle = '#15803d';
  for (const t of tiers) {
    ctx.beginPath();
    ctx.moveTo(0, t.yTop);
    ctx.lineTo(t.halfW, t.yBot);
    ctx.lineTo(-t.halfW, t.yBot);
    ctx.closePath();
    ctx.fill();
  }

  const ornaments = [
    { ox: -18, oy: -110, color: '#e63946' },
    { ox: 20, oy: -98, color: '#ffd166' },
    { ox: -32, oy: -68, color: '#ffbe0b' },
    { ox: 12, oy: -72, color: '#e63946' },
    { ox: 36, oy: -62, color: '#3a86ff' },
    { ox: -45, oy: -32, color: '#e63946' },
    { ox: -5, oy: -36, color: '#ffd166' },
    { ox: 42, oy: -30, color: '#ffbe0b' }
  ];

  ornaments.forEach((o, index) => {
    const glow = 0.55 + 0.45 * Math.sin(animTime * 6 + index);
    ctx.save();
    ctx.globalAlpha = glow;
    ctx.fillStyle = o.color;
    ctx.beginPath();
    ctx.arc(o.ox, o.oy, 6.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  });

  const starPulse = 9 + Math.sin(animTime * 6) * 2.5;
  ctx.fillStyle = '#ffd166';
  ctx.beginPath();
  ctx.arc(0, -172, starPulse, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

function drawSnowman(x, baseY, scale) {
  ctx.save();
  ctx.translate(x, baseY);
  ctx.scale(scale, scale);
  ctx.rotate(Math.sin(animTime * 3) * 0.06);

  ctx.fillStyle = '#ffffff';
  ctx.strokeStyle = '#cbd5e1';
  ctx.lineWidth = 2;

  ctx.beginPath();
  ctx.arc(0, -34, 34, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(0, -82, 25, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.strokeStyle = '#6f4518';
  ctx.lineWidth = 3;
  const armWave = Math.sin(animTime * 7) * 10;

  ctx.beginPath();
  ctx.moveTo(-22, -84);
  ctx.lineTo(-46, -98 + armWave);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(22, -84);
  ctx.lineTo(46, -98 - armWave);
  ctx.stroke();

  ctx.fillStyle = '#ffffff';
  ctx.strokeStyle = '#cbd5e1';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(0, -120, 19, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#e63946';
  ctx.fillRect(-18, -103, 36, 8);
  ctx.fillRect(6, -100, 8, 22);

  ctx.fillStyle = '#1e293b';
  ctx.beginPath();
  ctx.arc(-6, -124, 2.5, 0, Math.PI * 2);
  ctx.arc(6, -124, 2.5, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#f77f00';
  ctx.beginPath();
  ctx.moveTo(0, -119);
  ctx.lineTo(15, -116);
  ctx.lineTo(0, -113);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#1e293b';
  ctx.fillRect(-22, -138, 44, 5);
  ctx.fillRect(-14, -160, 28, 22);

  ctx.restore();
}

function drawSanta(x, baseY, scale, tilt = 0) {
  ctx.save();
  ctx.translate(x, baseY);
  ctx.scale(scale, scale);
  ctx.rotate(tilt);

  ctx.fillStyle = '#d62828';
  ctx.beginPath();
  ctx.arc(0, -45, 36, Math.PI, 0);
  ctx.lineTo(42, 0);
  ctx.lineTo(-42, 0);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#1e293b';
  ctx.fillRect(-38, -28, 76, 9);
  ctx.strokeStyle = '#ffd166';
  ctx.lineWidth = 2.5;
  ctx.strokeRect(-8, -30, 16, 13);

  ctx.fillStyle = '#ffcdb2';
  ctx.beginPath();
  ctx.arc(0, -76, 20, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(0, -65, 21, 0, Math.PI);
  ctx.fill();

  ctx.fillStyle = '#1e293b';
  ctx.beginPath();
  ctx.arc(-6, -80, 2.5, 0, Math.PI * 2);
  ctx.arc(6, -80, 2.5, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#d62828';
  ctx.beginPath();
  ctx.moveTo(-20, -90);
  ctx.quadraticCurveTo(0, -128, 28, -102);
  ctx.lineTo(18, -88);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#ffffff';
  ctx.fillRect(-22, -93, 44, 8);
  ctx.beginPath();
  ctx.arc(30, -101, 7, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

function drawFallingSnowBalls() {
  for (const b of snowBalls) {
    ctx.fillStyle = 'rgba(255, 255, 255, 0.92)';
    ctx.strokeStyle = 'rgba(148, 197, 233, 0.65)';
    ctx.lineWidth = 1;

    ctx.beginPath();
    ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    b.y += b.speedY;
    b.x += b.driftX;

    if (b.y - b.r > height) {
      b.y = -10;
      b.x = Math.random() * width;
    }
    if (b.x > width + 10) b.x = -10;
    if (b.x < -10) b.x = width + 10;
  }
}

function animate() {
  ctx.clearRect(0, 0, width, height);

  if (!isOpened) {
    drawIntroBackground();
  } else {
    animTime += 0.03;
    drawOpenedScene();
  }

  requestAnimationFrame(animate);
}

animate();