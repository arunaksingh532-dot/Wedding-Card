// === Nouns & Content Configuration ===
const GROOM_NAME = 'Arun';
const BRIDE_NAME = 'Nisha';
const PAGE_TITLE = `${GROOM_NAME} weds ${BRIDE_NAME} | Wedding Invitation`;
const HERO_MONOGRAM = ['A', 'N'];
const EVENT_MONOGRAM = ['A', 'N'];

const WEDDING_DATE_DISPLAY = '3rd February 2027';
const WEDDING_DATE_FULL = 'Wednesday, 3rd February 2027';
const WEDDING_TIME = '6:00 PM onwards';
const WEDDING_ISO = '2027-02-03T18:00';
const CITY = 'Delhi';
const VENUE_ADDRESS = 'WZ-275, Bassai Darapur, Near Ramesh Nagar Metro Station, Delhi-110015';
const MAP_QUERY = VENUE_ADDRESS;

const SHLOKA = `।। श्री गणेशाय नमः ।।\nवक्रतुण्ड महाकाय सूर्यकोटि समप्रभ ।\nनिर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा ॥`;

const GROOM_MOTHER = 'Smt. Rajwati Devi';
const GROOM_FATHER = 'Balwant Singh';
const GROOM_GRANDMOTHER = 'Smt. Chandro Devi';
const GROOM_GRANDFATHER = 'Late Sh. Hari Singh';

const BRIDE_MOTHER = 'Smt. Kiran';
const BRIDE_FATHER = 'Sh. Bijender Singh';
const BRIDE_GRANDMOTHER = 'Smt. Mehro Devi';
const BRIDE_GRANDFATHER = 'Sh. Prem Singh';

const MUSIC_FILE = './music-file.mp3';

// const GROOM_PHOTO = 'images/groom.jpg';
// const BRIDE_PHOTO = 'images/bride.jpg';
// const ALBUM_PHOTOS = ['images/album-1.jpg', 'images/album-2.jpg'];

const EVENTS = [
    {
        name: 'Wedding',
        tagline: 'The moment we say I do, surrounded by everyone we love.',
        date: WEDDING_DATE_FULL,
        time: WEDDING_TIME,
        venue: VENUE_ADDRESS,
        mapUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(MAP_QUERY)}`,
    },
];

// === Render Content ===
const $ = (s) => document.querySelector(s);

document.title = PAGE_TITLE;

const bindings = {
    coupleAmp: `${GROOM_NAME}<i>&amp;</i>${BRIDE_NAME}`,
    groom: GROOM_NAME,
    bride: BRIDE_NAME,
    dateDisplay: WEDDING_DATE_DISPLAY,
    venue: VENUE_ADDRESS,
    shloka: SHLOKA,
    heroMono: HERO_MONOGRAM.map((c) => `<span>${c}</span>`).join(''),
    inviteLine: `${GROOM_MOTHER} &amp; ${GROOM_FATHER} request your gracious presence at the marriage ceremony of their son.`,
    dateAndVenue: `${WEDDING_DATE_DISPLAY}<br>${VENUE_ADDRESS}`,
};

document.querySelectorAll('[data-bind]').forEach((el) => {
    el.innerHTML = bindings[el.dataset.bind] ?? '';
});

$('#couple-cards').innerHTML = [
    { role: 'The Groom', name: GROOM_NAME, line1: `Son of ${GROOM_MOTHER} &amp; ${GROOM_FATHER}`, line2: `Grand S/o ${GROOM_GRANDMOTHER} &amp; ${GROOM_GRANDFATHER}` },
    { role: 'The Bride', name: BRIDE_NAME, line1: `Daughter of ${BRIDE_MOTHER} &amp; ${BRIDE_FATHER}`, line2: `Grand D/o ${BRIDE_GRANDMOTHER} &amp; ${BRIDE_GRANDFATHER}` },
].map((p) => `
  <div class="card">
    <p class="cap">${p.role}</p>
    <p class="person-name">${p.name}</p>
    <svg class="heart" aria-hidden="true"><use href="#i-heart"/></svg>
    <p class="parents">${p.line1}<br>${p.line2}</p>
  </div>
`).join('');

$('#events').innerHTML = EVENTS.map((ev) => `
  <article class="card ev">
    <div class="ev-head"><div class="mono" aria-hidden="true">${EVENT_MONOGRAM.map((c) => `<span>${c}</span>`).join('')}</div></div>
    <div class="ev-body">
      <h3><svg aria-hidden="true"><use href="#i-dia"/></svg>${ev.name}</h3>
      <p class="tag">${ev.tagline}</p>
      <div class="row"><svg class="icon"><use href="#i-cal"/></svg><span>${ev.date}</span></div>
      <div class="row"><svg class="icon"><use href="#i-clk"/></svg><span>${ev.time}</span></div>
      <div class="row"><svg class="icon"><use href="#i-pin"/></svg><span>${ev.venue}</span></div>
    </div>
    <a class="dir" href="${ev.mapUrl}" target="_blank" rel="noopener"><svg class="icon"><use href="#i-pin"/></svg>Get directions</a>
  </article>
`).join('');

// $('#gallery').innerHTML = ALBUM_PHOTOS.map((src, i) => `<img src="${src}" alt="Wedding moment ${i + 1}" loading="lazy">`).join('');

// === Theme Toggle ===
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark' || savedTheme === 'light') document.documentElement.dataset.theme = savedTheme;

$('#theme-btn').addEventListener('click', () => {
    const isDark = document.documentElement.dataset.theme === 'dark' ||
        (!document.documentElement.dataset.theme && matchMedia('(prefers-color-scheme: dark)').matches);
    const next = isDark ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    localStorage.setItem('theme', next);
});

// === Intro Doors ===
$('#open-btn').addEventListener('click', () => {
    const intro = $('#intro');
    intro.classList.add('open');
    document.body.classList.remove('lock');
    setTimeout(() => intro.remove(), 1100);
});

// === Countdown ===
const targetTime = new Date(WEDDING_ISO).getTime();
const updateCountdown = () => {
    const diff = Math.max(0, targetTime - Date.now());
    const parts = [
        ['Days', Math.floor(diff / 864e5)],
        ['Hours', Math.floor((diff / 36e5) % 24)],
        ['Minutes', Math.floor((diff / 6e4) % 60)],
        ['Seconds', Math.floor((diff / 1e3) % 60)],
    ];
    $('#countdown').innerHTML = parts.map(([label, val]) => `<div class="tile"><b>${val}</b><span class="cap">${label}</span></div>`).join('');
};
updateCountdown();
setInterval(updateCountdown, 1000);

// === Scratch Card ===
const scratchBox = $('#scratch');
const canvas = scratchBox.querySelector('canvas');
const ctx = canvas.getContext('2d');
let drawing = false;
let strokes = 0;

const initScratch = () => {
    canvas.width = scratchBox.offsetWidth;
    canvas.height = scratchBox.offsetHeight;
    ctx.fillStyle = '#dcbc72';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.globalCompositeOperation = 'destination-out';
};

const scratchAt = (e) => {
    if (!drawing) return;
    const r = canvas.getBoundingClientRect();
    ctx.beginPath();
    ctx.arc(e.clientX - r.left, e.clientY - r.top, 22, 0, Math.PI * 2);
    ctx.fill();
    // shortcut: stroke count instead of pixel-alpha scan; upgrade if exact % reveal is needed
    if (++strokes > 45) scratchBox.classList.add('done');
};


const startMusic = () => {
    const audio = new Audio(MUSIC_FILE);
    audio.loop = true;
    audio.play().catch(() => { console.log(`Music file could not work!!!!`) });
};

// // === Intro Doors ===
$('#open-btn').addEventListener('click', () => {
    startMusic();
    const intro = $('#intro');
    intro.classList.add('open');
    document.body.classList.remove('lock');
    setTimeout(() => intro.remove(), 1100);
});

initScratch();
canvas.addEventListener('pointerdown', (e) => { drawing = true; scratchAt(e); });
canvas.addEventListener('pointermove', scratchAt);
window.addEventListener('pointerup', () => { drawing = false; });