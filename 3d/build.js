// Compile le moteur 3D et la physique, puis colle les empreintes de version dans index.html.
const fs = require('fs'), path = require('path'), es = require('esbuild'), demo = path.join(__dirname, '../demo');
const base = { bundle: true, minify: true, format: 'iife', target: 'es2019', legalComments: 'eof' };
/* Rapier embarque son WebAssembly en texte : on le sort dans un fichier à part, bien mieux compressé par le serveur */
const wasm = { name: 'wasm', setup(b) { b.onLoad({ filter: /rapier\.mjs$/ }, a => {
  const s = fs.readFileSync(a.path, 'utf8'), m = s.match(/\w+\.toByteArray\("([A-Za-z0-9+/=]{100000,})"\)/); if (!m) throw new Error('WebAssembly introuvable dans Rapier');
  fs.writeFileSync(path.join(demo, 'assets/physique-0193.wasm'), Buffer.from(m[1], 'base64')); return { contents: s.replace(m[0], '(globalThis.__phyWasm)'), loader: 'js' }; }); } };
es.buildSync({ ...base, entryPoints: [path.join(__dirname, 'src/index.js')], outfile: path.join(demo, 'scene3d.js') });
es.build({ ...base, target: 'es2020', entryPoints: [path.join(__dirname, 'src/physique.js')], outfile: path.join(demo, 'physique.js'), plugins: [wasm] }).then(() => { require('./version.js'); console.log('Done'); }).catch(() => process.exit(1));
