/**
 * icons.js
 * ------------------------------------------------------------------
 * A self-contained library of hand-drawn flat SVG icons and word
 * illustrations used throughout ABAKADA Kids. No emoji are used
 * anywhere in the app — every visual is a crafted vector graphic
 * so the app has a consistent, professional, child-friendly look.
 * ------------------------------------------------------------------
 */

const ICONS = {
  // ---------- Navigation / UI icons ----------
  home: `<svg viewBox="0 0 48 48"><path d="M6 24 L24 8 L42 24" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M11 21 V40 H37 V21" fill="currentColor" opacity="0.18"/><path d="M11 21 V40 H37 V21" fill="none" stroke="currentColor" stroke-width="4" stroke-linejoin="round"/><rect x="20" y="28" width="8" height="12" rx="1.5" fill="currentColor"/></svg>`,

  book: `<svg viewBox="0 0 48 48"><path d="M24 12 C19 8 11 8 6 10 V36 C11 34 19 34 24 38 C29 34 37 34 42 36 V10 C37 8 29 8 24 12 Z" fill="currentColor" opacity="0.16"/><path d="M24 12 C19 8 11 8 6 10 V36 C11 34 19 34 24 38 C29 34 37 34 42 36 V10 C37 8 29 8 24 12 Z" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linejoin="round"/><path d="M24 12 V38" fill="none" stroke="currentColor" stroke-width="3.2"/></svg>`,

  gamepad: `<svg viewBox="0 0 48 48"><rect x="5" y="16" width="38" height="20" rx="10" fill="currentColor" opacity="0.16"/><rect x="5" y="16" width="38" height="20" rx="10" fill="none" stroke="currentColor" stroke-width="3.2"/><path d="M14 22 V30 M10 26 H18" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><circle cx="30" cy="23" r="2.4" fill="currentColor"/><circle cx="35" cy="28" r="2.4" fill="currentColor"/></svg>`,

  quiz: `<svg viewBox="0 0 48 48"><rect x="9" y="6" width="30" height="36" rx="4" fill="currentColor" opacity="0.16"/><rect x="9" y="6" width="30" height="36" rx="4" fill="none" stroke="currentColor" stroke-width="3.2"/><path d="M18 18 q0 -5 6 -5 q6 0 6 5 q0 4 -4 5.5 q-2 1 -2 4" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/><circle cx="24" cy="33" r="2.3" fill="currentColor"/></svg>`,

  star: `<svg viewBox="0 0 48 48"><path d="M24 5 L29.5 18 L43.5 19.3 L32.7 28.3 L36 42 L24 34.2 L12 42 L15.3 28.3 L4.5 19.3 L18.5 18 Z" fill="currentColor" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/></svg>`,

  starOutline: `<svg viewBox="0 0 48 48"><path d="M24 5 L29.5 18 L43.5 19.3 L32.7 28.3 L36 42 L24 34.2 L12 42 L15.3 28.3 L4.5 19.3 L18.5 18 Z" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/></svg>`,

  gear: `<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="8" fill="currentColor" opacity="0.16"/><circle cx="24" cy="24" r="8" fill="none" stroke="currentColor" stroke-width="3.2"/><path d="M24 4 V10 M24 38 V44 M44 24 H38 M10 24 H4 M37.6 10.4 L33.4 14.6 M14.6 33.4 L10.4 37.6 M37.6 37.6 L33.4 33.4 M14.6 14.6 L10.4 10.4" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/></svg>`,

  speaker: `<svg viewBox="0 0 48 48"><path d="M6 18 H14 L24 9 V39 L14 30 H6 Z" fill="currentColor"/><path d="M31 16 a12 12 0 0 1 0 16" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"/><path d="M36 11 a19 19 0 0 1 0 26" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" opacity="0.7"/></svg>`,

  speakerMute: `<svg viewBox="0 0 48 48"><path d="M6 18 H14 L24 9 V39 L14 30 H6 Z" fill="currentColor"/><path d="M32 17 L42 27 M42 17 L32 27" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"/></svg>`,

  mic: `<svg viewBox="0 0 48 48"><rect x="18" y="6" width="12" height="22" rx="6" fill="currentColor"/><path d="M12 22 v3 a12 12 0 0 0 24 0 v-3" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"/><path d="M24 37 V44 M17 44 H31" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"/></svg>`,

  micFilled: `<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="22" fill="currentColor" opacity="0.14"/><rect x="18" y="8" width="12" height="20" rx="6" fill="currentColor"/><path d="M13 22 v2 a11 11 0 0 0 22 0 v-2" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/><path d="M24 35 V40" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/></svg>`,

  upload: `<svg viewBox="0 0 48 48"><path d="M24 6 L33 16 H27 V30 H21 V16 H15 Z" fill="currentColor"/><path d="M8 34 V40 H40 V34" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`,

  camera: `<svg viewBox="0 0 48 48"><path d="M6 16 H16 L19 11 H29 L32 16 H42 V38 H6 Z" fill="currentColor" opacity="0.16"/><path d="M6 16 H16 L19 11 H29 L32 16 H42 V38 H6 Z" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linejoin="round"/><circle cx="24" cy="27" r="7.5" fill="none" stroke="currentColor" stroke-width="3.2"/></svg>`,

  play: `<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="21" fill="currentColor" opacity="0.14"/><path d="M18 13 L36 24 L18 35 Z" fill="currentColor"/></svg>`,

  pause: `<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="21" fill="currentColor" opacity="0.14"/><rect x="16" y="13" width="6" height="22" rx="2" fill="currentColor"/><rect x="26" y="13" width="6" height="22" rx="2" fill="currentColor"/></svg>`,

  check: `<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="21" fill="currentColor" opacity="0.15"/><path d="M14 25 L21 32 L35 16" fill="none" stroke="currentColor" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,

  close: `<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="21" fill="currentColor" opacity="0.15"/><path d="M16 16 L32 32 M32 16 L16 32" stroke="currentColor" stroke-width="4.2" stroke-linecap="round"/></svg>`,

  arrowLeft: `<svg viewBox="0 0 48 48"><path d="M28 12 L16 24 L28 36" fill="none" stroke="currentColor" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`,

  arrowRight: `<svg viewBox="0 0 48 48"><path d="M20 12 L32 24 L20 36" fill="none" stroke="currentColor" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`,

  trash: `<svg viewBox="0 0 48 48"><path d="M10 14 H38 M18 14 V9 H30 V14 M13 14 L15 40 H33 L35 14" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,

  reset: `<svg viewBox="0 0 48 48"><path d="M40 24 A16 16 0 1 1 33 11" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round"/><path d="M33 4 L34 13 L25 12 Z" fill="currentColor"/></svg>`,

  trophy: `<svg viewBox="0 0 48 48"><path d="M15 8 H33 V20 A9 9 0 0 1 15 20 Z" fill="currentColor" opacity="0.18"/><path d="M15 8 H33 V20 A9 9 0 0 1 15 20 Z" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linejoin="round"/><path d="M15 10 H8 A7 7 0 0 0 15 19 M33 10 H40 A7 7 0 0 1 33 19" fill="none" stroke="currentColor" stroke-width="3"/><path d="M24 29 V35" stroke="currentColor" stroke-width="3.2"/><path d="M16 42 H32 L30 35 H18 Z" fill="currentColor" opacity="0.4"/></svg>`,

  clock: `<svg viewBox="0 0 48 48"><circle cx="24" cy="25" r="18" fill="currentColor" opacity="0.14"/><circle cx="24" cy="25" r="18" fill="none" stroke="currentColor" stroke-width="3.2"/><path d="M24 15 V25 L31 30" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/><rect x="20" y="4" width="8" height="4" rx="2" fill="currentColor"/></svg>`,

  heart: `<svg viewBox="0 0 48 48"><path d="M24 40 C10 30 4 22 4 15 A9 9 0 0 1 21 10 L24 13 L27 10 A9 9 0 0 1 44 15 C44 22 38 30 24 40 Z" fill="currentColor"/></svg>`,

  bubble: `<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="19" fill="currentColor" opacity="0.2"/><circle cx="24" cy="24" r="19" fill="none" stroke="currentColor" stroke-width="2.6"/><circle cx="17" cy="17" r="4" fill="#fff" opacity="0.7"/></svg>`,

  cards: `<svg viewBox="0 0 48 48"><rect x="6" y="10" width="16" height="22" rx="3" fill="currentColor" opacity="0.18"/><rect x="6" y="10" width="16" height="22" rx="3" fill="none" stroke="currentColor" stroke-width="3"/><rect x="26" y="16" width="16" height="22" rx="3" fill="currentColor" opacity="0.3"/><rect x="26" y="16" width="16" height="22" rx="3" fill="none" stroke="currentColor" stroke-width="3"/></svg>`,

  puzzle: `<svg viewBox="0 0 48 48"><path d="M8 8 H20 A4 4 0 0 1 20 16 A4 4 0 0 0 20 24 H8 Z" fill="currentColor" opacity="0.2"/><path d="M8 8 H20 V16 H8 Z M20 16 H32 V8 H20" fill="none" stroke="currentColor" stroke-width="2"/></svg>`,

  ear: `<svg viewBox="0 0 48 48"><path d="M20 10 A12 12 0 0 1 30 24 A8 8 0 0 1 22 32" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"/><path d="M22 32 A4 4 0 0 0 26 36 H30" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"/><path d="M20 10 A9 9 0 0 0 14 20 V26" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"/></svg>`,

  medal: `<svg viewBox="0 0 48 48"><path d="M15 6 L21 20 L13 20 Z M33 6 L27 20 L35 20 Z" fill="currentColor" opacity="0.5"/><circle cx="24" cy="28" r="14" fill="currentColor" opacity="0.16"/><circle cx="24" cy="28" r="14" fill="none" stroke="currentColor" stroke-width="3.2"/><path d="M20 27 L23 30 L29 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`,

  pencil: `<svg viewBox="0 0 48 48"><path d="M9 39 L11 30 L30 11 L37 18 L18 37 Z" fill="currentColor" opacity="0.18"/><path d="M9 39 L11 30 L30 11 L37 18 L18 37 Z" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/><path d="M25 16 L32 23" stroke="currentColor" stroke-width="3"/></svg>`,

  info: `<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="19" fill="currentColor" opacity="0.14"/><circle cx="24" cy="24" r="19" fill="none" stroke="currentColor" stroke-width="3"/><circle cx="24" cy="16" r="2.4" fill="currentColor"/><path d="M24 22 V33" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"/></svg>`,

  lock: `<svg viewBox="0 0 48 48"><rect x="12" y="21" width="24" height="18" rx="3" fill="currentColor" opacity="0.16"/><rect x="12" y="21" width="24" height="18" rx="3" fill="none" stroke="currentColor" stroke-width="3.2"/><path d="M17 21 V15 A7 7 0 0 1 31 15 V21" fill="none" stroke="currentColor" stroke-width="3.2"/><circle cx="24" cy="29" r="2.6" fill="currentColor"/></svg>`,

  volumeSettings: `<svg viewBox="0 0 48 48"><rect x="6" y="18" width="36" height="12" rx="6" fill="currentColor" opacity="0.15"/><rect x="6" y="18" width="36" height="12" rx="6" fill="none" stroke="currentColor" stroke-width="3"/><circle cx="26" cy="24" r="7" fill="currentColor"/></svg>`,

  refresh: `<svg viewBox="0 0 48 48"><path d="M8 24 A16 16 0 0 1 24 8 A16 16 0 0 1 39 18 M40 24 A16 16 0 0 1 24 40 A16 16 0 0 1 9 30" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"/><path d="M39 9 V18 H30 M9 39 V30 H18" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`,

  download: `<svg viewBox="0 0 48 48"><path d="M24 6 V30 M14 20 L24 32 L34 20" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M6 32 V40 H42 V32" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M16 36 H32" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/></svg>`,
};

/**
 * Word illustrations — one friendly flat-vector picture per ABAKADA
 * example word. Consistent 0 0 200 200 canvas, soft rounded shapes,
 * two-to-three tone palettes. These act as default artwork; a parent
 * or teacher can replace any of them from Settings > Media Manager.
 */
const ILLUSTRATIONS = {
  aso: `<svg viewBox="0 0 200 200"><circle cx="100" cy="100" r="96" fill="#FFF3E0"/><ellipse cx="100" cy="130" rx="55" ry="38" fill="#D9A066"/><circle cx="100" cy="88" r="42" fill="#E7B57F"/><path d="M64 60 Q50 20 72 50 Z" fill="#C98A55"/><path d="M136 60 Q150 20 128 50 Z" fill="#C98A55"/><circle cx="86" cy="90" r="6" fill="#4A2C17"/><circle cx="114" cy="90" r="6" fill="#4A2C17"/><ellipse cx="100" cy="105" rx="10" ry="7" fill="#4A2C17"/><path d="M85 118 Q100 128 115 118" stroke="#4A2C17" stroke-width="3" fill="none" stroke-linecap="round"/><ellipse cx="150" cy="120" rx="16" ry="8" fill="#D9A066" transform="rotate(30 150 120)"/></svg>`,

  bola: `<svg viewBox="0 0 200 200"><circle cx="100" cy="100" r="96" fill="#E3FAFC"/><circle cx="100" cy="105" r="62" fill="#FFFFFF" stroke="#333" stroke-width="4"/><path d="M100 43 V167 M38 105 H162" stroke="#333" stroke-width="3"/><path d="M55 60 Q100 105 55 150 M145 60 Q100 105 145 150" stroke="#333" stroke-width="3" fill="none"/><circle cx="70" cy="75" r="10" fill="#FF6B6B"/><circle cx="130" cy="135" r="10" fill="#4DABF7"/><circle cx="130" cy="75" r="10" fill="#FFD43B"/></svg>`,

  kalabaw: `<svg viewBox="0 0 200 200"><circle cx="100" cy="100" r="96" fill="#EAF7E0"/><ellipse cx="105" cy="130" rx="60" ry="40" fill="#6B7280"/><circle cx="80" cy="95" r="40" fill="#7C8794"/><path d="M45 60 Q30 40 50 75 M115 60 Q130 40 110 75" stroke="#4B5563" stroke-width="8" fill="none" stroke-linecap="round"/><circle cx="68" cy="95" r="5" fill="#1F2937"/><circle cx="92" cy="95" r="5" fill="#1F2937"/><ellipse cx="78" cy="112" rx="12" ry="7" fill="#374151"/></svg>`,

  damit: `<svg viewBox="0 0 200 200"><circle cx="100" cy="100" r="96" fill="#FFF0F6"/><path d="M75 45 L100 65 L125 45 L150 70 L132 90 L122 82 V155 H78 V82 L68 90 L50 70 Z" fill="#F783AC"/><path d="M75 45 L100 65 L125 45" fill="none" stroke="#C2255C" stroke-width="4" stroke-linejoin="round"/><circle cx="100" cy="100" r="4" fill="#fff"/><circle cx="100" cy="118" r="4" fill="#fff"/></svg>`,

  elepante: `<svg viewBox="0 0 200 200"><circle cx="100" cy="100" r="96" fill="#EFF3FF"/><ellipse cx="105" cy="110" rx="58" ry="46" fill="#A5B4C3"/><circle cx="70" cy="85" r="8" fill="#374151"/><path d="M60 100 Q45 140 65 165 Q75 150 68 125" fill="#A5B4C3" stroke="#8394A3" stroke-width="3"/><ellipse cx="140" cy="95" rx="22" ry="26" fill="#8394A3"/><ellipse cx="52" cy="95" rx="20" ry="24" fill="#8394A3"/></svg>`,

  gatas: `<svg viewBox="0 0 200 200"><circle cx="100" cy="100" r="96" fill="#E7FBFA"/><path d="M78 40 H122 V60 L138 85 V160 H62 V85 L78 60 Z" fill="#FFFFFF" stroke="#4FD1C5" stroke-width="4" stroke-linejoin="round"/><rect x="70" y="105" width="60" height="35" fill="#4FD1C5" opacity="0.3"/><path d="M78 40 H122 V60 H78 Z" fill="#4FD1C5"/></svg>`,

  halaman: `<svg viewBox="0 0 200 200"><circle cx="100" cy="100" r="96" fill="#F0FBEA"/><path d="M75 165 H125 L120 120 H80 Z" fill="#D9A066"/><path d="M100 120 V60" stroke="#2F9E44" stroke-width="6" stroke-linecap="round"/><path d="M100 90 Q60 80 65 45 Q100 55 100 90" fill="#51CF66"/><path d="M100 75 Q140 65 138 35 Q100 45 100 75" fill="#40C057"/></svg>`,

  ibon: `<svg viewBox="0 0 200 200"><circle cx="100" cy="100" r="96" fill="#F1F0FF"/><ellipse cx="105" cy="115" rx="45" ry="35" fill="#748FFC"/><circle cx="145" cy="90" r="22" fill="#748FFC"/><path d="M165 90 L182 84 L165 100 Z" fill="#FFD43B"/><circle cx="152" cy="84" r="3.5" fill="#1E1E2F"/><path d="M60 120 Q30 110 40 140 Q60 140 65 125" fill="#5C7CFA"/><path d="M100 145 Q95 165 80 168 M115 145 Q120 165 135 168" stroke="#5C7CFA" stroke-width="5" fill="none" stroke-linecap="round"/></svg>`,

  leon: `<svg viewBox="0 0 200 200"><circle cx="100" cy="100" r="96" fill="#FFF7E0"/><circle cx="100" cy="100" r="55" fill="#F59F00"/><circle cx="100" cy="100" r="34" fill="#FFD8A8"/><circle cx="88" cy="96" r="4.5" fill="#4A2C17"/><circle cx="112" cy="96" r="4.5" fill="#4A2C17"/><ellipse cx="100" cy="108" rx="7" ry="5" fill="#4A2C17"/><path d="M88 118 Q100 126 112 118" stroke="#4A2C17" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`,

  mansanas: `<svg viewBox="0 0 200 200"><circle cx="100" cy="100" r="96" fill="#FFF0F6"/><path d="M100 70 C60 70 55 130 80 155 C90 165 110 165 120 155 C145 130 140 70 100 70 Z" fill="#FA5252"/><path d="M100 70 Q95 50 78 45" stroke="#2F9E44" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M100 55 Q120 45 130 58 Q112 62 100 55" fill="#51CF66"/><ellipse cx="82" cy="100" rx="10" ry="16" fill="#FF8787" opacity="0.6"/></svg>`,

  niyog: `<svg viewBox="0 0 200 200"><circle cx="100" cy="100" r="96" fill="#EFFBF0"/><rect x="92" y="90" width="16" height="75" rx="4" fill="#C08552"/><path d="M100 92 Q60 60 40 75 Q65 100 100 92 M100 92 Q140 60 160 75 Q135 100 100 92 M100 92 Q75 45 60 30 Q90 55 100 92 M100 92 Q125 45 140 30 Q110 55 100 92" fill="#40C057"/><circle cx="90" cy="100" r="14" fill="#8B5A2B"/><circle cx="112" cy="100" r="14" fill="#8B5A2B"/></svg>`,

  ngipin: `<svg viewBox="0 0 200 200"><circle cx="100" cy="100" r="96" fill="#FFF5F5"/><path d="M55 70 Q100 50 145 70 Q150 120 130 150 Q120 130 110 130 Q105 150 92 150 Q88 130 78 130 Q70 148 58 148 Q50 120 55 70 Z" fill="#FFFFFF" stroke="#FFB3B3" stroke-width="3" stroke-linejoin="round"/><path d="M78 70 V120 M100 68 V132 M122 70 V120" stroke="#FFD9D9" stroke-width="2"/></svg>`,

  orasan: `<svg viewBox="0 0 200 200"><circle cx="100" cy="100" r="96" fill="#F1F8FF"/><circle cx="100" cy="105" r="60" fill="#FFFFFF" stroke="#4DABF7" stroke-width="6"/><circle cx="100" cy="45" r="6" fill="#4DABF7"/><path d="M100 105 L100 70 M100 105 L128 118" stroke="#1C7ED6" stroke-width="5" stroke-linecap="round"/><circle cx="100" cy="105" r="5" fill="#1C7ED6"/><circle cx="70" cy="105" r="3" fill="#4DABF7"/><circle cx="130" cy="105" r="3" fill="#4DABF7"/><circle cx="100" cy="150" r="3" fill="#4DABF7"/></svg>`,

  pusa: `<svg viewBox="0 0 200 200"><circle cx="100" cy="100" r="96" fill="#FFF9E5"/><path d="M65 55 L80 90 L55 90 Z M135 55 L120 90 L145 90 Z" fill="#FFA94D"/><circle cx="100" cy="105" r="48" fill="#FFB366"/><circle cx="82" cy="100" r="5" fill="#4A2C17"/><circle cx="118" cy="100" r="5" fill="#4A2C17"/><ellipse cx="100" cy="112" rx="6" ry="4" fill="#4A2C17"/><path d="M40 108 H70 M40 118 H68 M130 108 H160 M132 118 H160" stroke="#4A2C17" stroke-width="2" stroke-linecap="round"/><path d="M88 122 Q100 130 112 122" stroke="#4A2C17" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`,

  radyo: `<svg viewBox="0 0 200 200"><circle cx="100" cy="100" r="96" fill="#EFFCF3"/><rect x="45" y="85" width="110" height="65" rx="10" fill="#69DB7C" stroke="#2F9E44" stroke-width="4"/><circle cx="75" cy="118" r="18" fill="#FFFFFF" stroke="#2F9E44" stroke-width="3"/><rect x="110" y="100" width="30" height="8" rx="3" fill="#2F9E44"/><rect x="110" y="114" width="30" height="8" rx="3" fill="#2F9E44"/><path d="M60 85 L60 60 M140 85 L140 55" stroke="#2F9E44" stroke-width="5" stroke-linecap="round"/></svg>`,

  saging: `<svg viewBox="0 0 200 200"><circle cx="100" cy="100" r="96" fill="#FFFDE7"/><path d="M60 150 Q40 100 75 60 Q95 40 120 45 Q100 60 90 90 Q80 120 100 150 Q80 160 60 150 Z" fill="#FFD43B" stroke="#F5B700" stroke-width="3"/><path d="M120 45 Q135 42 140 52 Q128 55 120 45 Z" fill="#8B5A2B"/></svg>`,

  tubig: `<svg viewBox="0 0 200 200"><circle cx="100" cy="100" r="96" fill="#E6FCFF"/><path d="M70 70 H130 L124 155 H76 Z" fill="#FFFFFF" stroke="#22B8CF" stroke-width="4" stroke-linejoin="round"/><path d="M76 115 H124 L120 155 H80 Z" fill="#66D9E8"/><path d="M100 30 C85 55 78 68 78 80 A22 22 0 0 0 122 80 C122 68 115 55 100 30 Z" fill="#3BC9DB" stroke="#1098AD" stroke-width="3"/></svg>`,

  uwak: `<svg viewBox="0 0 200 200"><circle cx="100" cy="100" r="96" fill="#F3F0FF"/><ellipse cx="100" cy="115" rx="48" ry="38" fill="#343A40"/><circle cx="135" cy="90" r="24" fill="#343A40"/><path d="M158 90 L176 85 L160 98 Z" fill="#FAB005"/><circle cx="142" cy="84" r="3.5" fill="#fff"/><path d="M55 120 Q30 110 40 138 Q58 138 62 124" fill="#212529"/></svg>`,

  watawat: `<svg viewBox="0 0 200 200"><circle cx="100" cy="100" r="96" fill="#F5F3FF"/><rect x="70" y="35" width="8" height="130" rx="3" fill="#8B5A2B"/><path d="M78 45 L150 45 L120 70 L150 95 L78 95 Z" fill="#0074D9" stroke="#0056A6" stroke-width="2"/><path d="M78 95 L150 95 L120 120 L150 145 L78 145 Z" fill="#FF4136" stroke="#C62E28" stroke-width="2"/><path d="M78 45 L78 145 L108 95 Z" fill="#FFFFFF" stroke="#DDD" stroke-width="1.5"/><circle cx="88" cy="95" r="7" fill="#FFDC00"/></svg>`,

  yelo: `<svg viewBox="0 0 200 200"><circle cx="100" cy="100" r="96" fill="#E8FBFF"/><path d="M70 60 H130 L150 90 V130 L130 155 H70 L50 130 V90 Z" fill="#B2ECF6" stroke="#3BC9DB" stroke-width="4" stroke-linejoin="round"/><path d="M70 60 L50 90 M130 60 L150 90 M70 155 L50 130 M130 155 L150 130" stroke="#FFFFFF" stroke-width="3" opacity="0.8"/></svg>`,

  // Generic fallback illustration used for anything without custom art
  generic: `<svg viewBox="0 0 200 200"><circle cx="100" cy="100" r="96" fill="#F1F3F5"/><circle cx="100" cy="90" r="34" fill="#CED4DA"/><path d="M55 165 Q100 120 145 165 Z" fill="#CED4DA"/><circle cx="88" cy="86" r="5" fill="#868E96"/><circle cx="112" cy="86" r="5" fill="#868E96"/><path d="M88 104 Q100 112 112 104" stroke="#868E96" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`,
};

/**
 * Returns an inline <svg> string for a given UI icon name.
 */
function getIcon(name) {
  return ICONS[name] || ICONS.info;
}

/**
 * Returns an inline <svg> illustration for a given word-icon key,
 * falling back to the generic illustration if not found.
 */
function getIllustration(key) {
  return ILLUSTRATIONS[key] || ILLUSTRATIONS.generic;
}
