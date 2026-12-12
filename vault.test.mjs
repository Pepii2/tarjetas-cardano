import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'

const notes = JSON.parse(readFileSync('dist/index.json','utf8'))
const paths = new Set(notes.map(n => n.url))

test('cada nota y recurso tiene su página y sus enlaces se pueden abrir', () => {
  const files = readdirSync('vault',{recursive:true}).filter(f => /\.(md|canvas|base)$/.test(f) && !f.startsWith('.'))
  assert.equal(paths.size,files.length)
  const anchors = new Map(notes.map(n => [n.url,new Set([...n.article.matchAll(/ id="([^"]+)"/g)].map(m => m[1]))]))
  for (const n of notes) {
    assert.ok(readFileSync('dist'+n.url+'index.html','utf8').includes(n.article))
    assert.doesNotMatch(n.article,/\[\[|<script|href="javascript:/i)
    for (const [,href] of n.article.matchAll(/<a href="([^"]+)"/g)) {
      if (href.startsWith('https://') || href.startsWith('http://')) continue
      const [url,hash] = href.split('#')
      assert.ok(paths.has(url || n.url), href)
      if (hash) assert.ok(anchors.get(url || n.url).has(hash),href)
    }
  }
})

test('el grafo permite llegar a todos los nodos desde la nota central',() => {
  const reached = new Set([notes[0].id])
  const index = new Map(notes.map(n => [n.id,n]))
  for (const id of reached) for (const target of index.get(id).links) reached.add(target)
  assert.equal(reached.size,notes.length)
})

test('el tablero contiene una fila por tarea con responsable',() => {
  const board = notes.find(n => n.id === 'tablero-de-tareas-base')
  const tasks = notes.filter(n => /^t\d+-/.test(n.id) && n.id !== 't00-ruta-de-trabajo')
  assert.equal(board.article.match(/<tr>/g).length,tasks.length+1)
  assert.equal(board.links.length,tasks.length)
  assert.doesNotMatch(board.article,/undefined/)
})
