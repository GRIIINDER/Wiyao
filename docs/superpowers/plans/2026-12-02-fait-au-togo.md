# « Fait au Togo » Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal :** ajouter à Témoignages une section « Fait au Togo » (réalisations publiées par des développeurs basés au Togo, chacune reliée à une roadmap), avec OpenMirror comme première carte, et permettre aux créateurs de proposer la leur.

**Architecture :** cartes statiques `.eco-item` dans `temoignages.html` (comme les portraits), textes FR/EN dans `js/i18n.js` ; nouveau type « Réalisation » dans le formulaire `proposer.html`, accepté par les deux fonctions d'envoi (Worker Cloudflare et fonction Vercel).

**Tech Stack :** HTML/CSS/JS sans build ; Worker Cloudflare (ESM) ; fonction Vercel (CommonJS) ; tests en Node 22 (fetch simulé) et en Chrome sans interface (scripts du scratchpad bâtis sur les 260 premières lignes de `scripts/check-layout.js`).

**Spec :** `docs/superpowers/specs/2026-12-02-fait-au-togo-design.md`

## Global Constraints

- Seulement le vérifiable sur la page publique : ce que fait la réalisation, son type, l'éditeur tel qu'affiché et sa ville. Aucun chiffre, aucune note, aucun avis, aucune coordonnée.
- Entrée : seulement les réalisations mises en avant par leurs créateurs ; retrait sur simple demande de l'auteur.
- Français et anglais pour tout texte ; tutoiement ; pas d'espace avant « : ? ! ; » en anglais ; `node --check js/i18n.js` après chaque édition.
- 4 couleurs, aucun emoji, titres sans saut de niveau (`h2` de section → `h3` de carte).
- Bump `?v=` de chaque fichier JS/CSS modifié sur toutes les pages qui le chargent, et `CACHE_NAME` de `sw.js`.
- Publication : push, puis publication depuis une copie propre du commit (`git archive`), puis vérification sur wiyao.app (procédure de CLAUDE.md, « Publication de secours »).

## Review Focus

1. Une proposition de type « Réalisation » refusée (400) par le Worker ou par la fonction Vercel → acceptée par les deux (tests de la tâche 1).
2. En anglais, des textes de la section restés en français → tout traduit sauf les noms propres (test de la tâche 3).
3. Un chiffre, un e-mail ou un numéro de téléphone qui s'échappe dans une carte → aucun (assertion de la tâche 3).
4. La recherche du site qui ne trouve pas « OpenMirror » → elle le trouve, dans la catégorie Témoignages (test de la tâche 3).
5. Débordement en largeur sur mobile ou bouton pause du bandeau recouvert après ajout du titre au bandeau → aucun (`scripts/check-layout.js`, tâche 4).

---

### Task 1 : accepter le type « Réalisation » côté serveur

**Files :**
- Modify : `worker/index.js:24` (`PROPOSAL_TYPES`)
- Modify : `api/contact.js:24` (`PROPOSAL_TYPES`)
- Test : `<scratchpad>/test_contact_types.mjs` (jetable, hors dépôt)

**Interfaces :**
- Produces : la valeur exacte `"Réalisation"` acceptée dans le champ `type` d'une proposition (utilisée par la tâche 2).

- [ ] **Step 1 : écrire le test qui échoue.** Pour chacune des deux fonctions : `RESEND_API_KEY`, `CONTACT_TO` définis, `globalThis.fetch` remplacé par une fonction qui renvoie `200 {id:"test"}` sans réseau. POST d'une proposition valide (`kind: "proposal"` ou champ équivalent lu par la fonction, `type: "Réalisation"`, `nom: "OpenMirror"`, `lien: "https://play.google.com/store/apps/details?id=com.openmirror.app"`, description non vide, en-tête `Origin: https://wiyao.app`) → attendu **200** ; même requête avec `type: "Inconnu"` → attendu **400**. Lire la forme exacte du corps attendu dans chaque fichier avant d'écrire le test.
- [ ] **Step 2 : lancer le test** : `node <scratchpad>/test_contact_types.mjs` → attendu : ÉCHEC sur « Réalisation » (400 au lieu de 200).
- [ ] **Step 3 : ajouter `"Réalisation"` à `PROPOSAL_TYPES`** dans les deux fichiers, à la même place (avant `"Autre ressource"`), listes identiques.
- [ ] **Step 4 : relancer le test** → attendu : 200 pour « Réalisation », 400 pour « Inconnu », dans les deux fonctions. Puis `node scripts/ci-security-hygiene.js` → `OK`.
- [ ] **Step 5 : commit** (`worker/index.js`, `api/contact.js`).

### Task 2 : nouveau type dans le formulaire « Proposer un contenu »

**Files :**
- Modify : `proposer.html:140-141` (liste `#proposal-type`)
- Modify : `js/i18n.js` (clé `proposer.form.type.project`, près des autres `proposer.form.type.*`)
- Test : `<scratchpad>/check_proposer.js` (Chrome sans interface)

**Interfaces :**
- Consumes : valeur `"Réalisation"` (tâche 1).

- [ ] **Step 1 : écrire le test qui échoue.** Sur `proposer.html`, en français puis en anglais : une `<option value="Réalisation">` existe dans `#proposal-type`, avant « Autre ressource » ; son texte vaut `Réalisation (application, site, outil publié)` en français et `Project (published app, website or tool)` en anglais. Avec `window.fetch` remplacé dans la page, remplir le formulaire avec ce type et l'envoyer : le JSON posté à `/api/contact` contient `"type":"Réalisation"`.
- [ ] **Step 2 : lancer le test** → attendu : ÉCHEC (option absente).
- [ ] **Step 3 : ajouter l'option** `<option value="Réalisation" data-i18n-key="proposer.form.type.project">Réalisation (application, site, outil publié)</option>` et la clé i18n avec les deux textes ci-dessus ; `node --check js/i18n.js`.
- [ ] **Step 4 : relancer le test** → attendu : SUCCÈS en FR et EN.
- [ ] **Step 5 : commit** (`proposer.html`, `js/i18n.js`).

### Task 3 : section « Fait au Togo » sur Témoignages, avec OpenMirror

**Files :**
- Modify : `temoignages.html` (nouvelle `<section class="eco-section" id="fait-au-togo">` juste après la section `#portraits` ; `<li>` du bandeau après `temoin.s3.h2`)
- Modify : `js/i18n.js` (clés `temoin.s4.*`)
- Test : `<scratchpad>/check_fait_au_togo.js` (Chrome sans interface)

**Interfaces :**
- Clés i18n : `temoin.s4.h2`, `temoin.s4.intro`, `temoin.s4.learn`, `temoin.s4.r1.p`, `temoin.s4.r1.meta`, `temoin.s4.r1.learn` ; le libellé « Source : » réutilise `temoignages.source` ; le nom « OpenMirror » n'a pas de clé (nom propre).

Textes fixés (FR / EN) :
- `temoin.s4.h2` : `Fait au Togo` / `Made in Togo`
- `temoin.s4.intro` : `Des applications, des sites et des outils publiés par des développeurs basés au Togo. Chacun s'apprend : la roadmap WIYAO qui y mène est indiquée. Tu as publié le tien ? <a href="proposer.html">Propose-le</a>. Une réalisation est retirée sur simple demande de son auteur.` / `Apps, websites and tools published by developers based in Togo. Each one can be learned: the WIYAO roadmap that leads there is shown. Published yours? <a href="proposer.html">Suggest it</a>. Any project is removed at its author's request.`
- `temoin.s4.learn` : `Ça s'apprend :` / `Learn it:`
- `temoin.s4.r1.p` : `Affiche en direct l'écran d'un téléphone sur un ordinateur, sans câble ni compte.` / `Shows a phone's screen live on a computer, with no cable and no account.`
- `temoin.s4.r1.meta` : `Application Android · PTOKE Studio, Lomé` / `Android app · PTOKE Studio, Lomé`
- `temoin.s4.r1.learn` : `roadmap Développement Mobile` / `Mobile Development roadmap`, lien `roadmap.html?id=mobile`
- Source : `https://play.google.com/store/apps/details?id=com.openmirror.app` (`target="_blank" rel="noopener"`, libellé « Fiche Google Play » / « Google Play listing », clé `temoin.s4.r1.source`)

- [ ] **Step 1 : écrire le test qui échoue.** En français puis en anglais, sur `temoignages.html` : la section `#fait-au-togo` existe et suit `#portraits` ; son `h2` vaut le texte fixé ; l'introduction contient un lien vers `proposer.html` ; une carte `.eco-item` a un `h3` « OpenMirror », la phrase, la ligne d'éditeur, un lien vers `roadmap.html?id=mobile` et un lien `target="_blank"` vers la fiche Google Play ; le texte de la carte ne contient **aucun chiffre** ni `@` ni `+228`/`+233` ; le bandeau contient le titre de la section ; aucun texte français dans la section en anglais (hors « OpenMirror », « PTOKE Studio », « Lomé »). Sur `recherche.html?q=OpenMirror` : au moins un résultat de catégorie Témoignages.
- [ ] **Step 2 : lancer le test** → attendu : ÉCHEC (section absente).
- [ ] **Step 3 : écrire la section et les clés**, en réutilisant `.eco-list` / `.eco-item` (aucune nouvelle classe CSS si le rendu convient ; sinon une règle minimale dans le bloc « Thème clair WIYAO ») ; `node --check js/i18n.js`.
- [ ] **Step 4 : relancer le test** → attendu : SUCCÈS ; capture mobile (375 px) de la section pour contrôle visuel.
- [ ] **Step 5 : commit** (`temoignages.html`, `js/i18n.js`).

### Task 4 : versions, contrôles, documentation et mise en ligne

**Files :**
- Modify : toutes les pages qui chargent `js/i18n.js` (`?v=`), `sw.js` (`CACHE_NAME`), `CLAUDE.md` (nouveau paragraphe « Fait au Togo » : règles d'entrée et de contenu, clés, procédure d'ajout d'une carte)

- [ ] **Step 1 : bump** `i18n.js?v=` sur les 20 pages et `CACHE_NAME` ; vérifier avec `grep` qu'aucune page n'est restée sur l'ancienne version.
- [ ] **Step 2 : contrôles** : `node scripts/check-layout.js` → `Mise en page OK` ; `node scripts/ci-security-hygiene.js` → `OK` ; `node scripts/build-sitemap.js --check` → à jour.
- [ ] **Step 3 : CLAUDE.md**, puis commit et push.
- [ ] **Step 4 : publier** depuis une copie propre du commit (procédure de CLAUDE.md) et **vérifier en ligne** : `https://wiyao.app/temoignages.html` contient `id="fait-au-togo"` et « OpenMirror » ; `https://wiyao.app/sw.js` porte le nouveau `CACHE_NAME` ; `https://wiyao.app/proposer.html` contient l'option « Réalisation » ; même contrôle sur `wiyao.vercel.app`.
