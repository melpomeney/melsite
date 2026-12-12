/* =====================================================================
   EDIT ME — the lists and links that show up around the site.
   (Text like your bio lives directly in each .html page. Open them in
   any text editor. Images: set  data-img="img/yourfile.jpg"  on a
   .pic element in the html, or a `src` below.)
   I couldn't find Kodomare online, so band details are placeholders.
   ===================================================================== */
window.CONFIG = {
  name: 'mel',
  email: 'charlottewiltunscir@gmail.com',

  band: {
    name: 'Kodomare',
    links: [
      { label: 'listen', href: 'https://www.youtube.com/@KODOMAREBand' },
      { label: 'facebook', href: 'https://www.facebook.com/kodomare' },
      { label: 'tiktok', href: 'https://www.tiktok.com/@kodomareband' },
    ],
  },

  // little widgets on the home page
  currently: {
    listening: 'Beyond the Clouds, Only Me Downwind - Yorushika',
    feeling: 'ecstatic !!!',
    playing: 'nophenia',
  },
  updates: [
    { d: '12.07.26', t: 'site published !!! (wip)' },
    { d: '12.06.26', t: 'started hrt !!!' },
  ],

  // tracks: leave `src` empty for a generated demo bassline, or set src to an mp3 path.
  // pattern = semitones above `root` (null = rest), 16 steps.
  tracks: [
    // { title: 'low tide',        bpm: 84,  root: 'A', tone: 'finger', src: '', pattern: [0,null,0,12,null,7,null,5, 3,null,3,null,7,10,null,5] },
    // { title: 'neon laundromat', bpm: 104, root: 'E', tone: 'pick',   src: '', pattern: [0,0,12,0, 7,null,5,null, 0,0,12,0, 10,null,7,5] },
    // { title: 'moth hours',      bpm: 70,  root: 'D', tone: 'synth',  src: '', pattern: [0,null,null,7, null,null,5,null, 3,null,null,0, null,null,-2,null] },
    // { title: 'slap shop',       bpm: 116, root: 'G', tone: 'pick',   src: '', pattern: [0,null,12,null, 0,7,null,10, 0,null,12,null, 5,7,10,null] },
  ],
  listen: [
    { label: 'bandcamp', href: '#' },
    { label: 'spotify', href: '#' },
    { label: 'youtube', href: '#' },
  ],

  // art: `src` empty = placeholder. Set src to e.g. 'img/rooftop.jpg'
  art: [
    { title: 'moonlit rooftop',    cat: 'illustration', year: 2026, src: '' },
    { title: 'cat with amp',       cat: 'illustration', year: 2026, src: '' },
    { title: 'low tide (cover)',   cat: 'cover art',    year: 2025, src: '' },
    { title: 'sketchbook p.12',    cat: 'sketch',       year: 2025, src: '' },
    { title: 'moth hours (cover)', cat: 'cover art',    year: 2025, src: '' },
    { title: 'bus stop study',     cat: 'sketch',       year: 2024, src: '' },
    { title: 'rain city',          cat: 'illustration', year: 2024, src: '' },
    { title: 'neon laundromat',    cat: 'cover art',    year: 2024, src: '' },
  ],

  // shows: replace the examples. An empty list shows a "no shows" note.
  shows: [
    { date: 'april 2027', venue: 'TBA', city: 'Hanoi', note: 'YRSK TRIBUTE', link: 'https://kodomare.com' },
  ],

  socials: [
    { label: 'discord', href: 'https://discord.com/users/972164507017310208' },
    { label: 'twitter / x', href: 'https://x.com/melpomeneyeong' },
  ],

  // the [+] folder page: other links
  links: [
    { icon: '✎', label: 'commission info', desc: 'prices, process, tos',     href: '#' },
    { icon: '☆', label: 'shop',            desc: 'prints, stickers, tabs',   href: '#' },
    { icon: '♡', label: 'support me',      desc: 'patreon / ko-fi',          href: '#' },
    { icon: '✉', label: 'newsletter',      desc: 'rare, small, nice updates', href: '#' },
    { icon: '☁', label: 'community chat',  desc: 'come hang out',            href: 'https://discord.gg/Cz2AgQm8z' },
  ],
};
