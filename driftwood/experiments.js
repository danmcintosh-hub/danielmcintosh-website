// Experiments: pieces that leave the usual rules behind, each built round one odd idea (ROADMAP item 54). They use the same player
// and recordings as the ordinary pieces and hand over their notes in the same form, so the page plays them the same way. Like an
// ordinary piece, each is worked out from its number alone. Every experiment keeps its numbers at the top of its own part of this file.
// Limits that hold even here: nothing suddenly loud, nothing harsh going round unchanged for long, and no recording that isn't asked for in needs().
import { Composer, random } from './composer.js'

const hem = (x, a, b) => Math.max(a, Math.min(b, x)), wrap = (a, n) => ((a % n) + n) % n, smooth = x => { x = hem(x, 0, 1); return x * x * (3 - 2 * x) }
const SCALES = { major: [0, 2, 4, 5, 7, 9, 11], lydian: [0, 2, 4, 6, 7, 9, 11], mixolydian: [0, 2, 4, 5, 7, 9, 10], dorian: [0, 2, 3, 5, 7, 9, 10] }
const SLICE = 0.5 // seconds of music handed over at a time

class Lab { // what the experiments share: dice of their own, and notes worked out a stretch at a time and given out in order
  constructor(seed, salt) { this.seed = seed; this.r = random(seed ^ salt); this.time = 0; this.made = 0; this.line = []; this.given = 0; this.tapes = []; this.always = [] }
  pick(l) { return l[Math.floor(this.r() * l.length)] }
  between([a, b]) { return a + this.r() * (b - a) }
  int([a, b]) { return a + Math.floor(this.r() * (b - a + 1)) }
  mixed(l) { l = [...l]; for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(this.r() * (i + 1)); [l[i], l[j]] = [l[j], l[i]] } return l }
  next() {
    const start = this.time, end = start + SLICE, notes = []
    while (this.made < end) { this.line = this.line.slice(this.given); this.given = 0; this.more(); this.line.sort((a, b) => a.at - b.at) }
    while (this.given < this.line.length && this.line[this.given].at < end) notes.push(this.line[this.given++])
    this.time = end; return { time: start, length: SLICE, notes }
  }
  loops() { return [] } // no loops of tape
  needs() { return this.uses }
  get cast() { return this.parts } // the bands of the picture
  reach(part) { return this.ranges[part] ?? { low: 48, high: 84 } }
  deep() { const q = this.reach('bass'); return { low: q.low, high: q.high, top: q.high } }
}

// ---- Melt: slow chords that sag in pitch together, very gradually, until they settle in a new key, and start again from there.
const MELT = {
  modes: ['major', 'lydian', 'mixolydian', 'dorian'],
  low:  { bassoon: [34, 50, 4.2], cello: [36, 52, 4.2], horn: [36, 52, 3.4] }, // who may play each line: lowest note, highest, and seconds a note is held (as long as its recordings allow)
  mid:  { cello: [48, 64, 4.2], viola: [52, 69, 5.4], organ: [48, 67, 4.3], clarinet: [52, 70, 6], sax: [50, 67, 3.7], horn: [48, 64, 3.4] },
  high: { bowed: [62, 81, 5.5], viola: [62, 79, 5.4], flute: [66, 84, 6], recorder: [62, 79, 4.3], glass: [75, 86, 8], organ: [60, 79, 4.3] },
  lap: 0.9, breath: [0, 0.8], rest: 0.12, rests: [2.5, 5],   // a line's next note begins this long before the last one ends, give or take; and now and then an upper line rests
  chord: [9, 14],                  // seconds on each chord
  still: [30, 55], sag: [22, 40],  // seconds in tune, then seconds sagging
  by: [1, 2, 2, 3, 3, 4],          // half steps it sags by
  vel: { low: 0.66, mid: 0.56, high: 0.48 }, loud: 2.6,
  drops: { voices: ['harp', 'piano', 'vibes', 'kalimba', 'zither'], every: [2.5, 7], low: 60, high: 84, vel: [0.3, 0.52], apart: [0.28, 0.45], loud: 1.8 }, // a few plucked notes falling through it
}
class Melt extends Lab {
  constructor(seed) {
    super(seed, 0x4d454c54); const M = MELT
    this.tonic = this.int([0, 11]); this.mode = this.pick(M.modes)
    const low = this.pick(Object.keys(M.low)), mids = Object.keys(M.mid).filter(k => k !== low), a = this.pick(mids), b = this.pick(mids.filter(k => k !== a)), high = this.pick(Object.keys(M.high).filter(k => ![low, a, b].includes(k)))
    const line = (part, kind, name, pan, next) => { const [lo, hi, hold] = M[kind][name]; return { part, kind, voice: name, low: lo, high: hi, hold, pan, next, last: null, until: 0 } }
    this.lines = [line('bass', 'low', low, 0, 0), line('cello', 'mid', a, -0.45, this.between([2, 4])), line('organ', 'mid', b, 0.45, this.between([5, 8])), line('bowed', 'high', high, this.r() < 0.5 ? -0.2 : 0.2, this.between([9, 13]))]
    this.drop = this.pick(M.drops.voices); this.dropAt = this.between([12, 18])
    this.chords = []; this.sags = []; this.sunk = 0; this.sagAt = this.between(M.still); this.turns = []
    this.uses = [...new Set([low, a, b, high, this.drop])].sort(); this.parts = ['bass', 'cello', 'organ', 'bowed', this.drop]
    this.ranges = { ...Object.fromEntries(this.lines.map(l => [l.part, { low: l.low, high: l.high }])), [this.drop]: { low: M.drops.low, high: M.drops.high } }
  }
  plan(until) { // the sags to come
    const M = MELT
    while (this.sagAt < until) { const to = this.sagAt + this.between(M.sag); this.sags.push({ from: this.sagAt, to, by: this.pick(M.by) }); this.turns.push(to); this.sagAt = to + this.between(M.still) }
  }
  sag(t) { let o = this.sunk; for (const s of this.sags) o -= s.by * smooth((t - s.from) / (s.to - s.from)); return o } // how far everything has sunk by this moment, in half steps
  chordAt(t) {
    const M = MELT
    while (!this.chords.length || this.chords.at(-1).to <= t + 12) {
      const last = this.chords.at(-1), from = last?.to ?? 0
      if (this.turns.length && from >= this.turns[0]) { this.turns.shift(); if (this.r() < 0.6) this.mode = this.pick(M.modes) } // settled: perhaps another mode
      this.chords.push({ from, to: from + this.between(M.chord), root: last ? this.pick([0, 0, 3, 4, 5, 1, 2].filter(x => x !== last.root)) : 0, mode: this.mode })
    }
    return this.chords.find(c => t < c.to)
  }
  tones(c, degrees) { const S = SCALES[c.mode]; return degrees.map(d => wrap(this.tonic + S[(c.root + d) % 7], 12)) }
  more() {
    const M = MELT, c = this.chordAt(this.made), end = c.to, round = x => Math.round(x * 1000) / 1000
    for (const l of this.lines) while (l.next < end) {
      const t = l.next; this.plan(t + 60); const now = this.chordAt(t), then = this.chordAt(t + l.hold * 0.7), o = this.sag(t)
      const degrees = l.kind === 'low' ? [0, 0, 0, 4] : l.kind === 'high' ? [0, 2, 4, 6, 8] : [0, 2, 4, 6], pcs = this.tones(now, degrees), after = this.tones(then, [0, 2, 4, 6])
      let best = null, least = Infinity
      for (let p = Math.ceil(l.low - o); p <= Math.floor(l.high - o); p++) { // the written note; what is heard is lower by however far everything has sunk
        if (!pcs.includes(wrap(p, 12))) continue
        const score = Math.abs(p - (l.last ?? (l.low + l.high) / 2 - o)) + (p === l.last ? 1.5 : 0) + (this.lines.some(x => x !== l && x.until > t && x.last === p) ? 4 : 0) + (after.includes(wrap(p, 12)) ? 0 : 1.5) + 2 * this.r()
        if (score < least) { least = score; best = p }
      }
      const heard = best + o, midi = Math.round(heard), bend = []; for (let x = 0; x <= l.hold + 2; x += 0.5) bend.push([x, round(this.sag(t + x) - o)])
      this.line.push({ part: l.part, voice: l.voice, midi, cents: Math.round((heard - midi) * 100), hold: l.hold, vel: M.vel[l.kind] * (0.9 + 0.2 * this.r()), gain: M.loud, pan: l.pan, at: t, ...(bend.some(b => b[1]) && { bend }) })
      l.last = best; l.until = t + l.hold; l.next = t + l.hold - M.lap + this.between(M.breath) + (l.kind !== 'low' && this.r() < M.rest ? this.between(M.rests) : 0)
    }
    while (this.dropAt < end) { // one to three plucked notes, each as flat as everything is at that moment
      const D = M.drops, t0 = Math.max(this.dropAt, this.made), count = this.int([1, 3]), down = this.r() < 0.5, pan = this.between([-0.6, 0.6]), gap = this.between(D.apart); let t = t0, last = null
      for (let i = 0; i < count; i++, t += gap) {
        const o = this.sag(t), pcs = this.tones(this.chordAt(t), [0, 2, 4, 8]), can = []; for (let p = Math.ceil(D.low - o); p <= Math.floor(D.high - o); p++) if (pcs.includes(wrap(p, 12))) can.push(p)
        const near = last === null ? can : can.filter(p => down ? p < last && p > last - 8 : p > last && p < last + 8); if (!near.length) break
        last = last === null ? this.pick(near) : down ? near.at(-1) : near[0]; const heard = last + o, midi = Math.round(heard)
        this.line.push({ part: this.drop, midi, cents: Math.round((heard - midi) * 100), vel: this.between(D.vel), gain: D.loud, pan, at: t })
      }
      this.dropAt = t0 + this.between(D.every)
    }
    this.made = end
    while (this.sags.length && this.sags[0].to < this.made - 30) this.sunk -= this.sags.shift().by
    while (this.chords.length > 1 && this.chords[0].to < this.made - 30) this.chords.shift()
  }
}

// ---- Out of step: two instruments play the same short figure; one pulls ahead a note at a time, so it drifts apart, makes new
// patterns, and at last comes back together. Then a new figure. (After Steve Reich's phase pieces.)
const PHASE = {
  voices: { marimba: [48, 84], vibes: [55, 84], piano: [48, 84], harp: [48, 84], kalimba: [59, 78], zither: [50, 80], balafon: [61, 84] }, // who may play the figure, and their ranges
  low: 57, high: 79,               // the figure stays in here: nothing high and glassy
  lengths: [8, 8, 10, 12],         // notes in the figure
  step: [0.15, 0.19],              // seconds from note to note
  lock: [3, 4], shift: [2, 3],     // times round in step, then times round while one of them gains a note
  scales: [[0, 2, 4, 7, 9], [0, 3, 5, 7, 10], [0, 2, 5, 7, 9], [0, 2, 3, 7, 9], [0, 2, 3, 5, 7, 9]],
  same: 0.5,                       // chance that both play the same instrument
  vel: { low: 0.56, high: 0.48, first: 0.74, third: 0.5, bass: 0.66, drone: 0.4 }, ring: 2.5, // ring: a note makes way after this many steps
  third: 3,                        // from this stage on, a third instrument picks out a few notes of the figure, others each stage
  drones: ['cello', 'organ', 'clarinet', 'viola'], hold: 4, every: 3.2,
  keys: [0, 5, 7, -2, 3],          // how far the home note moves for the next figure
  loud: 1.5, lift: { kalimba: 1.4, harp: 1.3, vibes: 1.15, piano: 0.75 }, // some are quieter as recorded
}
class Phase extends Lab {
  constructor(seed) {
    super(seed, 0x50484153); const P = PHASE; this.tonic = this.int([0, 11]); this.cycles = 0
    this.parts = ['bass', 'cello', 'harp', 'piano', 'vibes']; const fig = { low: P.low - 2, high: P.high + 2 }
    this.ranges = { bass: { low: 31, high: 50 }, cello: { low: 45, high: 64 }, harp: { low: P.low - 14, high: P.high - 10 }, piano: fig, vibes: fig }
    this.hands = this.choose(); this.uses = [...new Set(['bass', ...Object.values(this.hands)])].sort()
  }
  choose() { // who plays a figure: the two, the third, and the long notes. Chosen one figure ahead, so their recordings are here in time
    const P = PHASE, names = Object.keys(P.voices), a = this.pick(names), b = this.r() < P.same ? a : this.pick(names.filter(n => n !== a))
    return { a, b, c: this.pick(names.filter(n => n !== a && n !== b && n !== 'kalimba' && n !== 'balafon')), drone: this.pick(P.drones) }
  }
  fit(voice, midi) { const [lo, hi] = PHASE.voices[voice]; while (midi < lo) midi += 12; while (midi > hi) midi -= 12; return midi }
  more() {
    const P = PHASE, t0 = this.made, out = this.line
    if (this.cycles++) this.tonic = wrap(this.tonic + this.pick(P.keys), 12)
    const scale = this.pick(P.scales), step = this.between(P.step), L = this.pick(P.lengths), lock = L === 12 ? 3 : this.int(P.lock), shift = L === 12 ? 2 : this.int(P.shift)
    const { a, b, c, drone } = this.hands; this.hands = this.choose(); this.uses = [...new Set(['bass', a, b, c, drone, ...Object.values(this.hands)])].sort()
    const pool = []; for (let p = P.low; p <= P.high; p++) if (scale.includes(wrap(p - this.tonic, 12))) pool.push(p)
    const half = Math.ceil(pool.length / 2), lows = this.mixed(pool.slice(0, half)).slice(0, 3), highs = this.mixed(pool.slice(half)).slice(0, this.int([2, 3]))
    const row = (from, n) => { const l = []; for (let i = 0; i < n; i++) { const can = from.filter(p => p !== l[i - 1] && (i < n - 1 || p !== l[0])); l.push(this.pick(can.length ? can : from)) } return l }
    const lo = row(lows, L / 2), hi = row(highs, L / 2), figure = Array.from({ length: L }, (_, i) => i % 2 ? hi[(i - 1) / 2] : lo[i / 2]) // the two hands in turn
    const note = (part, voice, i, t, pan, soft = 1) => out.push({ part, voice, midi: this.fit(voice, figure[i % L]), vel: (i % L === 0 ? P.vel.first : i % 2 ? P.vel.high : P.vel.low) * soft * (0.95 + 0.1 * this.r()), gain: P.loud * (P.lift[voice] ?? 1), damp: P.ring * step, pan, at: t })
    const alone = 2 * L, stage = (lock + shift) * L, both = L * stage + 2 * L, begin = t0 + alone * step, fade = this.cycles === 1 ? 2 * L : 0
    for (let i = 0; i < alone + both; i++) note('piano', a, i, t0 + i * step, -0.6, i < fade ? 0.4 + 0.6 * i / fade : 1) // the one that keeps time: alone at first
    let t = begin, j = 0 // the other joins in step, then gains a note, stage after stage, until it is a whole figure ahead: together again
    for (let s = 0; s < L; s++) {
      for (let k = 0; k < lock * L; k++, t += step) note('vibes', b, j++, t, 0.6)
      const n = shift * L + 1, gap = step * shift * L / n; for (let k = 0; k < n; k++, t += gap) note('vibes', b, j++, t, 0.6)
    }
    for (let k = 0; k < 2 * L; k++, t += step) note('vibes', b, j++, t, 0.6)
    const end = begin + both * step, roots = [0]; for (let s = 1; s < L; s++) roots.push(s === L - 1 ? 0 : this.pick(scale.filter(x => x !== roots[s - 1]))); roots.push(0) // the ground moves under the figure, stage by stage, and comes home
    const rootAt = x => roots[hem(Math.floor((x - begin) / (stage * step)), 0, L)], lowest = x => 33 + wrap(this.tonic + rootAt(x) - 33, 12)
    for (let i = 0, x = t0 + L * step; x < end - 0.01; i++, x += L * step) out.push({ part: 'bass', midi: lowest(x) + (i % 4 === 3 ? 7 : 0), vel: P.vel.bass, gain: P.loud, pan: 0, at: x }) // a low note as each figure begins
    for (let x = begin + stage * step, i = 0; x < end - stage * step; x += P.every, i++) out.push({ part: 'cello', voice: drone, midi: lowest(x) + 12 + (i % 2 ? 7 : 0), hold: P.hold, vel: P.vel.drone, gain: P.loud, pan: i % 2 ? 0.25 : -0.25, at: x }) // and a soft long note, but not at the start or as they come back together
    for (let s = P.third; s < L; s++) { // the third picks out a few notes of the figure while the two are in step
      const keep = this.mixed(Array.from({ length: L }, (_, i) => i)).slice(0, this.int([2, 4])), from = alone + s * stage
      for (let i = from; i < from + lock * L; i++) if (keep.includes(i % L)) out.push({ part: 'harp', voice: c, midi: this.fit(c, figure[i % L] - 12), vel: P.vel.third, gain: P.loud * (P.lift[c] ?? 1), pan: 0, at: t0 + i * step })
    }
    this.made = end + L * step // a breath before the next figure
  }
}

// ---- Kitchen: a dance piece with no instruments at all. A drawer shut is the drum, a bowl slowed right down is the bass,
// bowls play the tune, and keys, coins, cutlery, a camera and a dripping tap keep time.
const KITCHEN = {
  bpm: [110, 124], swing: [0, 0.14], bars: 8,
  thuds: [[0, 4, 8, 12], [0, 4, 8, 12], [0, 6, 8, 14], [0, 3, 8, 11], [0, 4, 10, 12], [0, 7, 8, 12]], // where the drawer falls in a bar of 16 steps
  claps: [[4, 12], [4, 12], [4, 11, 12], [4, 12, 15]],
  basses: [[2, 6, 10, 14], [2, 5, 10, 13], [3, 6, 11, 14], [2, 7, 10, 15], [2, 3, 10, 11]],
  leaps: [0, 0, 7, 12, 10],        // the bass's notes above the ground note
  roots: [0, -2, 5, 3, -4],        // where the ground note may move
  scale: [0, 3, 5, 7, 10],
  low: 33, tune: [59, 81], clinks: [84, 98], pad: [75, 86],
  kinds: { key: 'desk', shutter: 'desk', tick: 'desk', snip: 'desk', fork: 'kitchen', spoon: 'kitchen', drawer: 'kitchen', drip: 'kitchen', keyring: 'pocket', coin: 'pocket', zip: 'pocket' },
  pans: { key: -0.35, shutter: 0.12, tick: 0.4, snip: -0.5, fork: 0.6, spoon: -0.12, drawer: 0, drip: 0, keyring: 0.55, coin: -0.6, zip: 0.3 },
  heights: { drawer: 0.06, spoon: 0.3, shutter: 0.36, zip: 0.48, fork: 0.58, drip: 0.66, key: 0.74, coin: 0.8, snip: 0.86, tick: 0.92, keyring: 0.98 }, // in the picture
  loud: { thud: 2.4, under: 2.6, bass: 2.4, clap: 1.1, hats: 2, shake: 4, tune: 3, clink: 2.5, pad: 3.6, drip: 2, bell: 2 }, // set by measuring the finished sound: these things are far quieter than drums
}
class Kitchen extends Lab {
  constructor(seed) {
    super(seed, 0x4b495443); const K = KITCHEN
    this.tonic = this.int([0, 11]); this.step = 15 / this.between(K.bpm); this.swing = this.between(K.swing); this.root = 0; this.sections = 0
    this.order = this.mixed(['bass', 'clap', 'tune', 'shake']); this.on = new Set(['hats']); this.phase = 'build'; this.left = 0
    this.pat = { thud: K.thuds[0], clap: this.pick(K.claps), bass: this.pick(K.basses), hats: this.int([0, 2]), shake: this.int([0, 2]), tune: this.newTune() }
    this.uses = ['bell', 'bowl', 'clink', 'desk', 'glass', 'kitchen', 'pocket']; this.parts = ['perc', 'bass', 'vibes', 'clink', 'bowed']
    this.ranges = { bass: { low: K.low, high: K.low + 24 }, vibes: { low: K.tune[0], high: K.tune[1] }, clink: { low: K.clinks[0], high: K.clinks[1] + 2 }, bowed: { low: K.pad[0] - 3, high: K.pad[1] + 3 } }
  }
  pool([lo, hi]) { const l = []; for (let p = lo; p <= hi; p++) if (KITCHEN.scale.includes(wrap(p - this.tonic - this.root, 12))) l.push(p); return l }
  newTune() { // two bars: where its notes fall, and which notes of the scale they are (so it can move with the ground note)
    const want = this.int([6, 9]), steps = new Set([this.pick([0, 2, 3])]); while (steps.size < want) { const s = this.int([0, 31]); if (s % 2 === 0 || this.r() < 0.45) steps.add(s) }
    const size = this.pool(KITCHEN.tune).length; let i = this.int([2, size - 3]); return [...steps].sort((a, b) => a - b).map(s => ({ s, i: i = hem(i + this.pick([-2, -1, -1, 1, 1, 2]), 0, size - 1) }))
  }
  plan() { // what this section has: it builds up, stays full for a while, breaks down, and slams back changed
    const K = KITCHEN, k = this.sections++; if (!k) return
    const other = (l, now) => this.pick(l.filter(x => x !== now))
    if (this.phase === 'build') { const out = ['thud', ...this.order].filter(x => !this.on.has(x)); for (let i = this.r() < 0.4 ? 2 : 1; i > 0 && out.length; i--) this.on.add(out.shift()); if (!out.length) { this.phase = 'full'; this.left = this.int([1, 2]) } }
    else if (this.phase === 'full') { if (this.left-- <= 0) this.phase = 'break'; else if (this.r() < 0.6) this.root = other(K.roots, this.root) }
    else { // out of the break
      this.pat.thud = other(K.thuds, this.pat.thud); this.pat.clap = other(K.claps, this.pat.clap); this.pat.bass = other(K.basses, this.pat.bass); this.root = other(K.roots, this.root)
      if (this.r() < 0.4) { this.phase = 'build'; this.on = new Set(['hats', 'thud']); this.order = this.mixed(this.order) } else { this.phase = 'full'; this.left = this.int([2, 3]) }
    }
    this.pat.hats = this.r() < 0.6 ? other([0, 1, 2], this.pat.hats) : this.pat.hats; this.pat.shake = other([0, 1, 2], this.pat.shake) // something changes every section
    if (this.r() < 0.35) this.pat.tune = this.newTune(); else { const size = this.pool(K.tune).length, n = this.pick(this.pat.tune); n.i = hem(n.i + this.pick([-2, -1, 1, 2]), 0, size - 1) }
  }
  more() {
    this.plan(); const K = KITCHEN, t0 = this.made, S = this.step, out = this.line, brk = this.phase === 'break', full = this.phase === 'full', on = x => !brk && this.on.has(x), P = this.pat
    const at = (bar, s) => Math.max(t0, t0 + (bar * 16 + s + (s % 2 ? this.swing : 0)) * S + (this.r() - 0.5) * 0.006)
    const hit = (kind, bar, s, vel, loud, more) => out.push({ part: 'perc', voice: K.kinds[kind], hit: kind, vel: Math.min(1, vel * (0.92 + 0.16 * this.r())), gain: loud, bright: 1, pan: K.pans[kind], height: K.heights[kind], at: at(bar, s), ...more }) // bright: a soft tick must not be a dull one
    const ground = K.low + wrap(this.tonic + this.root - K.low, 12), tune = this.pool(K.tune), high = this.pool(K.clinks), pad = this.pool(K.pad)
    const deep = (bar, s, up, vel, loud, damp) => out.push({ part: 'bass', voice: 'bowl', midi: ground + up, vel, gain: loud, damp, pan: 0, at: at(bar, s) })
    for (let bar = 0; bar < K.bars; bar++) {
      const last = bar === K.bars - 1
      if (on('thud')) for (const s of P.thud) if (!(last && s >= 12)) { hit('drawer', bar, s, 0.95, K.loud.thud, { punch: 0.8, duck: 0.2 }); deep(bar, s, 0, 0.85, K.loud.under, 0.16) } // the drawer, with a slowed bowl under it
      if (on('clap')) for (const s of P.clap) { hit('shutter', bar, s, s % 4 ? 0.5 : 0.85, K.loud.clap, { punch: 0.6 }); if (s % 4 === 0) hit('spoon', bar, s, 0.4, K.loud.clap) }
      if (on('bass')) for (const s of P.bass) deep(bar, s, this.pick(K.leaps), 0.72, K.loud.bass, 0.2)
      if (brk) { for (const s of [2, 6, 10, 14]) hit('tick', bar, s, 0.28, K.loud.hats); for (let i = this.int([2, 4]); i > 0; i--) hit('drip', bar, this.int([0, 15]), this.between([0.3, 0.6]), K.loud.drip, { pan: this.between([-0.8, 0.8]) }) }
      else if (this.on.has('hats')) for (let s = 0; s < 16; s++) {
        if (P.hats === 0) hit('tick', bar, s, s % 4 === 2 ? 0.55 : s % 2 ? 0.22 : 0.32, K.loud.hats)
        else if (P.hats === 1) { if (s % 4 === 2) hit('coin', bar, s, 0.55, K.loud.hats); else if (s % 2) hit('tick', bar, s, 0.3, K.loud.hats) }
        else { if (s % 2 === 0) hit('key', bar, s, s % 4 ? 0.5 : 0.3, K.loud.hats); if (s === 6 || s === 14) hit('snip', bar, s, 0.5, K.loud.hats) }
      }
      if (on('shake')) { for (const s of [[3, 7, 11, 15], [2, 10], [6, 7, 14, 15]][P.shake]) hit('keyring', bar, s, 0.36, K.loud.shake); if (bar % 2 && this.r() < 0.6) hit('fork', bar, this.pick([5, 9, 13]), 0.5, K.loud.shake) }
      if (on('tune') || (brk && bar >= 4)) for (const n of P.tune) if ((n.s >> 4) === bar % 2) { // the tune, two bars long; every other time its last note turns another way
        const turned = bar % 4 >= 2 && n === P.tune.at(-1) ? 1 : 0; out.push({ part: 'vibes', voice: 'bowl', midi: tune[hem(n.i + turned, 0, tune.length - 1)], vel: (brk ? 0.4 : 0.62) * (0.9 + 0.2 * this.r()), gain: K.loud.tune, pan: 0.25, at: at(bar, n.s % 16) })
      }
      if (full && bar % 4 === 3) for (const s of this.mixed([8, 10, 12, 14]).slice(0, this.int([2, 3]))) out.push({ part: 'clink', midi: this.pick(high), vel: this.between([0.25, 0.4]), gain: K.loud.clink, pan: -0.4, at: at(bar, s) }) // a few glasses answer, never the same way twice
      if (last) { for (let s = 12; s < 16; s++) hit('key', bar, s, 0.3 + 0.12 * (s - 12), K.loud.hats); if (this.r() < 0.7) hit('zip', bar, 12, 0.6, K.loud.shake) } // into the next section
    }
    if (this.sections > 1) { hit('spoon', 0, 0, 0.8, K.loud.clap); out.push({ part: 'clink', voice: 'bell', midi: 85 + wrap(this.tonic + this.root - 85, 12), vel: 0.4, gain: K.loud.bell, pan: 0.3, at: t0 }) } // each section is rung in
    if (brk) for (const bar of [0, 4]) for (const up of this.mixed(pad).slice(0, 2)) out.push({ part: 'bowed', voice: 'glass', midi: up, hold: 7, vel: 0.5, gain: K.loud.pad, pan: this.between([-0.4, 0.4]), at: at(bar, 0) }) // in the break, a rubbed glass or two
    this.made = t0 + K.bars * 16 * S
  }
}

// ---- Mirror: an ordinary piece from its beginning up to its first peak, and then all of it backwards, recordings and all, to where it
// began. Then the next piece, the same way. (Piece 4821's mirror opens as piece 4821 does, without its loops of tape.)
const MIRROR = {
  shortest: 150, longest: 240,     // seconds before it turns: at the piece's first peak, if that comes in time
  rest: 3,                         // seconds of quiet before the next one
  pluck: 1.5, hit: 0.5, hard: 0.35, ringOn: 1, most: 7, // seconds of each kind of sound that are heard backwards: a plucked note, a knock, a hard drum hit, a long note beyond its length; and the most for any
}
class Mirror {
  constructor(seed) { this.seed = seed; this.time = 0; this.tapes = []; this.leaf = -1; this.end = 0; this.coming = this.grow(0); this.open() }
  grow(k) { // an ordinary piece up to its turning point, worked out all at once: the way back begins before the way out has ended
    const M = MIRROR, c = new Composer(this.seed + k), aim = hem(c.waves[0].peak * 60, M.shortest, M.longest), notes = [], needs = new Set(c.needs()); let asked = 0
    while (c.time < aim) { for (const n of c.next().notes) if (!n.loop) notes.push(n); if (c.time - asked > 5) { asked = c.time; for (const x of c.needs()) needs.add(x) } }
    return { c, long: c.time, notes, needs: [...needs] }
  }
  open() {
    const M = MIRROR, now = this.now = this.coming, base = this.end, far = base + 2 * now.long, line = this.line = []; this.coming = null; this.leaf++; this.given = 0; this.turn = base + now.long; this.fresh = true
    for (const n of now.notes) {
      const { duck, damp, ring, wobble, ...m } = n, t = Math.max(0, n.at); line.push({ ...n, at: base + t })
      if (n.cut && n.back) line.push({ ...m, cut: undefined, back: undefined, damp: n.cut, gain: (n.gain ?? 1) * 1.5, at: far - t - n.cut }) // a swell up to a note becomes the note dying away
      else if (n.cut) line.push({ ...m, back: true, at: far - t - n.cut }) // a slice, end first
      else { // everything else is heard end first, swelling up to its beginning
        const long = n.hold ? Math.min(n.hold + M.ringOn, M.most) : n.hit ? n.punch ? M.hard : M.hit : n.damp ? Math.min(n.damp + 0.25, M.pluck) : M.pluck
        const bend = n.bend && [[0, n.bend.at(-1)[1]], ...n.bend.map(([s, h]) => [Math.max(0.01, long - s), h]).reverse()].filter((b, i, l) => !i || b[0] > l[i - 1][0])
        line.push({ ...m, hold: undefined, cut: long, back: true, whole: true, at: far - t - long, ...(n.hold ? { long } : { lands: long }), ...(bend && { bend }) })
      }
    }
    line.sort((a, b) => a.at - b.at); this.end = Math.ceil((far + M.rest) / SLICE) * SLICE
  }
  next() {
    const start = this.time, end = start + SLICE, notes = []
    if (start >= this.end) this.open(); else if (!this.coming && start >= this.turn) this.coming = this.grow(this.leaf + 1) // the next one is worked out at the turn, so its recordings are here in time
    while (this.given < this.line.length && this.line[this.given].at < end) notes.push(this.line[this.given++])
    const fresh = this.fresh; this.fresh = false; this.time = end; return { time: start, length: SLICE, notes, ...(fresh && this.leaf > 0 && { forget: true }) } // forget: the backwards copies of the recordings can be let go
  }
  loops() { return [] }
  needs() { return [...new Set([...this.now.needs, ...(this.coming?.needs ?? [])])].sort() }
  get cast() { return this.now.c.cast }
  reach(part, voice) { return this.now.c.reach(part, voice) }
  deep() { return this.now.c.deep() }
}

export const EXPERIMENTS = { melt: { title: 'Melt', make: s => new Melt(s) }, outofstep: { title: 'Out of step', make: s => new Phase(s) }, kitchen: { title: 'Kitchen', make: s => new Kitchen(s) }, mirror: { title: 'Mirror', make: s => new Mirror(s) } }
export function piece(kind, seed) { return kind ? EXPERIMENTS[kind].make(seed) : new Composer(seed) } // an experiment, or an ordinary piece
