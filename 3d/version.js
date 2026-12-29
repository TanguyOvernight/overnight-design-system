// Colle l'empreinte de chaque script dans index.html : un téléphone ne peut plus mélanger
// une page récente avec un ancien fichier gardé en cache. Lancé par `npm run build`.
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const demo = path.join(__dirname, '../demo'), page = path.join(demo, 'index.html');
const html = fs.readFileSync(page, 'utf8').replace(/\b(scene3d|physique|config|qr|net)\.js\?v=\w+/g, (_, f) =>
  `${f}.js?v=${crypto.createHash('sha1').update(fs.readFileSync(path.join(demo, f + '.js'))).digest('hex').slice(0, 8)}`);
fs.writeFileSync(page, html);
