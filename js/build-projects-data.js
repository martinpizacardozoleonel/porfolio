/**
 * Regenera js/projects-inline-data.js a partir de projects-data/*.json.
 * Uso: node js/build-projects-data.js
 * Se necesita porque fetch() no funciona con file:// por CORS.
 */
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const sourceDir = path.join(root, 'projects-data');
const outputFile = path.join(root, 'js', 'projects-inline-data.js');

const data = {};
for (const file of fs.readdirSync(sourceDir).filter(f => f.endsWith('.json')).sort()) {
  const id = path.basename(file, '.json');
  data[id] = JSON.parse(fs.readFileSync(path.join(sourceDir, file), 'utf8'));
}

const header = '/* Datos de proyectos generados desde projects-data/*.json.\n' +
  '   Generar de nuevo con: node js/build-projects-data.js\n' +
  '   Se incluyen en línea para que el panel funcione también abriendo index.html con file:// */\n';
fs.writeFileSync(outputFile, header + 'window.PROJECTS_DATA = ' + JSON.stringify(data, null, 2) + ';\n', 'utf8');
console.log('Proyectos generados: ' + Object.keys(data).length);
