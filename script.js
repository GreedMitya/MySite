// ── NAV ────────────────────────────────────────────
const nav = document.getElementById('nav');
const burger = document.getElementById('navBurger');
const navLinks = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
  nav.style.background = window.scrollY > 40
    ? 'rgba(6, 14, 8, 0.97)'
    : 'rgba(6, 14, 8, 0.85)';
});
burger?.addEventListener('click', () => navLinks.classList.toggle('open'));
navLinks?.querySelectorAll('a').forEach(a =>
  a.addEventListener('click', () => navLinks.classList.remove('open'))
);

// ── TYPING HERO ────────────────────────────────────
const phrases = [
  'Marine Electrical Engineer',
  'Android Developer / iOS Developer',
  'KMP Developer',
  'Game Developer',
  'Problem Solver',
  'Builder of Things',
  'BizRadar MVP for real business',
  'Work in Progress...'
];
let pIdx = 0, cIdx = 0, deleting = false;
const typedEl = document.getElementById('heroTyped');
function type() {
  if (!typedEl) return;
  const phrase = phrases[pIdx];
  if (!deleting) {
    typedEl.textContent = phrase.slice(0, ++cIdx);
    if (cIdx === phrase.length) { deleting = true; setTimeout(type, 2200); return; }
  } else {
    typedEl.textContent = phrase.slice(0, --cIdx);
    if (cIdx === 0) { deleting = false; pIdx = (pIdx + 1) % phrases.length; }
  }
  setTimeout(type, deleting ? 40 : 80);
}
type();

// ── REVEAL ON SCROLL ───────────────────────────────
const observer = new IntersectionObserver(
  entries => entries.forEach(e => e.isIntersecting && e.target.classList.add('visible')),
  { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
);
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// ── GALLERY DATA ───────────────────────────────────
// cat: 'sea' | 'norway' | 'travel' | 'life'
// Edit the cat values below to reclassify photos
const allPhotos = [
  // ── At Sea / Work ─────────────────────────────
  { file: 'DSC00086.JPG',   cat: 'sea'    }, // inside tank, 2015, early motorman
  { file: '135.JPG',        cat: 'sea'    }, // engine room with chains, 2016
  { file: 'DSC00418.JPG',   cat: 'sea'    }, // covered in grease, smiling, 2016
  { file: '208-500.jpg',    cat: 'sea'    }, // under machinery in engine room, 2016
  { file: 'photo_2021-06-17_17-26-31.jpg', cat: 'sea' }, // electrical room, coveralls
  { file: 'photo_2021-06-17_17-29-34.jpg', cat: 'sea' }, // tanker deck from bridge
  { file: 'IMG_3459.jpg',   cat: 'sea'    }, // bridge, yellow coveralls
  { file: 'IMG_7980.jpg',   cat: 'sea'    }, // Stolt crew on deck waving
  { file: 'IMG_1484.jpg',   cat: 'sea'    }, // tanker bow from above
  { file: 'IMG_3426.jpg',   cat: 'sea'    }, // open ocean view
  { file: 'camphoto_387635367.jpg', cat: 'sea' }, // ship gym selfie
  { file: 'IMG_1731.jpg',   cat: 'sea'    }, // sea/ship

  // ── Norway / Outdoor ──────────────────────────
  { file: 'IMG_9360.jpg',   cat: 'norway' }, // portrait, snowy mountain
  { file: 'IMG_9371.jpg',   cat: 'norway' }, // snowballs, laughing
  { file: 'IMG_4806.jpg',   cat: 'norway' }, // fishing, big fish + fjord
  { file: 'IMG_4816.jpg',   cat: 'norway' }, // fishing, another catch
  { file: 'IMG_4088.jpg',   cat: 'norway' }, // hiking, fjord view below
  { file: 'IMG_9736.jpg',   cat: 'norway' }, // swing, candid
  { file: 'IMG_9317.jpg',   cat: 'norway' }, // aerial view Norway from plane
  { file: 'IMG_9819.jpg',   cat: 'norway' }, // Norway
  { file: 'IMG_9300.jpg',   cat: 'norway' }, // Norway
  { file: 'IMG_9335.jpg',   cat: 'norway' }, // Norway
  { file: 'IMG_9394.jpg',   cat: 'norway' }, // Norway
  { file: 'IMG_9683.jpg',   cat: 'norway' }, // Norway

  // ── Travel ────────────────────────────────────
  { file: 'IMG_7394.jpg',   cat: 'travel' }, // NYC skyscrapers
  { file: 'IMG_0309.jpg',   cat: 'travel' }, // Times Square with friend
  { file: 'IMG_5951.jpg',   cat: 'travel' }, // Venice street
  { file: 'IMG_6164.jpg',   cat: 'travel' }, // Venice group St Mark's
  { file: 'IMG_0350.jpg',   cat: 'travel' }, // night park (Istanbul)
  { file: 'IMG_5605.jpg',   cat: 'travel' }, // San Marino / Italy portrait
  { file: 'IMG_5323.jpg',   cat: 'travel' }, // travel
  { file: 'IMG_5571.jpg',   cat: 'travel' }, // travel
  { file: 'IMG_5819.jpg',   cat: 'travel' }, // travel
  { file: 'IMG_5201.jpg',   cat: 'travel' }, // travel
  { file: 'IMG_6971.jpg',   cat: 'travel' }, // travel
  { file: 'IMG_7367.jpg',   cat: 'travel' }, // travel
  { file: 'IMG_7988.jpg',   cat: 'travel' }, // travel
  { file: 'photo_2018-09-14_14-53-32.jpg', cat: 'travel' }, // Turkey, colorful umbrellas
  { file: 'photo_2018-09-14_14-53-43.jpg', cat: 'travel' }, // Turkey, harbor
  { file: 'photo_2018-09-14_14-54-19.jpg', cat: 'travel' }, // Turkey, octopus sculpture at marina

  // ── Moto ──────────────────────────────────────
  { file: 'IMG_3447.jpg',   cat: 'life'   }, // motorcycle garage
  { file: 'IMG_1287.jpg',   cat: 'life'   }, // motorcycle rear PL plates
  { file: 'IMG_0022.jpg',   cat: 'life'   }, // moto riders on mountain

  // ── People & Life ─────────────────────────────
  { file: 'IMG_0164.jpg',   cat: 'life'   }, // studying, documents
  { file: 'IMG_0027.jpg',   cat: 'life'   },
  { file: 'IMG_0151.jpg',   cat: 'life'   },
  { file: 'IMG_0159.jpg',   cat: 'life'   },
  { file: 'IMG_0282.jpg',   cat: 'life'   },
  { file: 'IMG_0286.jpg',   cat: 'life'   },
  { file: 'IMG_0310.jpg',   cat: 'life'   },
  { file: 'IMG_0353.jpg',   cat: 'life'   },
  { file: 'IMG_0356.jpg',   cat: 'life'   },
  { file: 'IMG_0403.jpg',   cat: 'life'   },
  { file: 'IMG_0749.jpg',   cat: 'life'   },
  { file: 'IMG_1090.jpg',   cat: 'life'   },
  { file: 'IMG_1169.jpg',   cat: 'life'   },
  { file: 'IMG_1339.jpg',   cat: 'life'   },
  { file: 'IMG_1393.jpg',   cat: 'life'   },
  { file: 'IMG_1485.jpg',   cat: 'life'   },
  { file: 'IMG_1493.jpg',   cat: 'life'   },
  { file: 'IMG_2181.jpg',   cat: 'life'   },
  { file: 'IMG_2204.jpg',   cat: 'life'   },
  { file: 'IMG_2299.jpg',   cat: 'life'   },
  { file: 'IMG_3137.jpg',   cat: 'life'   },
  { file: 'IMG_3468.jpg',   cat: 'life'   },
  { file: 'IMG_3476.jpg',   cat: 'life'   },
  { file: 'IMG_3479.jpg',   cat: 'life'   },
  { file: 'IMG_4098.jpg',   cat: 'life'   },
  { file: 'IMG_4100.jpg',   cat: 'life'   },
  { file: 'IMG_4805.jpg',   cat: 'life'   },
  { file: 'IMG_4859.jpg',   cat: 'life'   },
  { file: 'camphoto_3522194.jpg',   cat: 'life' },
  { file: 'camphoto_684387517.jpg', cat: 'life' },
  { file: '21103BAB-C049-40A6-9396-6EC58D8E102D.jpg', cat: 'life' },
];

let lightboxIndex = 0;
let filteredPhotos = [...allPhotos];

// ── GALLERY BUILD ──────────────────────────────────
function buildGallery(filter = 'all') {
  const grid = document.getElementById('galleryGrid');
  if (!grid) return;
  filteredPhotos = filter === 'all' ? [...allPhotos] : allPhotos.filter(p => p.cat === filter);
  grid.innerHTML = '';
  filteredPhotos.forEach((photo, i) => {
    const img = document.createElement('img');
    img.src = 'photos/' + photo.file;
    img.alt = '';
    img.loading = 'lazy';
    img.dataset.index = i;
    img.onclick = () => openLightbox(i);
    grid.appendChild(img);
  });
}
buildGallery();

// ── GALLERY FILTER ─────────────────────────────────
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    buildGallery(btn.dataset.filter);
  });
});

// ── LIGHTBOX ───────────────────────────────────────
function openLightbox(index, overrideSrc) {
  const lb = document.getElementById('lightbox');
  const img = document.getElementById('lightboxImg');
  if (!lb || !img) return;
  if (typeof overrideSrc === 'string') {
    const fname = overrideSrc.replace('photos/', '');
    const found = filteredPhotos.findIndex(p => p.file === fname);
    lightboxIndex = found >= 0 ? found : 0;
  } else {
    lightboxIndex = index;
  }
  img.src = 'photos/' + filteredPhotos[lightboxIndex].file;
  lb.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeLightbox() {
  document.getElementById('lightbox')?.classList.remove('open');
  document.body.style.overflow = '';
}
function stepLightbox(dir) {
  lightboxIndex = (lightboxIndex + dir + filteredPhotos.length) % filteredPhotos.length;
  document.getElementById('lightboxImg').src = 'photos/' + filteredPhotos[lightboxIndex].file;
}
document.addEventListener('keydown', e => {
  const lb = document.getElementById('lightbox');
  if (!lb?.classList.contains('open')) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowRight') stepLightbox(1);
  if (e.key === 'ArrowLeft')  stepLightbox(-1);
});

// ── NOTES PREVIEW ─────────────────────────────────
async function loadNotesPreviews() {
  const grid = document.getElementById('notesGrid');
  if (!grid) return;
  try {
    const r = await fetch('posts/posts.json');
    if (!r.ok) return;
    const posts = await r.json();
    if (!posts.length) return;
    grid.innerHTML = '';
    posts.slice(0, 3).forEach(post => {
      const card = document.createElement('a');
      card.href = 'post.html?slug=' + encodeURIComponent(post.slug);
      card.className = 'note-card';
      const dateEl = document.createElement('div'); dateEl.className = 'note-date'; dateEl.textContent = post.date || '';
      const titleEl = document.createElement('div'); titleEl.className = 'note-title'; titleEl.textContent = post.title || '';
      const excerptEl = document.createElement('div'); excerptEl.className = 'note-excerpt'; excerptEl.textContent = post.excerpt || '';
      const tagsEl = document.createElement('div'); tagsEl.className = 'note-tags';
      (post.tags || []).forEach(t => { const s = document.createElement('span'); s.className = 'note-tag'; s.textContent = '#' + t; tagsEl.appendChild(s); });
      card.append(dateEl, titleEl, excerptEl, tagsEl);
      grid.appendChild(card);
    });
  } catch(e) { /* no posts yet */ }
}
loadNotesPreviews();

// ── CONTACT FORM ───────────────────────────────────
document.getElementById('contactForm')?.addEventListener('submit', async function(e) {
  e.preventDefault();
  const btn = this.querySelector('button[type=submit]');
  btn.textContent = 'Sending...';
  try {
    await fetch('/', { method: 'POST',
      headers: {'Content-Type': 'application/x-www-form-urlencoded'},
      body: new URLSearchParams(new FormData(this)).toString()
    });
    document.getElementById('formSuccess').style.display = 'block';
    this.reset();
  } catch {
    document.getElementById('formSuccess').textContent = 'Something went wrong. Telegram is faster anyway.';
    document.getElementById('formSuccess').style.display = 'block';
  }
  btn.textContent = 'Send it →';
});
