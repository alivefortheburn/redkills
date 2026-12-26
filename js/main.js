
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

  const startFromTop = Math.random() < 0.65;

  const startX = startFromTop
    ? Math.random() * width
    : Math.random() < 0.5 ? -30 : width + 30;

  const startY = startFromTop
    ? -30
    : Math.random() * height * 0.65;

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

  const fadeIn = Math.min(star.age / 10, 1);
  const fadeOut = Math.min((star.duration - star.age) / 15, 1);

  star.opacity = Math.max(0, Math.min(fadeIn, fadeOut));

  star.x += star.vx * star.speed;
  star.y += star.vy * star.speed;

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

  ctx.beginPath();
  ctx.arc(star.x, star.y, 1.4, 0, Math.PI * 2);
  ctx.fillStyle = `rgba(255,255,255,${star.opacity})`;
  ctx.fill();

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

  if (!shootingStar && performance.now() >= nextShootingStarTime) {
    createShootingStar();
  }

  animateShootingStar();

  requestAnimationFrame(animateStars);
}

resizeStars();
scheduleNextShootingStar();
animateStars();

window.addEventListener('resize', resizeStars);


// Website functionality
const enterScreen = document.getElementById('enter-screen');
const logoScreen = document.getElementById('logo-screen');
const siteHeader = document.getElementById('site-header');

const gallery = document.getElementById('gallery');
const musicGallery = document.getElementById('music-gallery');

const clothesBack = document.getElementById('clothes-back');
const musicBack = document.getElementById('music-back');

const bgMusic = document.getElementById('bg-music');

const albumModal = document.getElementById('album-modal');
const albumModalClose = document.getElementById('album-modal-close');
const albumTitle = document.getElementById('album-title');
const albumArticle = document.getElementById('album-article');

bgMusic.volume = 0.50;

function showEl(el) {
  el.classList.remove('hidden');
  el.classList.add('visible');
}

function hideEl(el) {
  el.classList.remove('visible');
  el.classList.add('hidden');
}

// Tracks whether the user has made their first section selection
let hasMadeFirstSelection = false;
let introInProgress = false;

// Show the selected section
function showSection(section) {
  showEl(siteHeader);

  if (section === 'clothes') {
    window.scrollTo(0, 0);

    showEl(gallery);
    showEl(clothesBack);
  }

  if (section === 'music') {
    window.scrollTo(0, 0);

    showEl(musicGallery);
    showEl(musicBack);
  }
}

// Clothes or music selection
document.querySelectorAll('.enter-choice').forEach(choice => {
  choice.addEventListener('click', () => {
    if (introInProgress) return;

    const selectedSection = choice.dataset.section;

    hideEl(enterScreen);

    hideEl(gallery);
    hideEl(musicGallery);
    hideEl(clothesBack);
    hideEl(musicBack);

    // Start music only if it is not already playing
    if (bgMusic.paused) {
      bgMusic.play();
    }

    // Only show the logo intro on the first selection
    if (!hasMadeFirstSelection) {
      hasMadeFirstSelection = true;
      introInProgress = true;

      logoScreen.style.opacity = 1;

      setTimeout(() => {
        logoScreen.style.opacity = 0;
      }, 2000);

      setTimeout(() => {
        showSection(selectedSection);
        introInProgress = false;
      }, 3500);

    } else {
      // Later selections skip the logo animation
      showSection(selectedSection);
    }
  });
});


// Gallery item -> open its matching clothing detail view
document.querySelectorAll('.gallery-item').forEach(item => {
  item.addEventListener('click', () => {
    const target = document.getElementById(item.dataset.detail);
    const photos = target.querySelector('.detail-photos');
    const dots = target.querySelectorAll('.dot');

    hideEl(gallery);
    hideEl(clothesBack);

    photos.scrollLeft = 0;

    dots.forEach((dot, i) => {
      dot.classList.toggle('active', i === 0);
    });

    showEl(target);
  });
});


// Clothing detail back -> return to clothes gallery
document.querySelectorAll('.detail-view .back-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    hideEl(btn.closest('.detail-view'));

    showEl(gallery);
    showEl(clothesBack);
  });
});


// Clothes section back -> opening screen
clothesBack.addEventListener('click', () => {
  hideEl(gallery);
  hideEl(clothesBack);
  hideEl(siteHeader);

  window.scrollTo(0, 0);

  showEl(enterScreen);
});


// Music section back -> opening screen
musicBack.addEventListener('click', () => {
  hideEl(musicGallery);
  hideEl(musicBack);
  hideEl(siteHeader);

  window.scrollTo(0, 0);

  showEl(enterScreen);
});


// Update clothing dots as the user swipes
document.querySelectorAll('.detail-view').forEach(view => {
  const photos = view.querySelector('.detail-photos');
  const dots = view.querySelectorAll('.dot');

  photos.addEventListener('scroll', () => {
    const index = Math.round(photos.scrollLeft / photos.clientWidth);

    dots.forEach((dot, i) => {
      dot.classList.toggle('active', i === index);
    });
  });
});


// =====================================================
// ALBUM ARTICLES
// EDIT THE TITLES AND BODY TEXT BELOW
// Each album has its own title and body.
// =====================================================

const albumArticles = {
  saysosays: {
    title: 'saysosays',
    body: `Write your saysosays article here.

You can write multiple paragraphs.

Just leave a blank line between paragraphs.`
  },

  funhouse: {
    title: 'funhouse',
    body: `Write your funhouse article here.

You can write multiple paragraphs.

Just leave a blank line between paragraphs.`
  },

  culture: {
    title: 'culture',
    body: `Write your culture article here.

You can write multiple paragraphs.

Just leave a blank line between paragraphs.`
  },

  '1oneam': {
    title: '1oneam',
    body: `Write your 1oneam article here.

You can write multiple paragraphs.

Just leave a blank line between paragraphs.`
  },

  kuru: {
    title: 'kuru',
    body: `Write your kuru article here.

You can write multiple paragraphs.

Just leave a blank line between paragraphs.`
  },

  halo: {
    title: 'halo',
    body: `Write your halo article here.

You can write multiple paragraphs.

Just leave a blank line between paragraphs.`
  }
};


// Album cover -> open its unique article pop-up
document.querySelectorAll('.album-item').forEach(item => {
  item.addEventListener('click', () => {
    const article = albumArticles[item.dataset.title];

    if (article) {
      albumTitle.textContent = article.title;
      albumArticle.textContent = article.body;
    }

    showEl(albumModal);
  });
});


// Close album pop-up -> return to music grid
albumModalClose.addEventListener('click', () => {
  hideEl(albumModal);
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
