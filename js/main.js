// Star background animation
const starCanvas = document.createElement('canvas');
starCanvas.id = 'star-background';
document.body.prepend(starCanvas);

const ctx = starCanvas.getContext('2d');
let stars = [];

function resizeStars() {
  const pixelRatio = window.devicePixelRatio || 1;

  starCanvas.width = window.innerWidth * pixelRatio;
  starCanvas.height = window.innerHeight * pixelRatio;

  starCanvas.style.width = `${window.innerWidth}px`;
  starCanvas.style.height = `${window.innerHeight}px`;

  ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

  const starCount = Math.floor(
    (window.innerWidth * window.innerHeight) / 2500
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

function animateStars() {
  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

  const time = performance.now() * 0.001;

  stars.forEach(star => {
    // Faster, more noticeable, but still smooth twinkling
    const twinkle =
      0.08 +
      0.92 * ((Math.sin(time * star.speed * 3 + star.phase) + 1) / 2);

    ctx.beginPath();
    ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);

  const opacity = Math.min(1, star.brightness * twinkle * 1.25);
  ctx.fillStyle = `rgba(255, 255, 255, ${opacity})`;
    ctx.fill();
  });

  requestAnimationFrame(animateStars);
}

resizeStars();
animateStars();

window.addEventListener('resize', resizeStars);


// Original website functionality
const enterScreen = document.getElementById('enter-screen');
const logoScreen = document.getElementById('logo-screen');
const siteHeader = document.getElementById('site-header');
const gallery = document.getElementById('gallery');
const bgMusic = document.getElementById('bg-music');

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
