import { EXPERIMENTS, piece } from './experiments.js'
import { Player, openBank } from './player.js'

const AHEAD = 4 // seconds of music worked out in advance, for the picture and for a hidden page
const LEAD = { near: 1.5, slip: 0.6, times: 3, careful: 60 } // but the notes are handed to the browser only this many seconds before they sound while the page is in view, since every note it holds costs it work; a hidden page, whose timer runs slow, gets them all at once. If the timer comes this late (seconds) while in view, the phone was held up: for the next minute the notes are handed over earlier, by this many times the hold-up
const PACE = { full: 0.03, slow: 0.062, behind: 60, heavy: 12, waits: [30, 60, 120, 240, 480], settled: 60 } // the picture: seconds between drawings, usually and when the phone is falling behind; it is behind when the browser offers to draw this seldom (thousandths of a second apart) or one drawing takes this long; and how long it then draws slowly before trying full speed again, longer each time it has to go back
// Every instrument has a band and a colour of its own. These are where the colours start from: they drift all the time (see DRIFT).
const COLOURS = { tape: '#e5718f', drum: '#d0694a', tap: '#cfc8bd', bass: '#7d6cf0', cello: '#4fc4b4', piano: '#f0c27a', marimba: '#f0976a', fluteshort: '#eab0d0', clarinetshort: '#d9a0e6', hornshort: '#e6b890', zither: '#e8a0a0', psaltery: '#a8e8c8', breath: '#7fb0e8', harp: '#9fd6a8', kalimba: '#c6dc62', vibes: '#f2e58c', bowed: '#b795f2', clink: '#bfe6f2', strings: '#e88fdc', organ: '#7fdfe6', harmonica: '#a6e07a', bassoonshort: '#d6b36a' }
const DRIFT = { minutes: 7.5, arc: 140, every: 0.25, ground: [0.19, 0.042], apart: 150 } // minutes for the palette to go once round the colour wheel; how much of the wheel it covers at any moment, in degrees; seconds between one colour being redrawn and the next; and how light and how strong the dark background is, and how far round the wheel from the middle of the palette
const HEIGHTS = { kick: 0, low: 0.08, slap: 0.26, slap2: 0.24, snare: 0.3, rim: 0.34, shakeSlap: 0.86, guiroHit: 0.82, tsk: 0.9, box: 0.3, log: 0.36, conga: 0.4, congaMute: 0.44, slit0: 0.42, slit1: 0.48, slit2: 0.54, slit3: 0.6, bongoLow: 0.52, quinto: 0.58, bongoMute: 0.62, bongoHigh: 0.68, drawer: 0.4, tap: 0.74, wood: 0.8, scrape: 0.84, rub: 0.88, shakeDown: 0.95, shakeUp: 1 } // drums have no notes, so roughly low to high; the everyday things not named sit at 0.76
const $ = id => document.getElementById(id)
const Ctx = window.AudioContext || window.webkitAudioContext
if (navigator.audioSession) navigator.audioSession.type = 'playback' // iPad: treat this as music, not as a page's sound effect

let ctx, bank, wanted = '', coming = [], player, composer, seed, kind = '', from = 0, waiting, offset = 0, playing = false, timer, filled = 0, careful = 0, slipped = 0
const newSeed = () => 1000 + Math.floor(Math.random() * 9000)

let label = '', notice = '' // at the bottom: the piece and how far into its music we are, or a message in its place
function name() {
  const mins = composer ? ' · ' + Math.floor(Math.max(0, ctx.currentTime - offset) / 60) + ' min' : '' // the sound's own clock, so it waits during a pause
  const now = notice || (kind ? EXPERIMENTS[kind].title : 'Piece') + ' ' + seed + mins
  if (now !== label) $('name').textContent = label = now
}

// A piece can be opened part of the way in: #1002-7 on the end of the address is piece 1002 from its 7th minute, and #1002-7-5 from 7.5 minutes
// (only letters, digits and hyphens are sure to reach a Claude page; #1002@7.5 is understood too). An experiment has its name in front: #melt-4821, #melt-4821-3.
const asked = () => { const [, k = '', s, m] = location.hash.match(/^#(?:([a-z]+)-)?(\d+)(?:[@-](\d+(?:[.-]\d+)?))?$/) ?? []; return { kind: EXPERIMENTS[k] ? k : '', seed: k && !EXPERIMENTS[k] ? 0 : +s || 0, from: Math.min(+(m ?? '').replace('-', '.') || 0, 240) } }
function ahead(s, minute, k = '') { const c = piece(k, s); while (c.time < minute * 60) c.next(); return c } // the music up to there is worked out, unheard, in a moment
function begin(s, minute = 0, c = ahead(s, minute, kind), k = kind) {
  if (player) { const old = player.out, t = ctx.currentTime; old.gain.setValueAtTime(old.gain.value, t); old.gain.linearRampToValueAtTime(0, t + 0.6); const p = player; p.close(); setTimeout(() => { for (const x of p.live) x.stop(); old.disconnect() }, 900) }
  seed = s; kind = k; from = minute; composer = c; player = new Player(ctx, bank.list); wanted = ''; offset = ctx.currentTime + 0.3 - c.time; newScore()
  for (const t of c.loops()) player.tape(t).catch(() => {}) // loops of tape already going round at that point
  notice = ''; name(); try { history.replaceState(null, '', '#' + (kind && kind + '-') + seed + (from ? '-' + String(from).replace('.', '-') : '')) } catch {} // keeps the piece number in the address
}
function tend() { // fetch what the piece needs next, let go of what it has finished with
  const needs = composer.needs(), key = needs.join()
  if (key === wanted) return
  wanted = key; bank.keep([...needs, ...coming]); bank.need(needs).catch(() => setTimeout(() => { if (wanted === key) wanted = '' }, 20000)) // if a fetch fails, the music goes on without it and it is tried again
}
const lead = () => document.hidden ? AHEAD : performance.now() < careful ? Math.min(AHEAD, Math.max(LEAD.near, LEAD.times * slipped)) : LEAD.near
function fill() {
  if (!playing) return
  const wall = performance.now(), gap = (wall - filled) / 1000; if (filled && !document.hidden && gap > LEAD.slip) { slipped = wall < careful ? Math.max(slipped, gap) : gap; careful = wall + LEAD.careful * 1000 } filled = wall
  tend()
  if (document.hidden) tidy(ctx.currentTime) // a hidden page isn't drawn, so tidy here too
  if (offset + composer.time < ctx.currentTime) offset = ctx.currentTime + 0.1 - composer.time // after a hold-up, carry on from here
  while (offset + composer.time < ctx.currentTime + AHEAD) {
    const step = composer.next(); if (step.forget) bank.forget()
    for (const t of step.tapes ?? []) player.tape(t).catch(() => {}) // a loop of tape is recorded now, to be heard from the next phrase
    for (const e of step.ends ?? []) { const at = offset + e.at; player.book(e, at, true); for (const x of notes) if (x.loop === e.loop && x.hold && x.at < at && x.at + x.hold > at) x.hold = at - x.at + e.secs }
    for (const n of step.notes) { const at = offset + n.at; player.book(n, at); write(n, at) }
  }
  player.hand(ctx.currentTime + lead(), ctx.currentTime)
}
async function play() {
  await ctx.resume(); if (!composer) begin(seed, from, waiting)
  playing = true; filled = 0; apart = 16; fill(); clearInterval(timer); timer = setInterval(fill, 250); show(); wake()
}
async function pause() { playing = false; clearInterval(timer); show(); wake(); await ctx.suspend() }
function show() {
  if (playing && !document.body.classList.contains('begun')) { const b = $('play'), had = document.activeElement === b; document.body.classList.add('begun'); $('foot').prepend(b); if (had) b.focus({ preventScroll: true }) } // out of the middle once the music starts
  $('play').textContent = playing ? 'Pause' : 'Play'
  if ('mediaSession' in navigator) navigator.mediaSession.playbackState = playing ? 'playing' : 'paused'
}

// While the music plays the buttons and words fade away; a touch, the mouse or a key brings them back.
let resting, waking = false
const idle = () => document.body.classList.contains('idle')
function wake() {
  document.body.classList.remove('idle'); clearTimeout(resting)
  resting = setTimeout(() => { if (!playing) return; if ($('fresh').disabled || notice) wake(); else document.body.classList.add('idle') }, 5000)
}
for (const e of ['pointermove', 'keydown', 'focusin']) addEventListener(e, wake)
addEventListener('pointerdown', () => { waking = idle(); wake() })
addEventListener('click', e => { if (waking) { waking = false; e.stopPropagation(); e.preventDefault() } }, true) // the touch that brings the buttons back must not also press one

// A moving score made of soft dots. Each instrument has a band across the screen, the lowest at the bottom; its notes drift in from
// the right, light up as they cross a faint still line, just as they are heard, and fade on their way out to the left.
const SCORE = { ahead: 3.5, across: 17.5, narrow: 10, fastest: 75, glide: 1.6, linger: 20 } // seconds of coming notes shown (less than AHEAD), seconds from edge to edge (on a phone held upright, fewer, so that quick notes stand apart), points a second at most, how slowly bands move, and how long a visitor's band stays
const ALWAYS = ['perc', 'bass', 'cello', 'bowed'], SHARE = { perc: 1.1, bass: 0.7, bowed: 0.8, breath: 0.8 } // bands every piece has; how tall some are, against 1
const view = $('view'), g = view.getContext('2d'), still = matchMedia('(prefers-reduced-motion: reduce)'), blurs = {}
let notes = [], bands = new Map(), old = [], width = 0, height = 0, floor = 0, drawn = 0, clock = 0, speed = 1, line = 0
let pace = PACE.full, offered = 0, apart = 16, cost = 0, slowTill = 0, fullSince = 0, goes = 0 // how often the picture is drawn, and what that is judged by
// Colours by lightness, strength and hue (OKLCH), in which turning the hue keeps a colour as light as it was.
function fromHex(hex) {
  const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255).map(v => v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b), m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b), s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b)
  const x = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s, y = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s
  return { light: 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, strong: Math.hypot(x, y), hue: (Math.atan2(y, x) * 180 / Math.PI + 360) % 360 }
}
function toHex(light, strong, hue) {
  for (let c = strong; ; c -= 0.005) { // a colour too strong for the screen is made a little paler until it fits
    const x = Math.max(0, c) * Math.cos(hue * Math.PI / 180), y = Math.max(0, c) * Math.sin(hue * Math.PI / 180)
    const l = (light + 0.3963377774 * x + 0.2158037573 * y) ** 3, m = (light - 0.1055613458 * x - 0.0638541728 * y) ** 3, s = (light - 0.0894841775 * x - 1.291485548 * y) ** 3
    const rgb = [4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s, -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s]
    if (c <= 0 || rgb.every(v => v > -0.0005 && v < 1.0005)) return '#' + rgb.map(v => Math.round(255 * Math.max(0, Math.min(1, v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055))).toString(16).padStart(2, '0')).join('')
  }
}
const BASE = Object.fromEntries(Object.entries(COLOURS).map(([c, hex]) => [c, fromHex(hex)])), NAMES = Object.keys(COLOURS)
const middle = () => Date.now() / 60000 / DRIFT.minutes % 1 * 360 // the hue in the middle of the palette now: by the clock, so it never jumps and each visit finds another
function tint(c) { // one sharp-edged dot per colour, drawn once and reused, which is much lighter than drawing each afresh
  const b = blurs[c] ??= document.createElement('canvas'), x = b.getContext('2d'), { light, strong, hue } = BASE[c], colour = toHex(light, strong, middle() + (hue / 360 - 0.5) * DRIFT.arc); if (b.width !== 64) b.width = b.height = 64
  const soft = x.createRadialGradient(32, 32, 0, 32, 32, 32); for (let i = 0; i <= 32; i++) { const r = i / 32; soft.addColorStop(r, colour + Math.round(255 * (1 - 0.22 * r * r) / (1 + (r / 0.84) ** 22) * (1 - r ** 12)).toString(16).padStart(2, '0')) } // brightest in the middle, with a narrow soft edge
  x.clearRect(0, 0, 64, 64); x.fillStyle = soft; x.fillRect(0, 0, 64, 64)
}
function paintGround() { const c = toHex(...DRIFT.ground, middle() + DRIFT.apart); document.documentElement.style.setProperty('--ground', c); document.querySelector('meta[name=theme-color]').content = c }
let turned = 0, turn = 0
function drift(wall) { // one colour at a time, a step too small to see, so the drift costs next to nothing
  if (wall - turned > 5000) { NAMES.forEach(tint); paintGround(); turned = wall; return } // the first time, or after the page was away
  if (wall - turned < DRIFT.every * 1000) return
  turned = wall; if (turn === NAMES.length) paintGround(); else tint(NAMES[turn]); turn = (turn + 1) % (NAMES.length + 1)
}
NAMES.forEach(tint); paintGround()
const between = x => Math.max(0, Math.min(1, x)), range = (part, voice) => part === 'bass' ? { low: composer.deep().low, high: composer.deep().top } : composer.reach(part, voice)
function band(part) { let b = bands.get(part); if (!b) bands.set(part, b = { until: 0 }); return b }
function newScore() { // the last piece's notes fade away where they are
  if (notes.length) old.push({ notes, bands, left: 1 }); notes = []; bands = new Map()
}
function write(n, at) { // a note takes its place in its band: its height by pitch, a dot if short and a streak if held
  if (n.part === 'tape') { const b = band('tape'), hold = n.run ?? 0; b.pitch = 61; b.until = Math.max(b.until, at + hold); return void notes.push({ b, up: n.high, at, hold, loop: n.loop, place: n.step ?? 0, vel: n.vel, colour: 'tape', size: hold ? 0.75 : 0.8, light: hold ? 0.55 : 0.85 }) } // a loop going round is a ribbon; cut up, a dot for each piece
  if (n.lands) at += n.lands // played backwards, it is heard most at its end
  const b = band(n.part), q = n.hit ? null : range(n.part, n.voice), up = n.hit ? n.height ?? HEIGHTS[n.hit] ?? 0.76 : between((n.midi - q.low) / (q.high - q.low)), big = n.hit === 'kick' || n.hit === 'low'
  if (q) b.pitch = (q.low + q.high) / 2 // the instrument playing this part can change, and its band then moves
  const hold = n.long ?? (n.cut || !n.hold ? 0 : n.hold)
  b.until = Math.max(b.until, at + hold); notes.push({ b, up, at, hold, place: n.step ?? 0, vel: n.vel, colour: n.hit ? big ? 'drum' : 'tap' : n.part, size: big ? 1.15 : n.hit ? 0.4 : n.cut ? 0.7 : hold ? 0.8 : 1.15 - 0.3 * up, light: big ? 0.6 : n.hit ? 0.55 : hold ? 0.6 : 0.9 })
}
function tidy(now) { notes = notes.filter(n => now < n.at + n.hold + line / speed + 1) }
function arrange(now, gone) { // which bands there are, and where; they glide rather than jump
  for (const part of [...(composer.always ?? ALWAYS), ...composer.cast]) { const b = band(part); b.wanted = true; if (b.pitch === undefined && part !== 'perc') { const q = range(part); b.pitch = (q.low + q.high) / 2 } }
  const here = [...bands].filter(([p, b]) => { const stay = b.wanted || now < b.until + line / speed + SCORE.linger; b.wanted = false; if (!stay) bands.delete(p); return stay }).sort(([, a], [, b]) => (a.pitch ?? 0) - (b.pitch ?? 0))
  const top = 14, total = here.reduce((t, [p]) => t + (SHARE[p] ?? 1), 0), ease = 1 - Math.exp(-gone / SCORE.glide); let y = floor
  for (const [part, b] of here) { const tall = (floor - top) * (SHARE[part] ?? 1) / total; if (b.y === undefined) { b.y = y; b.tall = tall } b.y += (y - b.y) * ease; b.tall += (tall - b.tall) * ease; y -= tall }
}
function blob(colour, x, y, r, light, long = 0) { // a dot, or a streak this long, starting at x
  const s = blurs[colour]; g.globalAlpha = Math.min(1, light)
  if (long < 1) return g.drawImage(s, x - r, y - r, 2 * r, 2 * r)
  g.drawImage(s, 0, 0, 32, 64, x - r, y - r, r, 2 * r); g.drawImage(s, 31, 0, 2, 64, x, y - r, long, 2 * r); g.drawImage(s, 32, 0, 32, 64, x + long, y - r, r, 2 * r)
}
function paint(list, now, calm, share) {
  for (const n of list) {
    const b = n.b; if (b.y === undefined) continue
    const age = now - n.at, r = Math.max(2, Math.min(15, b.tall * 0.2, 2.5 + speed * 0.105) * n.size * (0.75 + 0.4 * n.vel)), pad = Math.min(b.tall * 0.2, 14), y = b.y - pad - n.up * (b.tall - 2 * pad), loud = n.light * (0.35 + 0.65 * n.vel) * share
    if (calm) { // reduced motion: nothing slides; a note lights in a place of its own
      const over = age - n.hold; if (age < 0 || over > 2) continue
      blob(n.colour, width * (0.06 + 0.88 * n.place), y, r * 1.2, loud * Math.min(1, age / 0.15) * (over > 0 ? (1 - over / 2) ** 1.6 : 1)); continue
    }
    const x = line - age * speed, long = n.hold && Math.max(2, n.hold * speed - 1.5 * r); if (x - r > width || x + long + r < 0) continue
    const over = age - n.hold, lit = age < 0 ? 0 : over < 0 ? Math.min(1, age / 0.25) : Math.exp(-over / 0.9) // full as it is heard, then dying down
    const edge = between((x + long) / (line * 0.55)) * between((width - x) / 40 + 0.15) // fades out towards the left, and comes in softly on the right
    blob(n.colour, x, y, r * (1 + 0.3 * (n.hold ? 0 : lit)), loud * edge * ((age < 0 ? 0.42 : 0.58) + (n.hold ? 0.3 : 0.6) * lit), long)
    if (n.hold && age > 0 && over < 0.5) blob(n.colour, Math.min(line, x + long), y, r * 1.5, 0.6 * loud * (over < 0 ? Math.min(1, age / 0.4) : 1 - over * 2)) // a held note glows where it meets the line
  }
}
function steady(wall) { // a phone that is falling behind gets about 15 pictures a second, which leaves more of it for the sound
  if (pace === PACE.full) {
    if (playing && (apart > PACE.behind || cost > PACE.heavy)) { if (wall - fullSince < 10000) goes = Math.min(goes + 1, PACE.waits.length - 1); pace = PACE.slow; slowTill = wall + PACE.waits[goes] * 1000 }
    else if (wall - fullSince > PACE.settled * 1000) goes = 0
  } else if (wall > slowTill) { pace = PACE.full; fullSince = wall; apart = 16; cost = 0 }
}
function draw() {
  requestAnimationFrame(draw); const wall = performance.now(), gone = Math.min(1, (wall - drawn) / 1000), since = wall - offered; offered = wall
  if (playing && pace === PACE.full) apart += (Math.min(since, 100) - apart) * 0.05 // how far apart the browser's offers to draw come, smoothed; one long wait counts for little, so only a phone that stays slow is called behind. Judged only while playing at full speed: some browsers offer less often when less is changing
  if (gone < pace) return // 30 pictures a second at most: plenty for slow light, and less work
  drawn = wall; name(); drift(wall); steady(wall)
  const w = innerWidth, h = innerHeight, dpr = Math.min(1.5, devicePixelRatio || 1)
  if (w !== width || h !== height || view.width !== Math.round(w * dpr)) {
    width = w; height = h; view.width = Math.round(w * dpr); view.height = Math.round(h * dpr); speed = Math.min(SCORE.fastest, w / (SCORE.narrow + (SCORE.across - SCORE.narrow) * between((w - 430) / 570))); line = w - SCORE.ahead * speed
    for (const b of bands.values()) b.y = undefined
  }
  const under = document.querySelector('.low').getBoundingClientRect().top - 10; if (Math.abs(under - floor) > 1) floor = under // the score stays clear of the buttons
  g.setTransform(dpr, 0, 0, dpr, 0, 0); g.globalCompositeOperation = 'source-over'; g.clearRect(0, 0, w, h); if (!composer) return
  // The sound's own clock moves in small jumps and runs ahead of what is heard, so follow it smoothly, less the delay on its way to the ears.
  const heard = ctx.currentTime - (ctx.outputLatency || 0), off = heard - clock - (ctx.state === 'running' ? gone : 0)
  if (ctx.state === 'running') clock += gone; clock = Math.abs(off) > 0.3 ? heard : clock + off * (1 - Math.exp(-gone / 0.5))
  tidy(clock); arrange(clock, gone); g.globalCompositeOperation = 'lighter'
  const calm = still.matches
  if (!calm && document.body.classList.contains('begun')) { const l = g.createLinearGradient(0, 10, 0, floor); l.addColorStop(0, '#dcd8d000'); l.addColorStop(0.12, '#dcd8d026'); l.addColorStop(0.88, '#dcd8d026'); l.addColorStop(1, '#dcd8d000'); g.globalAlpha = 1; g.fillStyle = l; g.fillRect(line - 0.75, 10, 1.5, floor - 10) }
  old = old.filter(o => { paint(o.notes, clock, calm, o.left); return (o.left -= gone / 1.2) > 0 }); paint(notes, clock, calm, 1)
  g.globalAlpha = 1; cost += (performance.now() - wall - cost) * 0.1
}

$('play').onclick = () => playing ? pause() : play()
async function go(s, minute = 0, start = true, k = '', b = $('fresh')) { // the piece playing carries on until the new one's recordings are here
  const keys = [$('fresh'), $('lab')]; if (b.disabled) return; for (const x of keys) x.disabled = true; const says = b.textContent, c = ahead(s, minute, k); coming = c.needs()
  try { await bank.need(coming, p => { b.textContent = Math.round(p * 100) + '%' }); begin(s, minute, c, k); if (start) play() } catch { notice = 'That piece did not load. Try again.'; setTimeout(() => { notice = '' }, 8000) }
  coming = []; b.textContent = says; for (const x of keys) x.disabled = false
}
$('fresh').onclick = () => go(newSeed())
let lastLab = ''
$('lab').onclick = () => { const l = Object.keys(EXPERIMENTS).filter(k => k !== (kind || lastLab)); go(newSeed(), 0, true, lastLab = l[Math.floor(Math.random() * l.length)], $('lab')) } // an experiment, never the same kind twice running
addEventListener('hashchange', () => { const a = asked(); if (a.seed && (a.seed !== seed || a.from !== from || a.kind !== kind)) go(a.seed, a.from, playing, a.kind) }) // a piece and minute typed into the address
document.addEventListener('visibilitychange', () => { filled = 0; if (document.hidden) fill(); else if (playing && ctx.state !== 'running') ctx.resume() }) // as the page is hidden, hand over everything worked out so far, before its timer slows
if ('mediaSession' in navigator) { navigator.mediaSession.setActionHandler('play', play); navigator.mediaSession.setActionHandler('pause', pause); if (window.MediaMetadata) navigator.mediaSession.metadata = new MediaMetadata({ title: 'Driftwood' }) }

ctx = new Ctx({ latencyHint: 'playback' }); { const a = asked(); seed = a.seed || newSeed(); kind = a.seed ? a.kind : ''; from = a.seed ? a.from : 0 } draw()
try {
  bank = await openBank(ctx); waiting = ahead(seed, from, kind); await bank.need(waiting.needs(), p => { $('play').textContent = Math.round(p * 100) + '%' })
  $('play').disabled = $('fresh').disabled = $('lab').disabled = false; show()
} catch (e) { $('play').textContent = 'Reload'; $('play').disabled = false; $('play').onclick = () => location.reload(); notice = 'The recordings did not load.' }
window.listening = { get state() { return { playing, ctx: ctx.state, time: composer?.time, now: ctx.currentTime, offset, live: player?.live.size, missed: player?.missed, late: player?.late, waiting: player?.queue.length, filters: player?.tones.size, lead: lead(), pictures: Math.round(1 / pace), apart: Math.round(apart), cost: +cost.toFixed(1), held: bank?.held(), needs: composer?.needs(), tapes: composer?.tapes.map(L => ({ id: L.id, mode: L.mode, rate: L.rate, ready: !!player?.loops.get(L.id)?.buffer })) } } }
