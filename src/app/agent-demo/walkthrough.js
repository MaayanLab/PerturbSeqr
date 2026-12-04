// This client-side replay uses a capture of the production Bar Graphs page.
// The live link resolves the same ordered input IDs with no library filter.
const setup =
  'Use curl to read https://perturbseqr.maayanlab.cloud/llms.txt and follow the instructions to set up Perturb-Seqr in Codex. Open enrichment links in Codex so I can explore the bar charts.'
const question =
  'These are the genes up and down after dexamethasone treatment in GSE48328. Which perturbations mimic or reverse them across all libraries? Open the bar charts here.'
const live =
  'https://perturbseqr.maayanlab.cloud/enrichpair?dataset=303ea2e2-f36b-4718-8e49-99ba9c591b87&dataset=c779f704-f3b3-405a-b7ea-248d0888d3ba&view=chart'
// Positions of library cards in the 640 px-wide production capture.
const chartStops = [
  { start: 19000, top: 535 }, // Microarrays CMAP
  { start: 23700, top: 1479 }, // RummaGEO Chem
  { start: 28200, top: 2423 }, // CREEDS Chem
]
export function mountWalkthrough(root) {
  const $ = (id) => root.querySelector('#' + id)
  const cleanup = []
  function on(target, event, listener) {
    target.addEventListener(event, listener)
    cleanup.push(() => target.removeEventListener(event, listener))
  }
  const duration = Number($('time').max)
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const chapters = [...root.querySelectorAll('[data-start]')]
  const beats = {
    user1: 4200,
    setupWork: 5100,
    setupDone: 6700,
    user2: 13500,
    queryWork: 14900,
    linkWork: 18000,
    findings: 18800,
  }
  let position = reduced.matches ? duration : 0
  let playing = !reduced.matches
  let raf
  let previous
  let lastBeat = -1
  let copyTimer
  $('user1').textContent = setup
  $('question').textContent = question
  root.querySelectorAll('[data-result]').forEach((a) => (a.href = live))

  function draw() {
    let beat = 0
    for (const [id, start] of Object.entries(beats)) {
      const shown = position >= start
      $(id).hidden = !shown
      if (shown) beat++
    }
    $('welcome').hidden = position >= beats.user1
    const composingSetup = position < beats.user1
    const composingQuery = position >= 9000 && position < beats.user2
    let draft =
      position < beats.setupDone
        ? 'Ask Codex anything'
        : 'Ask for follow-up changes'
    if (composingSetup)
      draft = setup.slice(
        0,
        Math.min(setup.length, 20 + Math.floor(position / 15)),
      )
    if (composingQuery)
      draft = question.slice(0, 1 + Math.floor((position - 9000) / 24))
    if ($('draft').textContent !== draft) $('draft').textContent = draft
    $('draft').className =
      composingSetup || composingQuery ? 'typing' : 'placeholder'

    const chartOpen = position >= beats.linkWork
    $('window').classList.toggle('has-browser', chartOpen)
    $('browser').inert = !chartOpen
    $('browser').setAttribute('aria-hidden', String(!chartOpen))
    if (chartOpen) {
      // Pan the captured page to the actual library card after the browser opens.
      const viewport = $('web-screen')
      const image = $('capture')
      const scale = viewport.clientWidth / 640
      let target = 0
      for (const stop of chartStops) {
        const progress = Math.max(
          0,
          Math.min(1, (position - stop.start) / 1100),
        )
        const eased = progress * progress * (3 - 2 * progress)
        target += (stop.top - target) * eased
      }
      const travel = Math.max(
        0,
        Math.min(target * scale, image.clientHeight - viewport.clientHeight),
      )
      image.style.transform = 'translateY(' + -travel + 'px)'
    }
    if (beat !== lastBeat) {
      $('stream').scrollTop = $('stream').scrollHeight
      lastBeat = beat
    }
    const chapter = chartOpen ? 2 : position >= 9000 ? 1 : 0
    chapters.forEach((button, i) => {
      button.classList.toggle('btn-neutral', chapter === i)
      if (chapter === i) button.setAttribute('aria-current', 'step')
      else button.removeAttribute('aria-current')
    })
    $('time').value = position
    const seconds = Math.floor(position / 1000)
    $('clock').textContent = '0:' + String(seconds).padStart(2, '0') + ' / 0:34'
    $('time').setAttribute(
      'aria-valuetext',
      seconds + ' seconds, ' + chapters[chapter].textContent,
    )
    $('play').setAttribute(
      'aria-label',
      playing ? 'Pause walkthrough' : 'Play walkthrough',
    )
    $('play').firstElementChild.toggleAttribute('hidden', !playing)
    $('play').lastElementChild.toggleAttribute('hidden', playing)
  }

  function tick(now) {
    if (previous !== undefined) position += now - previous
    previous = now
    if (position >= duration) {
      if (root.querySelector('.app-window:focus-within') || reduced.matches) {
        position = duration
        playing = false
      } else position = 0
    }
    draw()
    if (playing) raf = requestAnimationFrame(tick)
  }

  function refresh() {
    cancelAnimationFrame(raf)
    previous = undefined
    draw()
    if (playing && !document.hidden) raf = requestAnimationFrame(tick)
  }

  on($('play'), 'click', () => {
    playing = !playing
    if (playing && position >= duration) position = 0
    refresh()
  })
  on($('replay'), 'click', () => {
    playing = true
    position = 0
    refresh()
  })
  chapters.forEach((button) =>
    on(button, 'click', () => {
      position = Number(button.dataset.start)
      if (!playing) {
        // A paused chapter selection should land on a readable frame.
        if (position === 0) position = 7000
        if (position === 9000) position = 16000
      }
      refresh()
    }),
  )
  on($('time'), 'input', (e) => {
    position = Number(e.target.value)
    playing = false
    refresh()
  })
  on($('copy'), 'click', async () => {
    try {
      await navigator.clipboard.writeText(setup)
      clearTimeout(copyTimer)
      $('copy').lastElementChild.textContent = 'Copied'
      copyTimer = setTimeout(() => {
        $('copy').lastElementChild.textContent = 'Copy setup prompt'
      }, 1600)
    } catch {
      $('copy-fallback').hidden = false
      $('copy-value').value = setup
      $('copy-value').select()
    }
  })
  on($('capture'), 'load', draw)
  const observer = new ResizeObserver(() => {
    draw()
    if (position >= beats.linkWork)
      $('stream').scrollTop = $('stream').scrollHeight
  })
  observer.observe($('web-screen'))
  on($('setupWork'), 'toggle', () => {
    if ($('setupWork').open && playing) {
      playing = false
      refresh()
    }
  })
  on(document, 'visibilitychange', refresh)
  on(reduced, 'change', () => {
    if (reduced.matches) {
      position = duration
      playing = false
      refresh()
    }
  })
  refresh()

  return () => {
    cancelAnimationFrame(raf)
    clearTimeout(copyTimer)
    observer.disconnect()
    cleanup.forEach((remove) => remove())
  }
}
