# Drinkeur 3D

Moteur Three.js de l'app. Source ici, compilé dans `demo/scene3d.js` (versionné : Vercel ne compile rien).

    cd 3d && npm install && npm run build

- `kit.js` cartes, bouteille, gobelet, sculpture par champ de distance · `horse.js` les 4 chevaux
- `scenes.js` paquet, palmier, course, purple · `more.js` accueil, questions, pyramide, podium
- `index.js` un seul canvas persistant, posé sur l'élément `[data-s3d]` de l'écran ; `desc3d()` (index.html) lui décrit l'état
- Sans WebGL, l'app garde ses visuels SVG.

Après toute modification de `scene3d.js`, `net.js`, `qr.js` ou `config.js`, lancer `npm run build` (ou `node version.js`) : l'empreinte `?v=` dans `index.html` force les téléphones à charger la bonne version.
