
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

// SChedule the next shooting star
function sCheduleNextShootingStar() {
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
    sCheduleNextShootingStar();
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
sCheduleNextShootingStar();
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
    title: 'Sayso Says by Che',
    body: `The Atlanta rapper delivers escapist party anthems whose dense, maximalist sound masks a slightly hollow perspective.

Nonstop mind-numbing livestreams, engagement farming YouTube series, and infinite scrolling: These are the innovations of an internet-brain-rotted generation that craves constant stimuli. Che, newly 18, understands this. Since his first album, closed captions, the rapper has capitalized on this knowledge by eliminating all empty space in his music, crafting dense, wall-of-sound orChestration that leaves no room to breathe. On his riot-inducing new album, Sayso Says, he delivers escapist party anthems whose maximalist sound masks a slightly hollow perspective.

With the help of usual partner in crime natexco and a few other degenerates, Che architects glitchy, fast-paced textures designed to spike dopamine and fend off melatonin with reckless disregard for the impending crash. It feels like being invited to your friend’s house when their parents are away for a weekend. Che abuses the freedom and loads up FL Studio with every erratic plugin, dizzying instrument, and obscure reference he can get his hands on. Listen to the scattered array of synths on “NUNCA HACER COCAINA,” which, in a different environment, could make up the quirkiest text tone ever. Or “GET NAKED,” where a Japanese vocaloid sample hangs in the background and goads Che on as he teases plebeians for eating catfish. Over 17 tracks, it all adds up to a lot to process, but processing isn’t the goal. Che’s here to provoke nerve after nerve and provide an #experience.

Che’s woozy vocal maneuvers are something of a guide through the noise as he unfurls stuttered flows and TED Talk-style chants amidst the whirlwind of chaotic production. He’s essentially Costa from Project X, urging you to avoid anything that might ruin the high. On “Hex On My Chest, It’s Going Down,” he repeats motivational refrains (“It’s okay to be down, just get through it”) as a ticking time bomb of hi-hats and ragey synths lurk in the shadows. On other tracks, he disassembles pop filters and summons a childlike glee when flexing the capabilities of his armory and unleashing random digs at Lil Xan; it’s like watching a kid open presents on Christmas morning. The only time Che slows down and contemplates is on the nightmarish ballad “Children Shouldn’t Play With Dead Things,” where, in a deafening glare of synth pads, he cries out until the signal gets lost. On closer “My Favorite Color Is Red,” his final magic trick is flooding his voice under a sea of fuzzy bass until a spooky echo of screams slowly dissipates.

If Che brought the same keen attention to detail to his songwriting that’s evident in his world-building, Sayso Says would feel fully realized. Most of the time, though, Che’s filling up the lyric sheet with generic “Hollywood girls” and bland boasts about being “cooler than” some imaginary foe. Take a rapper like Ken Carson, for example, who has transformed his sound in the last year by sketching out his hedonistic Atlanta lair with newly playful imagery. Without a Google search, you’d never imagine Che is from the same city. It’s clear on Sayso Says that Che knows immersive atmospheres will always draw listeners in. But in order to keep them there, he’ll need to flesh out the finer points.`
  },

  funhouse: {
    title: 'FunHouse by prettifun',
    body: `The rapper and producer’s maximalist songs mimic the hyperactive atmosphere of Nintendo side-scrollers. On his second album of the year, he pens baby-voiced rage-rap dense with uplifting sentiments.

“The way that I rationalize FL Studio, you’ve got to think of it like a video game,” Prettifun recently told an interviewer. “Any time I make music on any DAW, I’m thinking of video games.” There’s a clear timbral connection between the hyperactive atmosphere of Nintendo side-scrollers and the 19-year-old rapper and producer’s music, which makes liberal use of stock sound-effect synths that resemble deployed power-ups. But the analogy goes deeper. He explores concepts with a hardcore completionist’s mindset, attempting to pack a project file with as many melodic phrases, quotable affirmations, and neuron-activating textures as possible before it all implodes. Since establishing himself in the Soundcloud rap underground with beat placements on two of che’s breakthrough singles (“Miley Cyrus” and “Pizza Time”) this spring, he’s capitalized on the moment with a pair of albums so densely packed with joy they have their own gravitational pull.

He released the first of these, Pretti, in the summer—a largely self-produced affair that adheres to the aural template established by Pi’erre Bourne, Prettifun’s clearest influence. He transitions seamlessly between beats, pitch-shifting chiptune arpeggios like he’s an hour deep into an acid techno set. Bouncing on taut 808 thumps, these segues flex his creativity, but create noticeable dips in the frenzied energy, slowing the pulse a bit too much. But on his follow-up, FunHouse, Prettifun manages to maintain a consistent level of mania by having friends like Iankon and Ginseng take the reins as producers, letting each track stand alone as a discrete statement. The experiment pays off: On FunHouse, he comes into his own as a vocalist and personality, penning baby-voiced rage-rap that’s so uplifting, it’s transgressive, especially when compared to the Opium acolytes in adjacent lanes. Where others flex to fill space in a verse, Prettifun acts as an evangelist for his D.I.Y. ethic, shouting out supporters by name on “Z&S” and using the hook of “Feel Like Uzi” to remind listeners that they too can grab a pair of earbuds and start making music.

That’s not to say there isn’t edge to the music. Tracks like the aforementioned “Feel Like Uzi” and “Fedswatchin” are slammed with punishing distortion that saturates their playful melodies, drawing sweetness to the surface like bruised fruit. The balance between bliss and brutality harkens back to the no-fi noise-pop of early-career Wavves and Cloud Nothings, replacing fuzz-blasted lead guitar with low-resolution chirps. No element of the mix is given particular emphasis, and the resulting wall of sound feels cathartic. The pitched-up sighs of relief he lets out as he trails off at the end of the bar feel just as vital as each of his optimistic calls to action. He’s comfortable swaddled in static, which allows him to explore the strange headspace of garnering online fame while still feeling stuck at home with “Funko Pops on the nightstand,” whimsical string arrangements flitting about the mix.

On “Miss U Angie,” Prettifun shows that FunHouse’s positivity is more than just an aesthetic choice. Reflecting on losing his grandfather and aunt in short succession, he details his struggle to move forward before coming to an existential realization that “life is really hell but there’s meaning behind it.” In a subgenre of rap that tends to express emotional extremes, the track is refreshingly tender without being overwritten.

Though his beat selection skews colorful and sometimes claustrophobic, Prettifun’s objective is to find order within the chaos, button-mashing his way around self-imposed obstacles. His work behind the boards may have put him on the map earlier this year, but it’s his songwriting that feels most vital in the underground’s current landscape. For a record released just weeks after the artist’s debut, FunHouse is fleshed-out and confident. It radiates vivid hues and personality in the face of those whose concept of “aura” is a thin shield of gloomy obscurity.`
  },

  culture: {
    title: 'CULTURE by tdf',
    body: `The latest from the Minneapolis producer is full of dramatic transitions and collagist sound design as he enlists a small army of underground rappers to sample his vibey, blown-out sound.

You can draw a line from Pi’erre Bourne’s spacey, pixelated beats on Playboi Carti’s self-titled mixtape to countless production choices of the last half-decade. To name two: flansie and Skimayne’s synth storm on Yeat’s “Gët Busy” and OK’s bruising bassline on OsamaSon’s “Fool.” For a couple years in the late 2010s, Pi’erre was one of the most innovative producers in hip-hop, concocting pure ear candy by layering sugary electronic melodies and silly soundbites over locomotive 808s. You can hear plenty of Atlanta in his beats, but albums like The Life of Pi’erre 4 sound more like he’s hotboxing a spaceship in the vein of Wiz Khalifa, Sledgren, and Cardo Got Wings.

The next star in the lineage of futuristic chill might be Minneapolis producer tdf. A fixture of 2020s blown-out underground rap, he’s surely studied Pi’erre’s music like a sacred text. His great new album, CULTURE, is full of similarly dramatic transitions, collagist sound design and hypnotic melodies that seem suspended in time. But tdf transcends Pi’erre’s sound by leaning into the swampiness, cranking up the low end, and scuffing up the mixes a bit more. He also leans harder into the ethos of a mixtape, playing conductor to a chorus of underground rappers. These songs were likely stitChed together over email or Discord and assembled piecemeal, but they have the lived-in feel of a stoned hangout in the basement.

Even with all the vocalists in the mix, the star of the show here is tdf, who fits together drums, melodies and samples into chugging, noisy dreamscapes. A flip of a Frank Ocean Tumblr classic becomes the gleefully twitchy “Numb” with jssr. On the next song, “Stamped,” tdf cuts up on a keyboard as 1oneam deadpans sweet nothings. Like the artists he’s influenced by, it’s hard not to mention “vibes” when talking about this music—zone out and let this tape’s hazy synth clouds wash over you. Key to his beat construction are bits of found sound, which are sometimes so sticky and surprising they’re like mini hooks. Like Pi’erre Bourne, he loves animal sounds, lion roars especially, but he can get even weirder; on “Still My Patna” with ATL Smook, he punctuates bars with a sample of Dragonball Z character Goku screaming.

CULTURE could use even more of this Cheekiness. I miss the irreverence of his 2023 album BLUEPRINT, where he spams actual audio snippets of salty haters saying things like, “N\*\*\*a put somebody named Spoof on his tape; that is the craziest shit I ever seen, bro.” (Justice for Spoof; he slid on “Bands Gone!”) CULTURE has narration, too, but this time it’s from an aggravating uncle who sounds like he was given zero guidance on what to talk about.

Speaking of Spoof: The rappers on this tape range from mythic pulls from tdf’s inner sanctum (omgkeon, NYM Riz) to Hyperpop Daily has-beens (Dom Corleo) to artists who might blow up (1oneam and the actual white rapper of the moment, Okaymar). That parity is refreshing, it reminds me of an old DJ Clue mixtape that might’ve put you on to someone cool. They largely coast on the same handful of melodic flows, shrugged-off flexes, and vocal textures, all loosely stemming from the styles of Duwap Kaine and Izaya Tiji. Some of them have their moments—Okaymar skates all across “Face Card,” BenjiCold sounds delirious on “Rave”—but CULTURE is not a talent show. They seem aligned on curating a specific vibe here, one that’s communal, bantering, and relaxed like a group chat. Like a DJ mix, the edges of songs melt together via pristine pitch-shifting and beat-matching. It’s rare to come across a producer-led compilation tape that has such a focused collective vision.

There is one stretch, about halfway through CULTURE, that will break most brains on impact: the suite of skull-crushing, no-Auto-Tune tracks helmed by wildkarduno, Smokingskul and thr33, whose raucous Chemistry brings to mind an image of Ed, Edd n Eddy. It’s all gnarly, chattering 808s and scalding, sermon-esque raps that might grate on your ears but also would’ve made DMX proud. Zoomer genre taxonomists often call it “dark plugg,” although in a Fader interview, tdf dismissed that name for it entirely. However you categorize it, his work on these five beats is wonderfully disgusting, particularly “Cassava Leaf,” which sounds like entering the eye of a malware storm. Just when you thought tdf’s bag was pillowy, post-Pi’erre bliss, he inspires thr33 to release his inhibitions and full-on black out: “tdf beat, you know I’m finna preach.” Even though CULTURE is all about setting a mood, it also showcases the rising producer’s tantalizing range.`
  },

  '1oneam': {
    title: '#mia by skaiwater',
    body: `The British crooner’s new mini-album builds on the heartache of their breakout LP with an evocative meld of rap-rock electronica.

There are no available flights from Nottingham, England to Los Angeles. Not today, not ever. You’ll have to take a couple trains to London Heathrow first—a two-and-a-half hour trip ahead of 11 more hours of jet-borne purgatory. skaiwater knows this all too well. The British rapper-producer first left the Midlands in 2019, splitting their time between the U.S. and the UK before making LA their permanent home. It was a business decision: Their Auto-Tune-drenched, dance-rap melodrama was resonating far more in America than it had back home. The way they put it, “There’s not a lot of money to get [in England]” for the music they’re making. The success of “rain,” a mutated R&B ballad that was both irresistible and inescapable last year, set the tone for the epistolary heartache of #gigi, their acclaimed LP, which married rage rap with pop, soul, and every regional subgenre you can move your hips to. But beneath the music’s undeniable danceability lies a fractured spirit.

Their new mini-album, #mia (short for Manic in America), acts as a spiritual successor to their lovelorn breakout, using stadium rock and radio pop as the skeleton for full-blooded, 808-laden furor. Across 8 tracks in 23 minutes, skai is still calling out to a lover who can’t hear them, prostrating themselves in the name of reciprocity. The demo of “pop” they quietly released just after #gigi felt like a bare-bones plea for attention so specific that listening became voyeuristic. From the jump, a chiptuned choir harmonizes through skai’s plight like extras circling the protagonist in a musical. skai is wistful and restless, pleading to their partner through motormouthed dissonance. “Don’t fuck him ’cause you miss me,” they ask without asking. The orchestral swells of the album version sound like heaven’s waiting room. Even in all of its desperation, it’s beautiful.

Rather than sifting through genres like on #gigi, the production on #mia is firmly rooted in skai’s own meld of rap-rock electronica. On “feral,” twangy acoustic licks slide through claps, snares, and face-scrunching bass like butter, like a postmodern take on Pluto X Baby Pluto. The languid fuzz simmering on the ground floor of “maria” tears a page from Duster’s Contemporary Movement, each strum wallowing in static. “You don’t feel the same.” is built around jaunty shards of electric guitar, but the track loses steam early when a cookie-cutter indie pop drum break barges in. This is #mia’s biggest pitfall: its inability to sit still. skaiwater’s music draws personality from its eclecticism and unpredictability, but clunky mash-ups and beat switches hold this record back. After “ur song” rumbles in with 808 thunderclouds and a scintillating synth lead, the stiff wall-of-sound guitar distortion jerks it off course.

skaiwater’s vocals remain as malleable as their sound palette, but it’s when their songwriting matches that volatility that they most excel. There’s a longstanding notion that Auto-Tune crooning is shallow by default—that rappers who focus on contorting their melodies mask their inability to be articulate. On #mia skaiwater manipulates their cadence to do the opposite, illuminating the cracks of a fragmented romance. On “wolf,” they seek attention at the strip club, yearning for love in places you’re not meant to find it: “You my favorite dancer, but I don’t really know ya,” they lament, “I know this your job, but I need something more.”

Their purest writing appears on the drumless closer “manicinamerica,” the album’s best and most direct track. At first, the whimsical, Jon Brion-like string loop had me waiting for a black hole of bass to gorge everything in its path. When it never came, I was left with a knot in my chest and no option but to sink into skai’s pained anecdotes: “I would fight what’s formed against us, just to hold you in my bleeding arms,” they quiver. As on “pop,” they approach “manicinamerica” like they’re addressing one person alone. skaiwater finds themself at the mercy of the elements they can’t control: new surroundings, hedonistic impulses, unrequited love. But even with their baggage laid out on the front lawn, they keep their palms open with a hefty proposition in mind: “Can I eat your heart?”`
  },

  kuru: {
    title: 'Backstage hologram by kuru',
    body: `The TooManyStrikers-affiliated rapper-producer sharpens their sound on their latest album, with punchier low end and brattier energy that occasionally resembles the moshpit-ready rage rap.

While many alumni of the post-COVID digicore boom have migrated from angsty, Drain Gang-inspired SoundCloud rap to grungier, sometimes guitar-based songcraft, 20-year-old rapper-producer kuru’s fixation on the cybernetic sound has only deepened with time. Alongside beatmakers like SJR and twentythree, they’ve helped establish the sound of the TooManyStrikers collective, one of the most prominent rap outfits in their native DMV area, backing the rambly street rap of Jaeychino and SlimeGetEm with glitched, IDM-adjacent synthesizers. If the sound of kuru’s latest solo album, Backstage hologram, is any indication, the influence goes both ways.

Re:Wired, their 2024 debut, established a distinct aesthetic palette modeled on Shin Megami Tensei graphics and the lost future of Y2K optimism, but the record was occasionally bogged down by its proggy ambition. It was still significantly more aligned with classic digicore than the shoegaze music that DeadAir labelmates Jane Remover and quannnic were dropping at the time, festooned with gossamer arpeggios and cochlea-tickling sfx; its detours into Sigur Rós-like orchestration and nu-breakcore landed more like forced signifiers of big-swinging aspiration than complementary additions to its uneasy cloud-rap dreamworld. On last year’s excellent Stay True Forever mixtape, kuru began to settle into a bar-centric pocket more aligned with the DMV emcees they’d been sending beat packs to: The beats hit with bassier force behind loose, off-the-cuff writing that occasionally ironed kuru’s yelpy hyperpop delivery into a more matter-of-fact tone. Relying less on flash and genre-bending resulted in a more confident, focused outing that established kuru as a fascinating liaison between “internet rap” and free car music.

Backstage hologram continues to sharpen the edges of kuru’s music, with punchier low end and brattier energy that occasionally resembles the moshpit-ready rage rap pushed by contemporaries like Prettifun and Nettspend. The record hits hard out of the gate, opening with a suite of kuru’s meanest-sounding tracks to date, establishing the artist as an unusually jaded 20-year-old who sounds older than their age, in the specific way the internet’s ceaseless discourse and rapid cultural production accelerates time. Against the cascading keys of “U Wld Never Do It,” kuru admits that they’re “too old for the Discord, I feel like a fossil,” and jokingly references a friend’s Italian Brainrot fixation with the weary bemusement of a parent humoring their child. Their vocals are less melodic than they’ve been in the past, deriving more emotion from burnout confessions and experiments with flow. The way they repeat “walk through, walk through, walk through” like a skipping CD at the tail end of the track recalls the moments of improvised brilliance sprinkled throughout Eternal Atake.

When kuru’s vocals get more monotone, Backstage hologram ornaments the toplines with gorgeous digital keyboard parts that reference the crusty, low-res soundtracks of Nintendo DS-era RPGs like Pokemon Diamond & Pearl. On “Pray for…” eerie chords arpeggiate wildly across fractured drum patterns; the bars are the one point of stability that all other elements orbit. It’s one of the more eccentric entries in kuru’s catalog, but it’s artistically and thematically grounded in the same phantasmal conflict between real life and online culture. “My bro on the keys and he playin’ this shit like a cutscene,” kuru raps on a verse full of flexes and snapshots of life on tour. Even while they’re sampling baked goods in foreign countries and sweating backstage, it all feels like simulacra, no more or less real than a created character or getting matching Madoka Magica profile pics with the bro.

This tension between reality and artifice brings out the best in kuru’s songwriting. A line like “My lil’ bro put Grand Blue on the Roku” might feel casual and tossed off, but it’s touchingly intimate: an acknowledgement of the way shared taste in niche media functions as a love language for artsy 20-somethings. The virtual underground subcultures that incubated kuru’s career are sprawling networks of appropriated avatars, screencaps, and in-jokes; here, they manifest IRL in profound, sometimes awkward ways. It’s subtler than Backstage hologram’s few clubby ventures in J-pop (“Like Glue”) and breakbeat (“Three worlds apart”), and it’s evidence of greater thoughtfulness underlying kuru’s impressive production chops.

Backstage hologram is a little top-heavy, loading the back with a scattered collection of experiments and collabs, but its lean, polished construction demonstrates that kuru is growing comfortably into a unique creative voice. It’s an honest depiction of coming-of-age, and the way that art and fandom can feel vital to a young adult’s self-image. As the album’s title suggests, the kuru we see here is half-avatar, half-human, but that’s the point: The character’s still being created.`
  },

  halo: {
    title: 'HALO by Tiffany Day',
    body: `The songwriter and producer’s second album pairs bedroom-pop vulnerability with electroclash chaos to capture the emotional overload of growing up.

For all we wax poetic about youth, would any of us be brave enough to actually go back and relive it? Scroll through Snapchat memories or re-read teenage diaries and see if you could survive it again: breaking up with boyfriends because you thought you weren’t good enough for them; coughing up blunt smoke to impress older kids; awkwardly lingering at parties and watching everyone else to try to figure out who you were.

Such is the anti-nostalgia of Tiffany Day. In interviews, the 26-year-old electro-pop artist and producer has referenced growing up as one of few Asian teenagers in Wichita, Kansas, and feeling perpetually nerdy and uncool. As HALO, her second album, attests, maybe we never really leave high school; here, Day takes these growing pains and supercharges them with the sugary sounds of electroclash. “AMERICAN GIRL” lurches with quavering synths, shy as wallflowers, as Day confesses: “Now I’m so anxious at the function, getting fucked up on some shit/I never planned on even trying, I just wanted to fit in.” And while “DOIT4ME”, on first listen, sounds like a deep-fried ode to getting slizzard—all pulsating four-on-the-floor, obliterating walls of scuzzy supersaw synths, and tweaked-out cooing—it’s really meant for the girls hiding behind their phones at the party, nervously fiddling between the Find My and Settings apps (“It’s so funny I won’t look at my name/Lit up on my phone screen”).

In Day’s hands, electroclash hallmarks—crunchy McDonald’s Sprite electronica, chopped vocals, brain-tingling overstimulation—are beamed like a laser onto teen angst, frying up hormones into sizzling overdrive. The troubles she tackles on HALO are often small, but she cranks up the volume to magnify them—mirroring the emotional overload of growing up, where what matters is not the existential weight of these experiences but how overwhelming and real they feel. On “PRETTY4U,” Day’s voice is drenched in Auto-Tune fuzz as she promises she can be pretty too; it’s the sonic equivalent of aggressively FaceTuning your selfies while wondering if second puberty is actually a thing. “COPYCAT” finds Day idolizing the cool older girl—the one with the pretty braids, knocking back shots on a Sunday like it’s nothing—and contemplating what it’d be like to copy her. Yet right when Day is on the cusp of saying so—“I just wanna be your…”—her voice blitzes out into a cyclone of chiptune glitches. When you’re young, you can’t always express exactly what it is you want; all you know is that you want something.

Day first got her start as a bedroom-pop artist, and HALO marks a pivot into electronic music. The move has prompted a flurry of skepticism and controversy—including an accusation of plagiarism—in a scene wary of trend-hopping, post-Brat opportunists. Yet HALO feels both like a new exploration and an extension of Day’s perennial bedroom-pop sensibilities, and you can hear the DNA of earlier projects coursing through her new album’s coming-of-age confessionals. Day approaches medication, her struggles with OCD, messy breakups, and new therapists with a diaristic immediacy: This is Olivia Rodrigo for the kids vaping in the bathroom and crashing out on Instagram Reels comments sections. At times, the songwriting can veer into sounding juvenile, like the glacial trap-inflected “TELL ME WHAT I DID”, whose lyrics—“What a fucking switch/Kiss me on my lips/Then you fuck a bitch/I was on a trip, you were in her hips”—come off like the edgy finsta poetry of someone who’s just learned to curse.

Still, at its best, HALO wields electroclash’s chaos to capture the blown-out excesses of youth, where every emotion feels like you’re experiencing it for the first time. Album standout “SAME LA” opens with a cutesy ahem—functionally a teen pop-rock record-scratch of “You're probably wondering how I got here”—before Day eventually chants: “I’m scared to talk talk talk to you/’Cause my brain thinks everyone hates me.” Swirls of synths follow like a churning whirlpool of insecurity. Yet by the end, the song explodes into a crushing wall of sound, Day’s voice spawning in triples above a screeching electronica bed. You can’t talk through this; you can barely think. All you can do is feel everything while you slowly become who you’re meant to be.`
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
