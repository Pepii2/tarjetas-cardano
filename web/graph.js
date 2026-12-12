const $ = selector => document.querySelector(selector)
function svg(tag, attrs) {
  const el = document.createElementNS('http://www.w3.org/2000/svg',tag)
  for (const [key,value] of Object.entries(attrs)) el.setAttribute(key,value)
  return el
}

// Keep the root fixed and pull related notes closer without stacking them.
function arrange(nodes,edges) {
  for (let step = 0; step < 270; step++) {
    for (const a of nodes) {
      const [x,y] = [[0,0],[-245,-140],[225,-105],[0,160]][a.group] || [0,0]
      a.dx = (x-a.x)*.045
      a.dy = (y-a.y)*.045
      for (const b of nodes) {
        if (a === b) continue
        const dx = a.x-b.x, dy = a.y-b.y
        const d = Math.max(Math.hypot(dx,dy),1)
        const force = (12000/(d*d)+Math.max(0,(a.index && b.index ? 80 : 130)-d)*.55)/d
        a.dx += dx*force
        a.dy += dy*force
      }
    }
    for (const [a,b] of edges) {
      const x = b.x-a.x, y = b.y-a.y
      const k = Math.max(a.degree,b.degree) > 20 ? .002 : .018
      const force = k*(1-95/Math.max(Math.hypot(x,y),1))
      a.dx += x*force
      a.dy += y*force
      b.dx -= x*force
      b.dy -= y*force
    }
    for (const n of nodes.slice(1)) {
      const speed = (1-step/270)*Math.min(1,15/Math.max(1,Math.hypot(n.dx,n.dy)))
      n.x += speed*n.dx
      n.y += speed*n.dy
    }
  }
}

export function drawGraph(notes) {
  const nodes = notes.map((n,i) => ({
    ...n, index:i, degree:0, x:Math.sin(i*2.4)*45*Math.sqrt(i), y:Math.cos(i*2.4)*45*Math.sqrt(i)
  }))
  const byId = new Map(nodes.map(n => [n.id,n]))
  const edges = []
  for (const n of nodes) for (const id of n.links) {
    const other = byId.get(id)
    if (id > n.id || !other.links.includes(n.id)) {
      edges.push([n,other])
      n.degree++
      other.degree++
    }
  }
  arrange(nodes,edges)
  const canvas = svg('svg',{'aria-label':'Grafo de notas'})
  $('#canvas').append(canvas)
  const layer = svg('g',{})
  canvas.append(layer)
  const lines = edges.map(([a,b]) => {
    const line = svg('line',{})
    layer.append(line)
    return {line,a,b}
  })
  for (const n of nodes) {
    const link = svg('a',{href:n.url,'aria-label':n.title, class:'g'+n.group})
    const title = svg('title',{})
    title.textContent = n.title
    const r = n.index ? Math.min(13,3+n.degree*.55) : 18
    const text = svg('text',{y:r+18})
    text.textContent = n.title
    link.append(title,svg('circle',{r:r+6,class:'ring'}),svg('circle',{r,class:'dot'}))
    layer.append(link)
    Object.assign(n,{link,text,r})
    link.onpointerenter = link.onfocus = () => highlight(n)
    link.onpointerleave = link.onblur = () => highlight(selected)
  }
  for (const n of nodes) layer.append(n.text)
  const ordered = [...nodes].sort((a,b) => b.degree-a.degree)
  let selected, scale = 1, cx = 0, cy = 0, drag
  const hidden = new Set()
  function highlight(node) {
    for (const {line,a,b} of lines) line.classList.toggle('direct',a === node || b === node)
    for (const n of nodes) {
      n.link.classList.toggle('hover',n === node)
      n.text.classList.toggle('hover',n === node && node !== selected)
    }
    layer.append(node.text)
  }
  function layout() {
    const w = canvas.clientWidth, h = canvas.clientHeight
    const size = Math.max(.53,Math.min(1,Math.min(w,h)*scale/590))
    const sx = (w-90*size)/(Math.max(...nodes.map(n => Math.abs(n.x)))*2)
    const sy = (h-90*size)/(Math.max(...nodes.map(n => Math.abs(n.y)))*2)
    const local = $('#local').checked
    for (const n of nodes) {
      n.px = w/2+cx+n.x*sx*scale
      n.py = h/2+cy+n.y*sy*scale
      n.off = hidden.has(n.group) || (local && n !== selected && !n.links.includes(selected.id) && !selected.links.includes(n.id))
      n.link.classList.toggle('off',n.off)
      n.text.classList.toggle('off',n.off)
      n.link.setAttribute('transform',`translate(${n.px} ${n.py}) scale(${size})`)
    }
    for (const {a,b,line} of lines) {
      line.classList.toggle('off',a.off || b.off || !$('#lines').checked)
      for (const [key,v] of Object.entries({x1:a.px,x2:b.px,y1:a.py,y2:b.py})) line.setAttribute(key,v)
    }
    const boxes = nodes.filter(n => !n.off).map(n => [n.px-n.r-3,n.py-n.r-2,n.px+n.r+3,n.py+n.r+3])
    for (const n of [selected,...ordered.filter(n => n !== selected)]) {
      if (n.off) continue
      const width = n.text.getComputedTextLength()/2+6
      const y = n.py+n.r*size+18
      const x = Math.max(width,Math.min(w-width,n.px))
      n.text.setAttribute('x',x)
      n.text.setAttribute('y',y)
      const overlap = boxes.some(([l,t,r,b]) => x+width>l && x-width<r && y+6>t && y-14<b)
      const show = $('#labels').checked && (n === selected || (!overlap && (n.degree >= 9 || scale > 1.2)))
      n.text.classList.toggle('label',show)
      if (show) boxes.push([x-width,y-16,x+width,y+7])
    }
  }
  function select(note) {
    selected = byId.get(note.id)
    for (const n of nodes) {
      n.link.classList.toggle('active',n === selected)
      n.text.classList.toggle('active',n === selected)
    }
    if (hidden.has(selected.group)) $('#legend .g'+selected.group).click()
    highlight(selected)
    layout()
  }
  for (const [i,name] of ['Proyecto','Compañía','Implementación','Ejecución'].entries()) {
    const item = document.createElement('button')
    item.className = 'g'+i
    item.textContent = name
    item.setAttribute('aria-pressed','true')
    item.onclick = () => {
      if (hidden.has(i)) hidden.delete(i)
      else hidden.add(i)
      item.setAttribute('aria-pressed',!hidden.has(i))
      layout()
    }
    $('#legend').append(item)
  }
  function zoom(next,x=0,y=0) {
    const s = Math.max(.5,Math.min(next,5))
    cx = x+(cx-x)*s/scale
    cy = y+(cy-y)*s/scale
    scale = s
    layout()
  }
  function reset() {
    cx = cy = 0
    scale = 1
    layout()
  }
  $('#fit').onclick = reset
  $('#plus').onclick = () => zoom(scale*1.3)
  $('#minus').onclick = () => zoom(scale/1.3)
  $('#settings').onchange = layout
  canvas.addEventListener('wheel',e => {
    e.preventDefault()
    const rect = canvas.getBoundingClientRect()
    zoom(scale*(e.deltaY>0?.9:1.1),e.clientX-rect.left-rect.width/2,e.clientY-rect.top-rect.height/2)
  },{passive:false})
  canvas.onpointerdown = e => {
    if (e.target.closest('a')) return
    canvas.setPointerCapture(e.pointerId)
    drag = [e.clientX,e.clientY,cx,cy]
  }
  canvas.onpointermove = e => {
    if (!drag) return
    cx = drag[2]+e.clientX-drag[0]
    cy = drag[3]+e.clientY-drag[1]
    layout()
  }
  canvas.onlostpointercapture = () => drag = null
  new ResizeObserver(layout).observe(canvas)
  return {select,reset}
}
