// Site-wide interaction polish: count-up numbers, scroll reveal, tilt cards, magnetic buttons,
// faint big-cat paw prints behind the cursor and the back-to-top button.
// Everything that moves is skipped under prefers-reduced-motion; pointer effects only run with a
// real mouse or trackpad. Without JavaScript the page shows everything in its final state.

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches
const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)'

// Add a transition to whatever the element already transitions, so hover colours keep working.
const addTransition = (el: HTMLElement, t: string) => {
  const current = getComputedStyle(el).transition
  const none = !current || /^all 0s ease 0s$/.test(current) || current.startsWith('none')
  el.style.transition = none ? t : `${current}, ${t}`
}

// ---- Count-up numbers -------------------------------------------------------------------------
// <span data-count>153</span>, <span data-count>100+</span>, <span data-count>34%</span>
const counters = [...document.querySelectorAll<HTMLElement>('[data-count]')]
if (!reduced && counters.length && 'IntersectionObserver' in window) {
  const run = (el: HTMLElement) => {
    const m = el.dataset.countFinal!.match(/^(\D*)(\d[\d,]*)(.*)$/)
    if (!m) return
    const [, pre, num, post] = m
    const target = Number(num.replace(/,/g, ''))
    const duration = Math.min(2200, 1100 + target * 6)
    const t0 = performance.now()
    const tick = (now: number) => {
      const p = Math.min(1, (now - t0) / duration)
      const eased = 1 - Math.pow(1 - p, 4)
      el.textContent = `${pre}${Math.round(target * eased).toLocaleString('en')}${post}`
      if (p < 1) requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  }
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => {
      if (!e.isIntersecting) return
      io.unobserve(e.target)
      run(e.target as HTMLElement)
    }),
    {threshold: 0.6},
  )
  counters.forEach((el) => {
    const final = el.textContent!.trim()
    el.dataset.countFinal = final
    // Screen readers get the final figure, not the ticking one.
    if (!el.getAttribute('aria-label')) el.setAttribute('aria-label', final)
    el.textContent = final.replace(/\d[\d,]*/, '0')
    io.observe(el)
  })
}

// ---- Scroll reveal ----------------------------------------------------------------------------
// Sections after the first fade and rise in once; items in card grids follow one after another.
if (!reduced && 'IntersectionObserver' in window) {
  const main = document.getElementById('main')
  const targets = new Set<HTMLElement>()
  main?.querySelectorAll<HTMLElement>(':scope > section:not(:first-child), :scope > figure, [data-reveal]').forEach((el) => targets.add(el))
  main?.querySelectorAll<HTMLElement>('ul.grid > li, ol.grid > li, .glance figure').forEach((el) => targets.add(el))
  const fold = window.innerHeight
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => {
      if (!e.isIntersecting) return
      io.unobserve(e.target)
      const el = e.target as HTMLElement
      el.classList.add('is-in')
      el.addEventListener('transitionend', () => el.classList.remove('reveal', 'is-in'), {once: true})
    }),
    {rootMargin: '0px 0px -8% 0px', threshold: 0.08},
  )
  targets.forEach((el) => {
    // Never hide what is already on screen, or anything inside a reveal that is already hidden.
    if (el.getBoundingClientRect().top < fold * 0.92) return
    if (el.parentElement?.closest('.reveal')) return
    const siblings = el.parentElement ? [...el.parentElement.children] : []
    const index = el.tagName === 'LI' || el.tagName === 'FIGURE' ? siblings.indexOf(el) : 0
    el.style.setProperty('--reveal-delay', `${Math.min(index, 5) * 70}ms`)
    el.classList.add('reveal')
    io.observe(el)
  })
}

// ---- Pointer effects (mouse and trackpad only) --------------------------------------------------
if (!reduced && finePointer) {
  // Tilt cards: a gentle 3D lean towards the pointer.
  const MAX_TILT = 4
  document.querySelectorAll<HTMLElement>('[data-tilt]').forEach((el) => {
    let ready = false
    let frame = 0
    el.addEventListener('pointermove', (e) => {
      if (!ready) { addTransition(el, `transform 0.45s ${EASE}`); ready = true }
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect()
        const x = (e.clientX - r.left) / r.width - 0.5
        const y = (e.clientY - r.top) / r.height - 0.5
        el.style.transform = `perspective(1000px) rotateX(${(-y * MAX_TILT).toFixed(2)}deg) rotateY(${(x * MAX_TILT).toFixed(2)}deg)`
      })
    })
    el.addEventListener('pointerleave', () => {
      cancelAnimationFrame(frame)
      el.style.transform = ''
    })
  })

  // Magnetic buttons: the button leans a few pixels towards the pointer.
  const MAX_PULL = 6
  const magnets = document.querySelectorAll<HTMLElement>(
    'a.btn-primary, a.btn-secondary, button.btn-primary, button.btn-secondary, a.glass, a.glass-dark, button.glass, .hero-arrow, [data-magnetic]',
  )
  magnets.forEach((el) => {
    let ready = false
    el.addEventListener('pointermove', (e) => {
      if (!ready) { addTransition(el, `translate 0.35s ${EASE}`); ready = true }
      const r = el.getBoundingClientRect()
      const dx = ((e.clientX - r.left) / r.width - 0.5) * 2
      const dy = ((e.clientY - r.top) / r.height - 0.5) * 2
      el.style.translate = `${(dx * MAX_PULL).toFixed(1)}px ${(dy * MAX_PULL * 0.6).toFixed(1)}px`
    })
    el.addEventListener('pointerleave', () => { el.style.translate = '' })
  })

  // Paw prints: a big cat's tracks follow the cursor, left and right in turn, and fade away.
  const canvas = document.createElement('canvas')
  canvas.setAttribute('aria-hidden', 'true')
  canvas.className = 'paw-trail'
  document.body.append(canvas)
  const ctx = canvas.getContext('2d')!
  type Print = {x: number; y: number; angle: number; born: number; color: string}
  let prints: Print[] = []
  let running = false
  let last: {x: number; y: number} | null = null
  let side = 1
  const STRIDE = 110
  const LIFE = 1600
  const COLORS = ['18,55,46', '201,137,47']
  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    canvas.width = innerWidth * dpr
    canvas.height = innerHeight * dpr
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  }
  resize()
  window.addEventListener('resize', resize)
  // One paw, pointing up, about 22 px tall: a heel pad and four toes.
  const paw = (p: Print, alpha: number) => {
    ctx.save()
    ctx.translate(p.x, p.y)
    ctx.rotate(p.angle)
    ctx.fillStyle = `rgba(${p.color},${alpha})`
    ctx.beginPath()
    ctx.moveTo(0, -1)
    ctx.bezierCurveTo(5, -1, 8, 3, 7.5, 6.5)
    ctx.bezierCurveTo(7, 9.5, 3.5, 9, 0, 9)
    ctx.bezierCurveTo(-3.5, 9, -7, 9.5, -7.5, 6.5)
    ctx.bezierCurveTo(-8, 3, -5, -1, 0, -1)
    ctx.fill()
    for (const [tx, ty, rx, ry, rot] of [[-8.2, -4, 2.2, 3, -0.35], [-3, -9, 2.4, 3.2, -0.1], [3, -9, 2.4, 3.2, 0.1], [8.2, -4, 2.2, 3, 0.35]]) {
      ctx.beginPath()
      ctx.ellipse(tx, ty, rx, ry, rot, 0, Math.PI * 2)
      ctx.fill()
    }
    ctx.restore()
  }
  const draw = (now: number) => {
    ctx.clearRect(0, 0, innerWidth, innerHeight)
    prints = prints.filter((p) => now - p.born < LIFE)
    for (const p of prints) {
      const t = (now - p.born) / LIFE
      // Press in quickly, then fade slowly.
      const alpha = (t < 0.12 ? t / 0.12 : 1 - (t - 0.12) / 0.88) * 0.38
      paw(p, alpha)
    }
    if (prints.length) requestAnimationFrame(draw)
    else { running = false; ctx.clearRect(0, 0, innerWidth, innerHeight) }
  }
  window.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return
    if (!last) { last = {x: e.clientX, y: e.clientY}; return }
    const dx = e.clientX - last.x, dy = e.clientY - last.y
    if (Math.hypot(dx, dy) < STRIDE) return
    last = {x: e.clientX, y: e.clientY}
    if (prints.length >= 6) return
    const heading = Math.atan2(dy, dx)
    side = -side
    // Step a little to the left or right of the path, like a real track.
    const off = 9 * side
    prints.push({
      x: e.clientX - Math.sin(heading) * off + 18,
      y: e.clientY + Math.cos(heading) * off + 18,
      angle: heading + Math.PI / 2,
      born: performance.now(),
      color: COLORS[Math.random() < 0.75 ? 0 : 1],
    })
    if (!running) { running = true; requestAnimationFrame(draw) }
  }, {passive: true})
}

// ---- Charts ---------------------------------------------------------------------------------
// Bars grow, dots pop in and rings draw as each chart card scrolls into view.
const charts = [...document.querySelectorAll<HTMLElement>('[data-chart]')]
if (!reduced && charts.length && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => {
      if (!e.isIntersecting) return
      io.unobserve(e.target)
      // Two frames so the "from" state is painted before the transition starts.
      requestAnimationFrame(() => requestAnimationFrame(() => e.target.classList.add('is-drawn')))
    }),
    {threshold: 0.35},
  )
  charts.forEach((c) => { c.classList.add('chart-armed'); io.observe(c) })
}

// Linked highlight: pointing at a legend entry or a mark with the same data-key dims the others.
charts.forEach((chart) => {
  const keyed = [...chart.querySelectorAll<HTMLElement>('[data-key]')]
  const on = (key: string) => keyed.forEach((k) => k.classList.toggle('is-dim', k.dataset.key !== key))
  const off = () => keyed.forEach((k) => k.classList.remove('is-dim'))
  keyed.forEach((k) => {
    k.addEventListener('pointerenter', () => on(k.dataset.key!))
    k.addEventListener('pointerleave', off)
    k.addEventListener('focus', () => on(k.dataset.key!))
    k.addEventListener('blur', off)
  })
})

// Tooltips on chart marks: follow the pointer, or sit above the item on keyboard focus or tap.
const tipped = document.querySelectorAll<HTMLElement>('[data-tip]')
if (tipped.length) {
  const tip = document.createElement('div')
  tip.className = 'chart-tip'
  tip.setAttribute('role', 'tooltip')
  tip.setAttribute('aria-hidden', 'true')
  document.body.append(tip)
  const place = (x: number, y: number) => {
    const w = tip.offsetWidth
    tip.style.left = `${Math.min(Math.max(8, x - w / 2), innerWidth - w - 8)}px`
    tip.style.top = `${Math.max(8, y - tip.offsetHeight - 12)}px`
  }
  const show = (el: HTMLElement, x?: number, y?: number) => {
    tip.textContent = el.dataset.tip!
    tip.classList.add('is-shown')
    if (x === undefined) {
      const r = el.getBoundingClientRect()
      place(r.left + r.width / 2, r.top)
    } else place(x, y!)
  }
  const hide = () => tip.classList.remove('is-shown')
  tipped.forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'mouse') show(el, e.clientX, e.clientY)
    })
    el.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse') show(el) })
    el.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') hide() })
    el.addEventListener('focus', () => show(el))
    el.addEventListener('blur', hide)
  })
  window.addEventListener('scroll', hide, {passive: true})
}

// ---- Back to top ----------------------------------------------------------------------------
const toTop = document.querySelector<HTMLButtonElement>('[data-to-top]')
if (toTop) {
  const update = () => toTop.classList.toggle('is-shown', window.scrollY > Math.max(600, innerHeight))
  update()
  window.addEventListener('scroll', update, {passive: true})
  toTop.addEventListener('click', (e) => {
    window.scrollTo({top: 0, behavior: reduced ? 'auto' : 'smooth'})
    // For keyboard users, put focus back at the top of the page too.
    if (e.detail === 0) document.querySelector<HTMLElement>('[data-site-header] a')?.focus({preventScroll: true})
  })
}
