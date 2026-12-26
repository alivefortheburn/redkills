// Star background animation
const starCanvas = document.createElement('canvas');
starCanvas.id = 'star-background';
document.body.prepend(starCanvas);

const ctx = starCanvas.getContext('2d');
let stars = [];
let shootingStar = null;
let nextShootingStarTime = 0;

function resizeStars() {
  const pixelRatio = window.devicePixelRatio || 1;

  starCanvas.width = window.innerWidth * pixelRatio;
  starCanvas.height = window.innerHeight * pixelRatio;

  starCanvas.style.width = `${window.innerWidth}px`;
  starCanvas.style.height = `${window.innerHeight}px`;

  ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

  const starCount = Math.floor(
    (window.innerWidth * window.innerHeight) / 1500
  );

  stars = Array.from({ length: starCount }, () => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    radius: Math.random() * 1.2 + 0.2,
    brightness: Math.random() * 0.7 + 0.3,
    speed: Math.random() * 0.9 + 0.5,
    phase: Math.random() * Math.PI * 2
  }));
}

// Create one randomized shooting star
function createShootingStar() {
  const width = window.innerWidth;
  const height = window.innerHeight;

  // Random starting position near the top or sides
  const startFromTop = Math.random() < 0.65;

  const startX = startFromTop
    ? Math.random() * width
    : Math.random() < 0.5 ? -30 : width + 30;

  const startY = startFromTop
    ? -30
    : Math.random() * height * 0.65;

  // Random diagonal direction
  const angle = Math.random() * 0.55 + 0.35;

  const direction = startX > width ? -1 : 1;

  shootingStar = {
    x: startX,
    y: startY,
    vx: Math.cos(angle) * direction,
    vy: Math.sin(angle),
    speed: Math.random() * 2.5 + 2.5,
    length: Math.random() * 65 + 45,
    opacity: 0,
    age: 0,
    duration: 65
  };
}

// Schedule the next shooting star
function scheduleNextShootingStar() {
  nextShootingStarTime =
    performance.now() + (Math.random() * 5000 + 5000);
}

// Draw and animate shooting star
function animateShootingStar() {
  if (!shootingStar) return;

  const star = shootingStar;

  star.age++;

  // Smooth fade in and fade out
  const fadeIn = Math.min(star.age / 10, 1);
  const fadeOut = Math.min((star.duration - star.age) / 15, 1);

  star.opacity = Math.max(0, Math.min(fadeIn, fadeOut));

  // Move shooting star
  star.x += star.vx * star.speed;
  star.y += star.vy * star.speed;

  // Draw fading tail
  const tailX = star.x - star.vx * star.length;
  const tailY = star.y - star.vy * star.length;

  const gradient = ctx.createLinearGradient(
    tailX,
    tailY,
    star.x,
    star.y
  );

  gradient.addColorStop(0, 'rgba(255,255,255,0)');
  gradient.addColorStop(0.7, `rgba(255,255,255,${star.opacity * 0.25})`);
  gradient.addColorStop(1, `rgba(255,255,255,${star.opacity})`);

  ctx.beginPath();
  ctx.moveTo(tailX, tailY);
  ctx.lineTo(star.x, star.y);

  ctx.strokeStyle = gradient;
  ctx.lineWidth = 1.2;
  ctx.lineCap = 'round';
  ctx.stroke();

  // Small bright star at the front
  ctx.beginPath();
  ctx.arc(star.x, star.y, 1.4, 0, Math.PI * 2);
  ctx.fillStyle = `rgba(255,255,255,${star.opacity})`;
  ctx.fill();

  // Remove when finished or outside screen
  if (
    star.age >= star.duration ||
    star.x < -150 ||
    star.x > window.innerWidth + 150 ||
    star.y > window.innerHeight + 150
  ) {
    shootingStar = null;
    scheduleNextShootingStar();
  }
}

function animateStars() {
  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

  const time = performance.now() * 0.001;

  // Existing twinkling stars
  stars.forEach(star => {
    const twinkle =
      0.08 +
      0.92 * ((Math.sin(time * star.speed * 3 + star.phase) + 1) / 2);

    const opacity = Math.min(1, star.brightness * twinkle * 1.25);

    ctx.beginPath();
    ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);

    ctx.fillStyle = `rgba(255, 255, 255, ${opacity})`;
    ctx.fill();
  });

  // Start a new shooting star when scheduled
  if (!shootingStar && performance.now() >= nextShootingStarTime) {
    createShootingStar();
  }

  // Animate the current shooting star
  animateShootingStar();

  requestAnimationFrame(animateStars);
}

resizeStars();
scheduleNextShootingStar();
animateStars();

window.addEventListener('resize', resizeStars);


// Original website functionality
const enterScreen = document.getElementById('enter-screen');
const logoScreen = document.getElementById('logo-screen');
const siteHeader = document.getElementById('site-header');
const gallery = document.getElementById('gallery');
const bgMusic = document.getElementById('bg-music');
bgMusic.volume = 0.60;

function showEl(el) {
  el.classList.remove('hidden');
  el.classList.add('visible');
}

function hideEl(el) {
  el.classList.remove('visible');
  el.classList.add('hidden');
}

document.getElementById('enter-btn').addEventListener('click', () => {
  hideEl(enterScreen);
  bgMusic.play();

  logoScreen.style.opacity = 1;

  setTimeout(() => {
    logoScreen.style.opacity = 0;
  }, 2000);

  setTimeout(() => {
    showEl(siteHeader);
    showEl(gallery);
  }, 3500);
});

// Gallery item -> open its matching detail view
document.querySelectorAll('.gallery-item').forEach(item => {
  item.addEventListener('click', () => {
    const target = document.getElementById(item.dataset.detail);
    const photos = target.querySelector('.detail-photos');
    const dots = target.querySelectorAll('.dot');

    hideEl(gallery);
    photos.scrollLeft = 0;
    dots.forEach((d, i) => d.classList.toggle('active', i === 0));
    showEl(target);
  });
});

// Back button -> return to gallery
document.querySelectorAll('.back-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    hideEl(btn.closest('.detail-view'));
    showEl(gallery);
  });
});

// Update dots as user swipes
document.querySelectorAll('.detail-view').forEach(view => {
  const photos = view.querySelector('.detail-photos');
  const dots = view.querySelectorAll('.dot');

  photos.addEventListener('scroll', () => {
    const index = Math.round(photos.scrollLeft / photos.clientWidth);
    dots.forEach((d, i) => d.classList.toggle('active', i === index));
  });
});

// Stop audio when user leaves/tabs out, resume when they return
let wasPlaying = false;

document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    wasPlaying = !bgMusic.paused;
    bgMusic.pause();
  } else if (wasPlaying) {
    bgMusic.play();
  }
});
