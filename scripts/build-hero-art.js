#!/usr/bin/env node
/* Dessins des introductions (icons/hero/<rubrique>.svg), faits pour WIYAO :
   un ou une élève au trait, sur une forme de la couleur de la rubrique, qui
   tient un ordinateur, un dossier, un téléphone ou une lettre.
   Couleurs : les 4 du site et leurs nuances ; seule la peau a la sienne.
   Usage : node scripts/build-hero-art.js */
"use strict";
const fs = require("fs");
const path = require("path");

const INK = "#0b3a2c", GREEN = "#006a4e", YELLOW = "#ffce00", RED = "#d21034", WHITE = "#ffffff", PALE = "#fff4c2", SOFT = "#e8f3ee";

// Forme à bosses : un polygone de cercles qui se chevauchent.
function blob(cx, cy, rx, ry, r, n, turn) {
  let s = `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"/>`;
  for (let i = 0; i < n; i++) {
    const a = turn + (i * 2 * Math.PI) / n;
    s += `<circle cx="${(cx + rx * Math.cos(a)).toFixed(1)}" cy="${(cy + ry * Math.sin(a)).toFixed(1)}" r="${r}"/>`;
  }
  return s;
}

const HAIR = {
  // Chignon afro, bandeau de couleur.
  puff: (band) => ({
    back: `<path d="M206 178c-8-58 24-100 74-100s82 42 74 100c-2 22-10 34-18 40H224c-8-6-16-18-18-40z" fill="${INK}"/><circle cx="280" cy="62" r="46" fill="${INK}"/><circle cx="246" cy="76" r="26" fill="${INK}"/><circle cx="314" cy="76" r="26" fill="${INK}"/>`,
    front: `<path d="M219 172c2-46 26-70 61-70s59 24 61 70c-12-26-34-40-61-40s-49 14-61 40z" fill="${INK}"/><path d="M228 112c14-16 32-23 52-23s38 7 52 23" fill="none" stroke="${band}" stroke-width="12" stroke-linecap="round"/><circle cx="217" cy="212" r="7" fill="${YELLOW}" stroke="${INK}" stroke-width="3"/><circle cx="343" cy="212" r="7" fill="${YELLOW}" stroke="${INK}" stroke-width="3"/>`,
  }),
  // Cheveux courts, dégradé.
  short: () => ({
    back: "",
    front: `<path d="M216 176c-10-62 18-98 66-98 46 0 74 34 62 98-4-4-6-12-7-24-16-4-26-12-32-22-18 14-46 20-74 18-6 8-8 18-9 28z" fill="${INK}"/>`,
  }),
  // Longues tresses.
  braids: (band) => ({
    back: `<path d="M200 190c-10-68 24-116 80-116s90 48 80 116l10 120c1 14-24 16-28 2l-10-60H228l-10 60c-4 14-29 12-28-2z" fill="${INK}"/><g fill="none" stroke="${band}" stroke-width="7" stroke-linecap="round"><path d="M192 292l22 3M368 292l-22 3"/></g>`,
    front: `<path d="M218 180c0-50 24-80 62-80s62 30 62 80c-8-24-30-38-54-50-10 20-42 34-70 50z" fill="${INK}"/><path d="M288 130c-3-10-5-20-5-30" stroke="${SOFT}" stroke-width="2.5" fill="none" opacity=".5"/>`,
  }),
};

// Objet tenu devant soi (x de 176 à 384, y de 396 à 530).
const OBJECTS = {
  laptop: `<rect x="172" y="396" width="216" height="140" rx="12" fill="${GREEN}"/><path d="M262 446l-22 20 22 20M298 446l22 20-22 20" fill="none" stroke="${WHITE}" stroke-width="8"/>`,
  folder: `<path d="M178 404h74l14 16h116v118H178z" fill="${GREEN}"/><rect x="196" y="386" width="168" height="112" rx="6" fill="${WHITE}"/><path d="M214 412l8 8 14-16M214 446l8 8 14-16" fill="none" stroke="${GREEN}" stroke-width="6"/><path d="M252 414h92M252 448h70" stroke-width="6"/><path d="M178 474h204v64H178z" fill="${GREEN}"/>`,
  phone: `<rect x="224" y="378" width="112" height="168" rx="18" fill="${INK}"/><rect x="236" y="394" width="88" height="134" rx="6" fill="${WHITE}"/><path d="M248 408h44v24h-30l-8 9v-9h-6z" fill="${YELLOW}" stroke-width="3"/><path d="M312 450h-44v24h30l8 9v-9h6z" fill="${SOFT}" stroke-width="3"/><path d="M248 500h56" stroke-width="5"/>`,
  letter: `<rect x="172" y="398" width="216" height="138" rx="8" fill="${WHITE}"/><path d="M176 404l104 78 104-78M176 530l74-68M384 530l-74-68" fill="none"/><circle cx="280" cy="482" r="17" fill="${RED}"/>`,
};

function figure({ skin, hair, band, top, strap, object }) {
  const h = HAIR[hair](band);
  const wide = object !== "phone";
  const hx = wide ? 0 : 46; // mains rapprochées sur le téléphone
  return `<g stroke="${INK}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">
<g stroke="none" transform="translate(0 30)">${h.back}</g>
<path d="M150 620c-6-90-14-170 8-222 14-34 44-52 86-62h72c42 10 72 28 86 62 22 52 14 132 8 222z" fill="${top}"/>
<path d="M252 262v60c0 38 56 38 56 0v-60z" fill="${skin}"/>
<path d="M240 338c4 34 76 34 80 0l-12-8c-8 18-48 18-56 0z" fill="${top}"/>
<path d="M262 366l-3 34M298 366l3 34" stroke-width="4"/>
<path d="M214 346c-10 44-12 120-10 274h-30c-6-100-4-190 14-256zM346 346c10 44 12 120 10 274h30c6-100 4-190-14-256z" fill="${strap}"/>
<g transform="translate(0 30)">
<ellipse cx="217" cy="190" rx="11" ry="17" fill="${skin}"/><ellipse cx="343" cy="190" rx="11" ry="17" fill="${skin}"/>
<path d="M218 172c0-46 26-72 62-72s62 26 62 72c0 64-26 104-62 104s-62-40-62-104z" fill="${skin}"/>
<g stroke="none">${h.front}</g>
<path d="M238 170c7-6 17-6 24-1M298 169c7-5 17-5 24 1" fill="none" stroke-width="4.5"/>
<g fill="${INK}" stroke="none"><ellipse cx="251" cy="191" rx="6" ry="7.5"/><ellipse cx="309" cy="191" rx="6" ry="7.5"/></g>
<g fill="${WHITE}" stroke="none"><circle cx="253" cy="188" r="2"/><circle cx="311" cy="188" r="2"/></g>
<path d="M280 196c-3 9-7 15-7 19 0 4 4 6 9 5" fill="none" stroke-width="3.5"/>
<path d="M254 234c10 7 42 7 52 0-3 17-13 24-26 24s-23-7-26-24z" fill="${WHITE}" stroke-width="4"/>
</g>
${OBJECTS[object]}
<path d="M158 396c-34 40-48 88-38 122 6 20 26 26 48 18l${26 + hx}-14-10-34-${22 + hx} 4c2-22 10-44 24-62z" fill="${top}"/>
<path d="M402 396c34 40 48 88 38 122-6 20-26 26-48 18l-${26 + hx}-14 10-34 ${22 + hx} 4c-2-22-10-44-24-62z" fill="${top}"/>
<path d="M${186 + hx} 489c12-7 24-8 32-3 7 5 6 11 0 13 8 1 9 11 1 13 5 4 2 11-6 11-10 1-19 0-23-1z" fill="${skin}" stroke-width="4"/>
<path d="M${374 - hx} 489c-12-7-24-8-32-3-7 5-6 11 0 13-8 1-9 11-1 13-5 4-2 11 6 11 10 1 19 0 23-1z" fill="${skin}" stroke-width="4"/>
</g>`;
}

const ART = {
  parcours: { front: YELLOW, back: GREEN, skin: "#8a5533", hair: "puff", band: RED, top: WHITE, strap: RED, object: "laptop" },
  opportunites: { front: GREEN, back: YELLOW, skin: "#754526", hair: "short", top: WHITE, strap: YELLOW, object: "folder" },
  communaute: { front: YELLOW, back: RED, skin: "#8f5a38", hair: "braids", band: YELLOW, top: GREEN, strap: WHITE, object: "phone" },
  contact: { front: YELLOW, back: GREEN, skin: "#754526", hair: "short", top: RED, strap: WHITE, object: "letter" },
};

const dir = path.join(__dirname, "..", "icons", "hero");
fs.mkdirSync(dir, { recursive: true });
for (const [name, a] of Object.entries(ART)) {
  const shape = blob(280, 330, 150, 168, 104, 6, 0);
  const back = blob(280, 330, 150, 168, 104, 6, 0.42);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 620">
<defs><clipPath id="c"><path d="M0 0h560v545H0z"/>${shape}</clipPath></defs>
<g fill="${INK}" transform="translate(12 12)">${back}</g>
<g fill="${a.back}">${back}</g>
<g fill="${a.front}">${shape}</g>
<g clip-path="url(#c)">${figure(a)}</g>
</svg>
`;
  fs.writeFileSync(path.join(dir, name + ".svg"), svg);
  console.log(name, svg.length);
}
