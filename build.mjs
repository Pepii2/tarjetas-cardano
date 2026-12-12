import { cpSync, mkdirSync, writeFileSync, readdirSync, rmSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { loadVault, escape as esc } from './vault.mjs'

const notes = loadVault()
const icon = name => `<svg class="i" aria-hidden="true"><use href="/icons.svg#${name}"/></svg>`
const button = (id, label, symbol) => `<button id="${id}" title="${label}" aria-label="${label}">${icon(symbol)}</button>`
const folderLabel = name => name.replace(/^\d+\s*[-–. ]*\s*/, '') || 'Otras notas'
const groups = [...new Set(notes.map(n => n.folder))]
const edges = notes.reduce((total,n) => total + [...n.links].filter(id => n.id < id || !notes.find(o => o.id === id).links.has(n.id)).length,0)

function article(note) {
  const backlinks = notes.filter(n => n.links.has(note.id))
  const minutes = Math.ceil(note.content.split(/\s+/).length / 220)
  return `<div class="note-actions">
    <span class="tag g${note.group}">${esc(note.category)}</span>
    ${button('save','Guardar en favoritos','Bookmark')}${button('copy','Copiar enlace','Link2')}
  </div>
  <h1>${esc(note.title)}</h1>
  <div class="meta">${icon('Clock')} ${minutes} min de lectura
    <a href="#referencias">${icon('GitFork')} ${backlinks.length} menciones</a>
  </div>
  <article>${note.html}</article>
  <section id="referencias"><h2>Menciones en otras notas</h2>
    ${backlinks.map(n => `<a href="${n.url}">${icon('FileText')}${esc(n.title)}</a>`).join('') || '<p>Sin menciones.</p>'}
  </section>`
}

function page(note) {
  return `<!doctype html>
<html lang="es-AR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow">
<title>${esc(note.title)} | Cardo</title>
<link rel="icon" href="/cardo.png">
<link rel="stylesheet" href="/style.css">
<script type="module" src="/reader.js"></script>
</head>
<body data-note="${note.id}">
<nav aria-label="Panel de control">
  <a href="/" title="Nota central"><img src="/cardo.png" width="32" alt="Cardo, inicio"></a>
  ${button('orbit','Ver toda la galaxia','Orbit')}
  ${button('search','Buscar notas (Ctrl K)','Search')}
  ${button('files','Explorar carpetas','Folder')}
  ${button('favorites','Favoritos','Bookmark')}
  ${button('options','Ajustar grafo','SlidersHorizontal')}
  ${button('help','Cómo navegar','CircleHelp')}
</nav>
<main aria-label="Galaxia de notas">
  <header><div><strong>Cardo</strong>
    <small>${notes.length} nodos <span></span> ${edges} conexiones</small></div>
    <a class="repo" href="https://github.com/Pepii2/tarjetas-cardano" target="_blank" rel="noopener noreferrer" aria-label="Ver repositorio en GitHub" title="Ver repositorio en GitHub">GitHub ${icon('ExternalLink')}</a>
    <a class="download" href="/tarjetas-cardano.zip" download title="Descargar la bóveda completa de Obsidian" aria-label="Descargar la bóveda completa de Obsidian en ZIP">${icon('Download')}<b>Descargar</b> ZIP</a>
    ${button('panel','Mostrar u ocultar notas','PanelRight')}
  </header>
  <div id="canvas"></div>
  <footer><div id="legend"></div><div class="zoom">
    ${button('minus','Alejar','Minus')}${button('fit','Centrar','Locate')}${button('plus','Acercar','Plus')}
  </div></footer>
</main>
<aside aria-label="Notas abiertas">
  <div class="bar">${icon('Files')} Notas abiertas <small id="count"></small>
    ${button('wide','Ampliar o reducir lectura','Maximize2')}${button('hide','Ocultar notas','X')}
  </div>
  <div id="tabs"></div>
  <div id="reader" tabindex="0">${note.article}</div>
</aside>
<dialog id="finder" aria-label="Explorar notas">
  <div class="bar">${icon('Search')}<input type="search" aria-label="Buscar notas" placeholder="Buscar en títulos y contenido…" autofocus>${button('closeSearch','Cerrar','X')}</div>
  <div id="matches"></div>
</dialog>
<dialog id="settings" aria-label="Ajustar grafo">
  <div class="bar">Ajustar grafo ${button('closeOptions','Cerrar','X')}</div>
  <label><input type="checkbox" id="labels" checked> Nombres de las notas</label>
  <label><input type="checkbox" id="lines" checked> Conexiones</label>
  <label><input type="checkbox" id="local"> Solo las conexiones de esta nota</label>
</dialog>
<dialog id="guide" aria-label="Ayuda">
  <div class="bar">Cómo explorar la galaxia ${button('closeHelp','Cerrar','X')}</div>
  <p>Seleccioná un nodo para abrir su nota a la derecha. Podés alternar entre pestañas y seguir los enlaces dentro de cada nota.</p>
  <p>Arrastrá el fondo para moverte. Usá la rueda o los botones de zoom para acercarte. Tocá una categoría para ocultarla o volver a mostrarla.</p>
  <p>Con Ctrl K buscás en toda la bóveda. Los favoritos se guardan en este navegador.</p>
</dialog>
<div id="notice" role="status"></div>
</body>
</html>`
}

mkdirSync('dist/notas', {recursive:true})
for (const folder of readdirSync('dist/notas')) {
  if (/^[a-z0-9-]+$/.test(folder)) rmSync(`dist/notas/${folder}`, {recursive:true})
}
cpSync('web', 'dist', {recursive:true})
cpSync('vault/02 - Compañía/Cardo/cardo.png', 'dist/cardo.png')
for (const n of notes) {
  n.group = groups.indexOf(n.folder)
  n.category = n.url === '/' ? 'Nota central' : n.folder ? folderLabel(n.folder) : 'Recursos'
  n.article = article(n)
  mkdirSync('dist' + n.url, {recursive:true})
  writeFileSync('dist' + n.url + 'index.html',page(n))
}
const index = notes.map(({title, url, folder, category, group, article, links, id}) => ({
  title, url, id, folder, category, group, article, links: [...links]
}))
writeFileSync('dist/index.json', JSON.stringify(index))
execFileSync(process.env.PYTHON || (process.platform === 'win32' ? 'python' : 'python3'),
  ['archive.py'], { stdio:'inherit' })
console.log(`${notes.length} notas, ${edges} conexiones. Inicio: ${notes[0].title}`)
