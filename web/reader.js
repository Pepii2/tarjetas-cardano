import { drawGraph } from './graph.js'

const $ = selector => document.querySelector(selector)
const on = (selector, handler) => $(selector).addEventListener('click',handler)
const toggle = (name, state) => document.body.classList.toggle(name,state)
const reader = $('#reader')
const finder = $('#finder')
const input = finder.querySelector('input')
const matches = $('#matches')
const tabs = $('#tabs')
const normalize = s => s.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'')
const notes = await fetch('/index.json').then(r => r.json())
const byURL = new Map(notes.map(n => [n.url,n]))
const favorites = new Set(JSON.parse(localStorage.getItem('favorites') || '[]'))
const opened = new Set()
const graph = drawGraph(notes)
let active, mode

function showPanel(visible) {
  toggle('collapsed',!visible)
  if (!visible) {
    toggle('wide',false)
    $('#wide use').setAttribute('href','/icons.svg#Maximize2')
  }
}
function drawTabs() {
  tabs.replaceChildren()
  $('#count').textContent = opened.size
  for (const n of opened) {
    const tab = document.createElement('div')
    const a = document.createElement('a')
    a.textContent = a.title = n.title
    a.href = n.url
    if (n === active) tab.className = 'selected'
    const close = document.createElement('button')
    close.append($('#hide svg').cloneNode(true))
    close.setAttribute('aria-label','Cerrar ' + n.title)
    close.onclick = () => {
      opened.delete(n)
      if (n !== active) return drawTabs()
      if (opened.size) return openNote([...opened].at(-1))
      showPanel(false)
      drawTabs()
    }
    tab.append(a,close)
    tabs.append(tab)
  }
  tabs.querySelector('.selected')?.scrollIntoView({block:'nearest',inline:'nearest'})
}
function markFavorite() {
  const saved = favorites.has(active.id)
  $('#save').setAttribute('aria-pressed',saved)
  $('#save').title = saved ? 'Quitar de favoritos' : 'Guardar en favoritos'
  $('#save').setAttribute('aria-label',$('#save').title)
}
function openNote(n, push = true, hash = '') {
  if (active) active.scroll = reader.scrollTop
  active = n
  opened.add(n)
  showPanel(true)
  drawTabs()
  reader.innerHTML = n.article
  reader.scrollTop = n.scroll || 0
  if (hash) document.getElementById(hash.slice(1))?.scrollIntoView()
  document.title = n.title + ' | Tarjetas Cardano'
  if (push && location.pathname+location.hash !== n.url+hash) history.pushState(null,'',n.url+hash)
  markFavorite()
  graph.select(n)
}
openNote(byURL.get(location.pathname) || notes[0],false,location.hash)
window.onpopstate = () => openNote(byURL.get(location.pathname),false,location.hash)
document.addEventListener('click',e => {
  const a = e.target.closest('a')
  if (!a || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return
  const url = new URL(a.getAttribute('href'),location.href)
  const n = byURL.get(url.pathname)
  if (url.origin !== location.origin || !n) return
  e.preventDefault()
  finder.close()
  openNote(n,true,url.hash)
})
on('#reader',async e => {
  if (e.target.closest('#save')) {
    if (favorites.has(active.id)) favorites.delete(active.id)
    else favorites.add(active.id)
    localStorage.setItem('favorites',JSON.stringify([...favorites]))
    markFavorite()
  }
  if (e.target.closest('#copy')) {
    try {
      await navigator.clipboard.writeText(location.href)
      $('#notice').textContent = 'Enlace copiado'
    } catch {
      $('#notice').textContent = 'Copiá la dirección desde el navegador'
    }
    setTimeout(() => $('#notice').textContent = '',2000)
  }
})
on('#hide',() => showPanel(false))
on('#panel',() => {
  if (document.body.classList.contains('collapsed')) openNote(active)
  else showPanel(false)
})
on('#wide',() => {
  const wide = document.body.classList.toggle('wide')
  $('#wide use').setAttribute('href',wide ? '/icons.svg#Minimize2' : '/icons.svg#Maximize2')
})
on('#orbit',() => { showPanel(false); graph.reset() })

for (const n of notes) {
  const fragment = document.createElement('template')
  fragment.innerHTML = n.article
  n.text = fragment.content.querySelector('article').textContent.replace(/\s+/g,' ')
}
function search() {
  const query = normalize(input.value.trim())
  matches.replaceChildren()
  const hits = notes.filter(n => mode !== 'favorites' || favorites.has(n.id))
    .map(n => ({...n, inTitle:normalize(n.title).includes(query), at:normalize(n.text).indexOf(query)}))
    .filter(n => n.inTitle || n.at >= 0).sort((a,b) => b.inTitle - a.inTitle)
  const folders = new Map()
  for (const n of hits) {
    const a = document.createElement('a')
    a.href = n.url
    a.textContent = n.title
    const small = document.createElement('small')
    const start = Math.max(n.at-40,0)
    small.textContent = query && n.at >= 0 ? (start ? '…' : '') + n.text.slice(start,start+115) + '…' : n.category
    if (mode === 'files' && !query) {
      const key = n.folder || 'Proyecto'
      if (!folders.has(key)) {
        const folder = document.createElement('details')
        folder.open = !n.folder
        const summary = document.createElement('summary')
        summary.textContent = key
        folder.append(summary)
        folders.set(key,folder)
        matches.append(folder)
      }
      folders.get(key).append(a)
    } else {
      a.append(small)
      matches.append(a)
    }
  }
  if (!hits.length) matches.textContent = !query && mode === 'favorites' ? 'Marcá una nota con el señalador para guardarla acá.' : 'Sin resultados.'
  matches.scrollTop = 0
}
function openSearch(type) {
  mode = type
  input.placeholder = {search:'Buscar en títulos y contenido…', files:'Explorar carpetas…', favorites:'Buscar en favoritos…'}[type]
  input.value = ''
  search()
  finder.showModal()
  input.focus()
}
for (const type of ['search','files','favorites']) on('#'+type,() => openSearch(type))
on('#closeSearch',() => finder.close())
input.addEventListener('input',search)
finder.addEventListener('keydown',e => {
  const at = document.activeElement
  if (e.key === 'Enter' && at === input) $('#matches a')?.click()
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
    e.preventDefault()
    if (e.key === 'ArrowDown') (at === input ? $('#matches a') : at.nextElementSibling)?.focus()
    if (e.key === 'ArrowUp' && at !== input) (at.previousElementSibling || input).focus()
  }
})
document.addEventListener('keydown', e => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault()
    if (!$('dialog[open]')) openSearch('search')
  }
})
on('#options',() => $('#settings').showModal())
on('#closeOptions',() => $('#settings').close())
on('#help',() => $('#guide').showModal())
on('#closeHelp',() => $('#guide').close())
for (const d of document.querySelectorAll('dialog')) on('#'+d.id,e => {
  if (e.target === d && !d.matches(':hover')) d.close()
})
