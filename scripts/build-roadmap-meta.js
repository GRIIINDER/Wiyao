#!/usr/bin/env node
"use strict";

/**
 * Métadonnées de partage des roadmaps (2026-12-11).
 *
 * `roadmap.html` est une seule page pour 89 roadmaps : les robots de
 * WhatsApp, Facebook, LinkedIn ou Slack ne lisent que son HTML, pas ce que
 * `app.js` y ajoute. Le Worker (worker/index.js) réécrit donc ses balises
 * (titre, description, og:*, twitter:*, canonique) d'après ce fichier.
 *
 * Ce script lit ROLES et SKILLS de js/data.js (seule source de vérité) et
 * écrit worker/roadmap-meta.json : { id: { t: titre, d: sous-titre } }, en
 * français (les robots ne choisissent pas de langue). Chaque roadmap doit avoir
 * son image de partage icons/og/roadmaps/<id>.png (node scripts/build-og-images.js
 * roadmaps) : le script échoue sinon, pour qu'une nouvelle roadmap n'arrive
 * jamais sans image.
 *
 * Usage :
 *   node scripts/build-roadmap-meta.js           réécrit worker/roadmap-meta.json
 *   node scripts/build-roadmap-meta.js --check   code de sortie 1 s'il n'est plus à jour
 * Aucune dépendance npm.
 */

const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = path.resolve(__dirname, "..");
const FILE = path.join(ROOT, "worker", "roadmap-meta.json");

function build() {
  const src = fs.readFileSync(path.join(ROOT, "js", "data.js"), "utf8");
  const ctx = {};
  vm.createContext(ctx);
  vm.runInContext(src + "\n;this.__all = Object.assign({}, ROLES, SKILLS);", ctx);
  const meta = {};
  for (const id of Object.keys(ctx.__all).sort()) {
    if (!/^[a-z0-9-]+$/.test(id)) {
      console.error("Identifiant de roadmap inattendu : " + id);
      process.exit(1);
    }
    const rm = ctx.__all[id];
    if (typeof rm.title !== "string" || !rm.title.trim()) {
      console.error("Roadmap sans titre : " + id);
      process.exit(1);
    }
    if (!fs.existsSync(path.join(ROOT, "icons", "og", "roadmaps", id + ".png"))) {
      console.error("Image de partage manquante pour la roadmap " + id + " : node scripts/build-og-images.js roadmaps/" + id);
      process.exit(1);
    }
    meta[id] = { t: rm.title.trim() };
    if (typeof rm.subtitle === "string" && rm.subtitle.trim()) meta[id].d = rm.subtitle.trim();
  }
  return JSON.stringify(meta, null, 1) + "\n";
}

const out = build();
const count = Object.keys(JSON.parse(out)).length;

if (process.argv.includes("--check")) {
  const current = fs.existsSync(FILE) ? fs.readFileSync(FILE, "utf8").replace(/\r\n/g, "\n") : "";
  if (current !== out) {
    console.error("worker/roadmap-meta.json n'est plus à jour : lancer node scripts/build-roadmap-meta.js puis committer le résultat.");
    process.exit(1);
  }
  console.log("worker/roadmap-meta.json à jour (" + count + " roadmaps).");
} else {
  fs.writeFileSync(FILE, out);
  console.log("worker/roadmap-meta.json écrit (" + count + " roadmaps).");
}
