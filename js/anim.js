// Animations de WIYAO (GSAP, js/vendor/gsap.min.js) - WIYAO
// Partout sur le site, jamais en boucle :
// - au chargement : l'en-tête puis l'introduction de la page arrivent en cascade ;
// - au défilement : titres, cartes, listes, frises, colonnes du pied de page
//   entrent à l'écran (chacun à sa façon), les barres de progression se
//   remplissent, les numéros du parcours apparaissent ;
// - en 3D (2026-12-29, à la demande de l'utilisateur) : tout ce qui entre à
//   l'écran arrive en perspective, les cartes cliquables s'inclinent sous la
//   souris, l'introduction a de la profondeur, et le grand WIYAO du pied de
//   page se redresse au rythme du défilement ;
// - aux interactions : menus déroulants, panneau du menu « hamburger »,
//   accordéons (FAQ, fiches écoles), filtres, « Voir les N autres », questions
//   et résultats du test, résultats de recherche, cases cochées d'une roadmap,
//   changement de langue.
// Avec le réglage « réduire les animations », ou si GSAP ne se charge pas, tout
// reste affiché normalement : le contenu n'est masqué qu'au moment où
// l'animation est prête à le faire réapparaître.
(function () {
  "use strict";

  if (!window.gsap || !("IntersectionObserver" in window)) return;
  var gsap = window.gsap;
  var EASE = "power3.out";
  var PERSPECTIVE = 900;
  var CLEAR = "opacity,transform,transformOrigin,transition";

  // Éléments révélés au défilement. Le test d'orientation et la recherche
  // (contenus reconstruits à chaque réponse ou saisie) ont leur propre
  // animation plus bas.
  var UNITS = [
    "main .journey-step",
    "main .card",
    "main .eco-item",
    "main .timeline-item",
    "main .dates-row",
    "main .domain-primer-item",
    "main .faq-item",
    "main .about-section",
    "main #roadmap-detail .section",
    "main .contact-card",
    "main .filter-group",
    "main .eco-jump-nav",
    "main .domain-group-title",
    "main .domain-group-desc",
    "main .domain-group-toggle",
    "main .roadmap-category > h2",
    "main .roadmap-category > .category-desc",
    "main .eco-section > h2",
    "main .eco-section > p",
    "main .related-section > h2",
    ".footer-col",
    ".footer-copy",
    ".footer-legal-links li",
  ].join(", ");

  function each(list, fn) {
    Array.prototype.forEach.call(list, fn);
  }
  function filter(list, fn) {
    return Array.prototype.filter.call(list, fn);
  }
  function isShown(el) {
    return el.getClientRects().length > 0;
  }
  function inView(el) {
    var r = el.getBoundingClientRect();
    return r.bottom > 0 && r.top < window.innerHeight;
  }
  function outermost(list) {
    return list.filter(function (el) {
      return !list.some(function (other) {
        return other !== el && other.contains(el);
      });
    });
  }

  // Chaque famille d'éléments entre à sa façon, en perspective : les cartes
  // se relèvent depuis leur bord bas, les lignes pivotent comme une page, les
  // titres basculent. Le bord qui sert de charnière reste en place et l'autre
  // part vers le fond, jamais vers l'avant : rien ne déborde de l'écran.
  // Un bloc plus haut que la moitié de l'écran ne pivote pas (trop de texte
  // en mouvement), il monte seulement.
  function fromVars(el) {
    if (el.offsetHeight > window.innerHeight * 0.6) return { opacity: 0, y: 26 };
    if (el.matches("h2, .domain-group-title, .filter-group, .eco-jump-nav")) {
      return { opacity: 0, y: 24, rotationX: 60, transformOrigin: "50% 100%" };
    }
    if (el.matches(".timeline-item, .dates-row, .faq-item, .footer-legal-links li")) {
      return { opacity: 0, rotationY: 32, transformOrigin: "0% 50%" };
    }
    if (el.matches(".card, .eco-item, .journey-step, .domain-primer-item, .contact-card")) {
      return { opacity: 0, y: 50, z: -80, rotationX: 48, transformOrigin: "50% 100%" };
    }
    return { opacity: 0, y: 26, rotationX: 30, transformOrigin: "50% 100%" };
  }

  // État final commun à toutes les arrivées.
  function flat(extra) {
    var vars = { opacity: 1, x: 0, y: 0, z: 0, scale: 1, rotationX: 0, rotationY: 0, ease: EASE, clearProps: CLEAR, overwrite: "auto" };
    for (var k in extra) vars[k] = extra[k];
    return vars;
  }

  function cascade(targets, from, extra) {
    if (!targets.length) return null;
    var vars = flat({ duration: 0.5, stagger: 0.05 });
    for (var k in extra) vars[k] = extra[k];
    from.transformPerspective = PERSPECTIVE;
    return gsap.fromTo(targets, from, vars);
  }

  function init() {
    var mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", function () {
      var main = document.querySelector("main");
      if (!main) return;
      var footer = document.querySelector("footer.site-footer");
      var startedAt = Date.now();
      var observers = [];
      var cleanups = [];
      function listen(target, type, fn, opts) {
        target.addEventListener(type, fn, opts);
        cleanups.push(function () { target.removeEventListener(type, fn, opts); });
      }

      // Sur un réseau lent, les scripts arrivent plusieurs secondes après
      // l'affichage de la page : l'en-tête et l'introduction ont déjà été
      // lus. Les masquer pour les faire revenir les ferait clignoter
      // (constaté le 2026-11-10) : passé ce délai, ce qui est déjà à l'écran
      // reste tel quel, seul ce qui arrive au défilement est animé. Repère :
      // le premier affichage mesuré par le navigateur (first-contentful-
      // paint) ; sans cette mesure, l'heure depuis le début du chargement.
      var late = false;
      try {
        var types = window.PerformanceObserver && PerformanceObserver.supportedEntryTypes;
        if (types && types.indexOf("paint") !== -1) {
          var fcp = performance.getEntriesByName("first-contentful-paint")[0];
          late = !!fcp && performance.now() - fcp.startTime > 500;
        } else {
          late = performance.now() > 1500;
        }
      } catch (e) {}

      // 1. En-tête au chargement : logo, menus, langue, recherche, test.
      var head = late ? [] : filter(document.querySelectorAll(
        ".site-header-top > .brand, nav.site-nav > .nav-more, .header-actions .lang-switch, " +
        ".header-actions .nav-search-icon, .header-actions .header-cta, .header-actions .nav-burger"
      ), isShown);
      cascade(head, { opacity: 0, y: -16 }, { duration: 0.6, stagger: 0.05 });

      // 2. Introduction de la page (ce qui est à l'écran au chargement).
      var hero = main.querySelector(".hero");
      var introRoot = hero && isShown(hero) ? hero : Array.prototype.find.call(main.children, isShown);
      // Introduction en deux colonnes : les éléments du texte, puis le dessin.
      var introItems = introRoot ? Array.prototype.slice.call(introRoot.children) : [];
      if (introItems[0] && introItems[0].classList.contains("hero-text")) {
        introItems = Array.prototype.slice.call(introItems[0].children).concat(introItems.slice(1));
      }
      var intro = introRoot
        ? filter(introItems, function (el) {
            return isShown(el) && el.getBoundingClientRect().top < window.innerHeight;
          }).slice(0, 7)
        : [];
      function inIntro(el) {
        return intro.some(function (i) { return i === el || i.contains(el); });
      }
      if (!late) cascade(intro, { opacity: 0, y: 30, z: -60, rotationX: 45, transformOrigin: "50% 100%" }, { duration: 0.8, stagger: 0.09, delay: 0.15 });

      // 3. Révélations au défilement.
      var units = outermost(filter(document.querySelectorAll(UNITS), function (el) {
        if (!isShown(el) || el.classList.contains("sr-only")) return false;
        if (el.closest("#quiz-section, #quiz-results, #global-search-results")) return false;
        if (late && inView(el)) return false;
        return !inIntro(el);
      }));
      var pending = new Set(units);
      units.forEach(function (el) {
        // Seulement masqué en attendant : la perspective n'est posée qu'à
        // l'arrivée (sinon, une couche graphique par élément de la page).
        gsap.set(el, { opacity: 0, transition: "none" });
      });

      function reveal(batch, delay) {
        batch.forEach(function (el) { pending.delete(el); });
        var step = batch.length > 1 ? Math.min(0.08, 0.5 / (batch.length - 1)) : 0;
        var froms = batch.map(fromVars); // mesures d'abord, écritures ensuite
        batch.forEach(function (el, i) {
          froms[i].transformPerspective = PERSPECTIVE;
          gsap.fromTo(el, froms[i], flat({ duration: 0.85, delay: delay + i * step }));
        });
        // Numéros du parcours de l'accueil : petit rebond après la carte.
        batch.forEach(function (el, i) {
          var num = el.querySelector(".journey-step-number");
          if (num) {
            gsap.from(num, { rotationY: -180, scale: 0.5, opacity: 0, transformPerspective: 400, duration: 0.8, ease: "back.out(1.6)", delay: delay + 0.2 + i * step, clearProps: "opacity,transform" });
          }
        });
      }

      // Arrivée par lien (2026-11-12, à la demande de l'utilisateur) : un lien
      // du sommaire, le bouton « haut de page », une adresse avec #… ou le
      // retour en arrière font sauter la page vers une section, et l'on
      // « tombait » sur un titre pâle qui glissait et des cartes encore
      // invisibles. Le temps du saut, ce qui entre à l'écran s'affiche tout
      // de suite ; le défilement à la main reste animé.
      var jumping = false;
      var jumpIdle = 0;
      var jumpMax = 0;
      var jumpFrame = 0;
      function show(batch) {
        batch.forEach(function (el) {
          pending.delete(el);
          io.unobserve(el);
        });
        gsap.killTweensOf(batch);
        gsap.set(batch, { clearProps: CLEAR });
      }
      function showReached() {
        var vh = window.innerHeight;
        var batch = Array.from(pending).filter(function (el) {
          return isShown(el) && el.getBoundingClientRect().top < vh;
        });
        if (batch.length) show(batch);
      }
      function endJump() {
        if (jumping) showReached();
        jumping = false;
        window.clearTimeout(jumpIdle);
        window.clearTimeout(jumpMax);
      }
      function startJump() {
        jumping = true;
        window.clearTimeout(jumpIdle);
        window.clearTimeout(jumpMax);
        jumpIdle = window.setTimeout(endJump, 700); // cible déjà à l'écran : pas de défilement
        jumpMax = window.setTimeout(endJump, 4000); // le plus long des défilements doux
      }
      function onJumpScroll() {
        if (!jumping) return;
        window.clearTimeout(jumpIdle);
        jumpIdle = window.setTimeout(endJump, 250);
        if (!jumpFrame) {
          jumpFrame = window.requestAnimationFrame(function () {
            jumpFrame = 0;
            showReached();
          });
        }
      }
      function onJumpClick(e) {
        var el = e.target.closest && e.target.closest("a[href], .back-to-top");
        if (!el) return;
        if (el.classList.contains("back-to-top")) return startJump();
        if (el.hash && el.pathname === location.pathname && el.host === location.host) startJump();
      }

      var io = new IntersectionObserver(function (entries) {
        var batch = entries
          .filter(function (e) { return e.isIntersecting; })
          .map(function (e) { return e.target; })
          .sort(function (a, b) {
            return a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1;
          });
        if (!batch.length) return;
        if (jumping) return show(batch);
        batch.forEach(function (el) { io.unobserve(el); });
        // Ce qui est déjà à l'écran au chargement suit l'introduction.
        reveal(batch, Date.now() - startedAt < 400 ? 0.35 : 0);
      }, { rootMargin: "0px 0px -40px 0px" });
      units.forEach(function (el) { io.observe(el); });
      observers.push(io);

      listen(document, "click", onJumpClick, true);
      listen(window, "hashchange", startJump);
      listen(window, "popstate", startJump);
      listen(window, "scroll", onJumpScroll, { passive: true });
      cleanups.push(function () {
        window.clearTimeout(jumpIdle);
        window.clearTimeout(jumpMax);
        if (jumpFrame) window.cancelAnimationFrame(jumpFrame);
      });
      // Page ouverte sur une adresse avec #… (ecoles.html#ecole-…,
      // calendrier.html#calendrier-type) : même traitement.
      if (location.hash) startJump();

      // Filet de sécurité : pendant le défilement, tout ce qui est déjà à
      // l'écran (ou dépassé) s'affiche, même si l'observateur l'a manqué.
      var catchTimer = 0;
      function catchUp() {
        if (catchTimer || !pending.size) return;
        catchTimer = window.setTimeout(function () {
          catchTimer = 0;
          var vh = window.innerHeight;
          var batch = Array.from(pending).filter(function (el) {
            return isShown(el) && el.getBoundingClientRect().top < vh;
          });
          if (!batch.length) return;
          if (jumping) return show(batch);
          batch.forEach(function (el) { io.unobserve(el); });
          reveal(batch, 0);
        }, 200);
      }
      listen(window, "scroll", catchUp, { passive: true });
      cleanups.push(function () { window.clearTimeout(catchTimer); });

      // Barres de progression : elles se remplissent en entrant à l'écran.
      var fillIo = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (!e.isIntersecting) return;
          fillIo.unobserve(e.target);
          gsap.from(e.target, { scaleX: 0, transformOrigin: "0% 50%", duration: 1.1, ease: EASE, delay: 0.2, clearProps: "transform" });
        });
      });
      each(main.querySelectorAll(".progress-fill"), function (f) {
        if (isShown(f)) fillIo.observe(f);
      });
      observers.push(fillIo);

      // 4. Interactions.
      var wide = window.matchMedia("(min-width: 1080px)");

      // Menus déroulants : les liens arrivent en cascade à l'ouverture.
      each(document.querySelectorAll(".nav-more"), function (group) {
        var wasOpen = false;
        var mo = new MutationObserver(function () {
          var open = group.classList.contains("is-open");
          if (open && !wasOpen && wide.matches) {
            cascade(group.querySelectorAll(".nav-more-menu a"), { rotationX: -50, transformOrigin: "50% 0%" }, { duration: 0.26, stagger: 0.03 });
          }
          wasOpen = open;
        });
        mo.observe(group, { attributes: true, attributeFilter: ["class"] });
        observers.push(mo);
      });

      // Panneau du menu « hamburger » : il glisse, puis les groupes arrivent.
      var header = document.querySelector("header.site-header");
      var nav = document.querySelector("nav.site-nav");
      if (header && nav) {
        var menuWasOpen = false;
        var headerMo = new MutationObserver(function () {
          var open = header.classList.contains("is-menu-open");
          if (open && !menuWasOpen && !wide.matches) {
            gsap.fromTo(nav, { opacity: 0, y: -12 }, { opacity: 1, y: 0, duration: 0.35, ease: EASE, clearProps: "opacity,transform" });
            cascade(nav.querySelectorAll(".nav-more"), { opacity: 0, rotationX: -40, transformOrigin: "50% 0%" }, { duration: 0.4, stagger: 0.06, delay: 0.05 });
          }
          menuWasOpen = open;
        });
        headerMo.observe(header, { attributes: true, attributeFilter: ["class"] });
        observers.push(headerMo);
      }

      // Accordéons (FAQ, fiches écoles) : le contenu glisse à l'ouverture.
      listen(document, "toggle", function (event) {
        var d = event.target;
        if (!d || d.tagName !== "DETAILS" || !d.open || d.classList.contains("primer-fold")) return;
        cascade(filter(d.children, function (k) { return k.tagName !== "SUMMARY"; }), { opacity: 0, rotationX: -35, transformOrigin: "50% 0%" }, { duration: 0.4 });
      }, true);

      // Clics : cases d'une roadmap, langue, filtres, « Voir les N autres ».
      listen(document, "click", function (event) {
        var t = event.target.closest && event.target.closest(".check, .lang-btn, .domain-chip, .domain-group-toggle");
        if (!t) return;
        if (t.matches(".check")) {
          gsap.fromTo(t, { scale: 0.6 }, { scale: 1, duration: 0.45, ease: "back.out(3)", clearProps: "transform" });
          return;
        }
        if (t.matches(".lang-btn")) {
          gsap.fromTo([main, footer].filter(Boolean), { opacity: 0.35 }, { opacity: 1, duration: 0.45, ease: "power1.out", clearProps: "opacity" });
          return;
        }
        var scope = t.closest(".domain-group, section") || main;
        var expanding = t.matches(".domain-group-toggle");
        window.requestAnimationFrame(function () {
          window.requestAnimationFrame(function () {
            var cards = filter(scope.querySelectorAll(expanding ? ".card-extra" : ".card, .eco-item"), function (c) {
              return isShown(c) && inView(c) && !pending.has(c);
            }).slice(0, 24);
            cascade(cards, { opacity: 0, y: 18, rotationX: 35, transformOrigin: "50% 100%" }, { duration: 0.45, stagger: 0.03 });
          });
        });
      });

      // Contenus reconstruits : questions et résultats du test, recherche.
      function animateRebuilt(container, selector) {
        var raf = 0;
        function run() {
          raf = 0;
          var items = filter(container.querySelectorAll(selector), function (el) {
            return isShown(el) && inView(el);
          }).slice(0, 16);
          cascade(outermost(items), { opacity: 0, y: 16, rotationX: 40, transformOrigin: "50% 100%" }, { duration: 0.45, stagger: 0.05 });
          each(container.querySelectorAll(".progress-fill"), function (f) {
            if (isShown(f)) gsap.from(f, { scaleX: 0, transformOrigin: "0% 50%", duration: 1, ease: EASE, delay: 0.25, clearProps: "transform" });
          });
        }
        var mo = new MutationObserver(function () {
          if (!raf) raf = window.requestAnimationFrame(run);
        });
        mo.observe(container, { childList: true });
        observers.push(mo);
        return run;
      }
      var quizQuestion = document.getElementById("quiz-question");
      if (quizQuestion) animateRebuilt(quizQuestion, ".quiz-question-title, .quiz-option, .quiz-back")();
      var quizResults = document.getElementById("quiz-results");
      if (quizResults) animateRebuilt(quizResults, ":scope > *");
      var searchResults = document.getElementById("global-search-results");
      if (searchResults) animateRebuilt(searchResults, ".search-result")();

      // 5. Profondeur sous la souris (jamais au doigt).
      if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
        // Cartes cliquables : elles s'inclinent vers le curseur, et
        // s'enfoncent à l'appui. Les cartes non cliquables ne bougent pas.
        var tilted = null;
        var untilt = function () {
          if (!tilted) return;
          var card = tilted;
          tilted = null;
          gsap.to(card, { rotationX: 0, rotationY: 0, z: 0, scale: 1, duration: 0.45, ease: EASE, overwrite: true, clearProps: "transform,zIndex,position,transition" });
        };
        listen(document, "pointermove", function (e) {
          var card = e.target.closest && e.target.closest("main a.card");
          if (card !== tilted) untilt();
          if (!card || pending.has(card)) return;
          if (!tilted) {
            if (gsap.isTweening(card) && card.style.opacity) return; // encore en train d'arriver
            tilted = card;
            gsap.killTweensOf(card);
            gsap.set(card, { position: "relative", zIndex: 2, transition: "background-color 0.2s ease", transformPerspective: PERSPECTIVE });
          }
          var r = card.getBoundingClientRect();
          gsap.to(card, {
            rotationY: ((e.clientX - r.left) / r.width - 0.5) * 14,
            rotationX: (0.5 - (e.clientY - r.top) / r.height) * 12,
            z: 24,
            duration: 0.35, ease: "power2.out", overwrite: true,
          });
        }, { passive: true });
        listen(document.documentElement, "pointerleave", untilt);
        listen(window, "scroll", untilt, { passive: true });
        listen(document, "pointerdown", function () {
          if (tilted) gsap.to(tilted, { scale: 0.97, duration: 0.08, overwrite: false });
        });
        listen(document, "pointerup", function () {
          if (tilted) gsap.to(tilted, { scale: 1, duration: 0.2, overwrite: false });
        });

        // Introduction : ses éléments glissent à des vitesses différentes,
        // comme des plans plus ou moins proches. Le champ de la recherche,
        // où l'on écrit, reste fixe.
        if (hero && !hero.matches(".hero-compact")) {
          var planes = intro.filter(function (el) { return hero.contains(el); });
          listen(hero, "pointermove", function (e) {
            if (planes.some(function (el) { return el.style.opacity; })) return; // arrivée en cours
            var dx = e.clientX / window.innerWidth - 0.5;
            var dy = e.clientY / window.innerHeight - 0.5;
            planes.forEach(function (el, i) {
              var depth = 8 + i * 7;
              gsap.to(el, { x: dx * depth, y: dy * depth, duration: 0.6, ease: "power2.out", overwrite: "auto" });
            });
          }, { passive: true });
          listen(hero, "pointerleave", function () {
            gsap.to(planes, { x: 0, y: 0, duration: 0.6, ease: EASE, overwrite: "auto", clearProps: "transform" });
          });
        }
      }

      // 6. Grand WIYAO du pied de page : couché au départ, il se redresse au
      // rythme du défilement (angle lu par le CSS, --wm-tilt).
      if (footer) {
        var wordFrame = 0;
        var standUp = function () {
          wordFrame = 0;
          var hidden = footer.getBoundingClientRect().bottom - window.innerHeight;
          var t = Math.min(1, Math.max(0, hidden / (window.innerHeight * 0.45)));
          footer.style.setProperty("--wm-tilt", (t * 75).toFixed(1) + "deg");
        };
        listen(window, "scroll", function () {
          if (!wordFrame) wordFrame = window.requestAnimationFrame(standUp);
        }, { passive: true });
        listen(window, "resize", standUp);
        standUp();
        cleanups.push(function () {
          if (wordFrame) window.cancelAnimationFrame(wordFrame);
          footer.style.removeProperty("--wm-tilt");
        });
      }

      // Impression (ex. roadmap en PDF) : tout s'affiche, même ce qui
      // n'est pas encore passé à l'écran.
      function showAll() {
        observers.forEach(function (o) { o.disconnect(); });
        var rest = Array.from(pending);
        pending.clear();
        gsap.set(rest, { clearProps: CLEAR });
      }
      listen(window, "beforeprint", showAll);

      return function () {
        observers.forEach(function (o) { o.disconnect(); });
        cleanups.forEach(function (fn) { fn(); });
      };
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
