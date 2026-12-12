import { Marked } from 'marked'
import { createHash } from 'node:crypto'
import { readFileSync, readdirSync } from 'node:fs'
import { basename, dirname, join } from 'node:path'

const charter = '02 - Compañía/Cardo/Acta fundacional de Cardo v1.0.md'
const charterHash = '0c64c066c6f7dd1d448715e81c243986aeb61fb398a8879a1c4a5e04aa5cda2d'

export function verifyCharter(markdown) {
  const digest = createHash('sha256').update(markdown.replaceAll('\r\n', '\n')).digest('hex')
  if (digest !== charterHash) {
    throw Error('El acta fundacional de Cardo v1.0 fue alterada. Conservá el original y registrá el cambio en un acta posterior.')
  }
}

export const escape = text => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;').replaceAll('"', '&quot;')
const slug = text => text.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '')
  .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

function readNote(path) {
  const name = basename(path, '.md')
  const folder = dirname(path) === '.' ? '' : dirname(path).split(/[\\/]/)[0]
  const raw = readFileSync(join('vault', path), 'utf8').replace(/^\uFEFF/, '').replaceAll('\r\n', '\n')
  const front = raw.match(/^---\n([\s\S]*?)\n---\n/)
  if (/^publish:\s*false\s*$/mi.test(front?.[1] ?? '')) throw Error(`Nota privada: ${path}`)
  const body = raw.slice(front?.[0].length ?? 0).replace(/%%[\s\S]*?%%/g, '').trim()
  const title = body.match(/^# (.+)/)?.[1] ?? name
  const content = body.replace(/^# .+\n/, '').trim()
  return { name, folder, title, content, fields:front?.[1] ?? '', id: slug(name), links: new Set(), headings: [] }
}

function resources(notes) {
  const map = 'Mapa del proyecto.canvas'
  const board = 'Tablero de tareas.base'
  const canvas = JSON.parse(readFileSync(join('vault',map),'utf8'))
  const cards = canvas.nodes.map(n => n.text).join('\n\n')
  const tasks = notes.filter(n => /^rol:/m.test(n.fields)).sort((a,b) => a.name.localeCompare(b.name))
  const rows = tasks.map(n => {
    const field = key => n.fields.match(new RegExp('^' + key + ': (.+)','m'))?.[1]
    const needs = [...n.fields.matchAll(/^- (T\d+)$/gm)].map(m => m[1]).join(', ')
    return `| [[${n.name}]] | ${field('estado')} | ${field('etapa')} | ${field('rol')} | ${needs || '—'} |`
  })
  const table = ['| Tarea | Estado | Etapa | Rol | Requiere |','|---|---|---|---|---|',...rows].join('\n')
  return [[map,cards],[board,table]].map(([name,content]) => ({
    name, content, folder:'', title:name.split('.')[0], id:slug(name), links:new Set(), headings:[]
  }))
}

function render(note, byName) {
  const parser = new Marked({
    extensions: [{
      name: 'wiki',
      level: 'inline',
      start: src => src.indexOf('[['),
      tokenizer(src) {
        const match = /^\[\[([^\]\n]+)\]\]/.exec(src)
        if (match) return { type: 'wiki', raw: match[0], text: match[1] }
      },
      renderer({ text }) {
        const [path, alias] = text.replace('\\|', '|').split('|')
        const [target, section] = path.split('#')
        const dest = target ? byName.get(target.split('/').pop().replace(/\.md$/, '')) : note
        if (!dest) throw Error(`Enlace roto en ${note.name}: ${target}`)
        if (dest !== note) note.links.add(dest.id)
        const hash = section ? '#' + slug(section) : ''
        return `<a href="${dest.url}${hash}">${escape(alias || section || dest.title)}</a>`
      }
    }],
    renderer: {
      html({ text }) { return escape(text) },
      image({ href, text }) {
        if (href === 'cardo.png') return '<img src="/cardo.png" width="76" alt="Cactus de Cardo">'
        return escape(text)
      },
      link({ href, tokens }) {
        const label = this.parser.parseInline(tokens)
        if (!/^https?:\/\//i.test(href)) return label
        return `<a href="${escape(href)}" target="_blank" rel="noopener noreferrer">${label} ↗</a>`
      },
      heading({ depth, tokens, text }) {
        const label = text.replace(/[*_`]/g, '')
        const level = Math.min(6, depth + Number(/^# /m.test(note.content)))
        const base = slug(label)
        let id = base
        for (let i = 2; note.headings.some(h => h.id === id); i++) id = base + '-' + i
        note.headings.push({ level, id, label })
        return `<h${level} id="${id}">${this.parser.parseInline(tokens)}</h${level}>`
      }
    }
  })
  note.html = parser.parse(note.content)
    .replaceAll('<table>', '<div class="table"><table>').replaceAll('</table>', '</table></div>')
    .replace(/<blockquote>\s*<p>\[!(\w+)\][+-]? *([^\n<]*)/g, '<blockquote class="callout"><p><strong>$2</strong>')
}

export function loadVault() {
  verifyCharter(readFileSync(join('vault', charter), 'utf8'))
  const paths = readdirSync('vault', { recursive: true })
    .filter(path => path.endsWith('.md') && !path.split(/[\\/]/).some(part => part.startsWith('.')))
    .sort((a,b) => a.localeCompare(b,'es',{ numeric:true }))
  const notes = paths.map(readNote)
  if (!notes.length) throw Error('La bóveda está vacía')
  notes.push(...resources(notes))
  if (new Set(notes.map(n => n.id)).size !== notes.length) throw Error('Nombres de nota repetidos')
  const byName = new Map(notes.map(n => [n.name, n]))
  for (const n of notes) n.url = n === notes[0] ? '/' : `/notas/${n.id}/`
  for (const n of notes) render(n, byName)
  return notes
}
