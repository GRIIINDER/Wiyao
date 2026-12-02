# « Fait au Togo » : réalisations de développeurs togolais (conception courte)

Date : 2026-12-02. Statut : à valider par l'utilisateur.

## Intention

Qu'un bachelier qui parcourt la section se dise « moi aussi, je peux le faire ».
On lui montre des choses concrètes que des développeurs d'ici ont publiées, et
pour chacune, la roadmap WIYAO qui enseigne de quoi en faire autant.
Point de départ : le post LinkedIn d'OpenMirror (application Android publiée
depuis Lomé).

## Objectifs, non-objectifs, anti-objectifs

- Objectif : montrer des réalisations réelles et récentes, publiées par des
  développeurs basés au Togo, et relier chacune à une roadmap.
- Non-objectif : raconter le parcours des créateurs (choix de l'utilisateur :
  le produit seulement), classer ou noter les réalisations.
- Anti-objectifs : devenir de la publicité gratuite ; publier des chiffres de
  réussite (téléchargements, utilisateurs, chiffre d'affaires) ; publier des
  coordonnées personnelles ; choisir nous-mêmes qui mérite d'y figurer.

## Contraintes

- Seulement le vérifiable, sur la page publique de la réalisation (fiche de
  magasin d'applications, site) : ce qu'elle fait, son type, l'éditeur tel
  qu'il s'y affiche et sa ville s'il l'indique. Aucun chiffre, aucune note,
  aucun avis, aucune coordonnée.
- Entrée : seulement les réalisations que leurs créateurs mettent eux-mêmes en
  avant (formulaire « Proposer un contenu », ou annonce publique de l'auteur,
  comme le post d'OpenMirror). Pas de recherche active de notre part, donc pas
  de prise de contact. Retrait sur simple demande de l'auteur.
- Règles habituelles de WIYAO : français et anglais, 4 couleurs, une
  information sur une seule page, textes rédigés avec nos mots.

## Approches

1. **Retenue** : cartes écrites dans `temoignages.html`, comme les portraits de
   « Ils l'ont fait » (bloc `.eco-item`, textes dans `js/i18n.js`). La
   recherche du site lit déjà les `.eco-item` de Témoignages, la vérification
   quotidienne des liens surveille les liens de source, aucun script en plus.
   Ajouter une réalisation = modifier la page et les traductions (fait en
   session, après vérification).
2. Liste de données à part affichée par un script : utile seulement pour des
   dizaines d'entrées à trier ; plus de code, et la recherche ne la verrait pas
   sans travail supplémentaire.
3. Page dédiée « Fait au Togo » : écartée, la section vit sur Témoignages et une
   page de plus dans le menu ne se justifie pas pour quelques cartes.

## Décisions

- Place : nouvelle section de `temoignages.html`, juste après « Ils l'ont
  fait » ; titre « Fait au Togo » / « Made in Togo » (proposition, voir plus
  bas) ; son titre entre aussi dans le bandeau défilant de la page, qui reprend
  déjà les titres de section.
- Introduction de la section (une ou deux phrases) : ce que montre la section,
  que chaque réalisation s'apprend avec une roadmap, comment proposer la sienne
  (lien vers « Proposer un contenu ») et que le retrait se fait sur demande.
- Une carte : nom ; ce qu'elle fait en une phrase ; type (application Android,
  site web, outil…) ; « éditeur, ville » tels qu'affichés publiquement ;
  « Ça s'apprend : » lien vers la roadmap la plus proche ; « Source : » lien
  vers la page publique.
- Formulaire « Proposer un contenu » : nouveau type « Réalisation (application,
  site, outil publié) », pour que les créateurs sachent qu'ils peuvent proposer
  la leur.
- Première carte : OpenMirror (fiche Google Play vérifiée le 2026-12-01 :
  affiche l'écran d'un téléphone sur un ordinateur, sans câble ; application
  Android ; éditeur PTOKE Studio, Lomé), reliée à la roadmap Développement
  Mobile (`roadmap.html?id=mobile`). Ni téléchargements, ni note, ni chiffre du
  post.

## Laissé au constructeur

- Les textes exacts (introduction, phrase de chaque carte) et leurs clés i18n.
- Le style : réutiliser `.eco-list` / `.eco-item` et les classes des portraits
  plutôt que d'en créer, titres de carte en `h3` sous le `h2` de section.
- Les vérifications habituelles : rendu FR/EN, mobile, contrôle de mise en page,
  versions et `CACHE_NAME`, CLAUDE.md, puis publication et vérification sur
  wiyao.app.
