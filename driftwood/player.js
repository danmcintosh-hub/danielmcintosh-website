// Turns the composer's notes into sound, using the recordings in samples/.
export const ROOM = { share: 0.65, seconds: 2.6 } // how much of each instrument's echoing room is let through, and how long the room rings
export const MIX = { // volume, how much echoing room, top of its brightness (Hz)
  piano:   { vol: 0.90, room: 0.35, bright: 3200 },
  marimba: { vol: 0.60, room: 0.25, bright: 5000 },
  harp:    { vol: 0.46, room: 0.40, bright: 7000 },
  kalimba: { vol: 0.42, room: 0.45, bright: 5500 },
  bass:    { vol: 0.68, room: 0.10, bright: 2500 },
  bowbass: { vol: 0.62, room: 0.10, bright: 2500 }, // a bowed double bass, short strokes
  tuba:    { vol: 0.70, room: 0.12, bright: 2200 },
  cello:   { vol: 0.34, room: 0.50, bright: 3000 },
  bowed:   { vol: 0.22, room: 0.70, bright: 6000 },
  zither:  { vol: 0.58, room: 0.40, bright: 6000 },
  psaltery:{ vol: 0.55, room: 0.45, bright: 6500 },
  balafon: { vol: 0.58, room: 0.30, bright: 5000 },
  vibes:   { vol: 0.52, room: 0.45, bright: 4500 },
  psalterybow: { vol: 0.50, room: 0.70, bright: 4500 },
  glass:   { vol: 0.48, room: 0.70, bright: 6000 },
  recorder:{ vol: 0.28, room: 0.70, bright: 4000 },
  flute:   { vol: 0.30, room: 0.70, bright: 5000 },
  clarinet:{ vol: 0.33, room: 0.60, bright: 3200 },
  horn:    { vol: 0.56, room: 0.65, bright: 2600 },
  hornmute:{ vol: 0.30, room: 0.70, bright: 3500 },
  sax:     { vol: 0.33, room: 0.60, bright: 2400 },
  fluteshort:    { vol: 0.40, room: 0.50, bright: 6000 },
  clarinetshort: { vol: 0.40, room: 0.45, bright: 4500 },
  hornshort:     { vol: 0.40, room: 0.50, bright: 3200 },
  clink:   { vol: 0.26, room: 0.50, bright: 6500 },
  bell:    { vol: 0.38, room: 0.60, bright: 5500 },
  bowl:    { vol: 0.31, room: 0.50, bright: 4500 },
  desk:    { vol: 0.42, room: 0.20, bright: 7000 },
  kitchen: { vol: 0.42, room: 0.25, bright: 6500 },
  pocket:  { vol: 0.42, room: 0.25, bright: 6000 },
  strings: { vol: 0.37, room: 0.45, bright: 5000 }, // short bowed strings
  organ:   { vol: 0.36, room: 0.50, bright: 3500 },
  harmonica:    { vol: 0.52, room: 0.50, bright: 3500 },
  bassoonshort: { vol: 0.35, room: 0.45, bright: 3200 },
  viola:   { vol: 0.25, room: 0.55, bright: 3500 },
  bassoon: { vol: 0.33, room: 0.60, bright: 2600 },
  trumpet: { vol: 0.36, room: 0.70, bright: 3500 }, // with a mute in
  perc:    { vol: 0.42, room: 0.22, bright: 8000 },
  drum:    { vol: 0.6, room: 0.04, bright: 9000 }, // the hard hits of a drive: nearly dry
  tape:    { vol: 0.85, room: 0.3, bright: 9000 }, // the loops of tape (the instruments on them already have their own volume)
}
export const PUNCH = { // what makes a drum hit hard (a note's punch says how much of it: 0 none, 1 all)
  push: 1, crunch: 3.2,            // how hard the hit is driven into a soft clip, as tape does when it is recorded too loud: more of either, more crunch
  fast: 1.2, fastSecs: 0.03,       // the low drums start this much too fast and settle in this long, like tape getting up to speed, which makes the front sharp
  hold: 0.15, fade: 0.1,           // and are cut short: seconds at full, then how fast they die away
  deep: 0.92,                      // the low drum is played a little slow, which makes it deeper and heavier
  falls: ['kick', 'low'],          // only these start fast; the rest are just dry, short and crunched
  dipBack: 0.1,                   // how fast the rest of the music comes back after dipping under a hit (it is nearly back in three times this)
}
export const TAPE = { // the tape machine
  loud: 0.1, peak: 0.6,            // how loud every loop is made when it is recorded (its average level, where 1 is full), and the most its loudest moment may reach
  tail: 3,                         // seconds a loop's last notes may ring on; they are laid over its beginning, as on a real loop of tape
  push: 1.6, crunch: 2.4, level: 0.23, // a loop recorded too loud: how hard it is driven, how sharp the clipping, and how much quieter it is then played
  worn: [380, 2600],               // a worn loop keeps only what lies between (Hz)
  upFrom: 0.3, slowTo: 0.06,       // the share of full speed a tape starts up from, and slows to as it stops
  keep: 4,                         // how many loops are kept
}
export const TONE = { step: 1.12, keep: 2 } // brightness goes in steps this far apart (1.12: an eighth brighter each), so that notes can share a filter, which the ear can't tell; and the seconds a filter is kept after its last note
const HITS = { conga: /Conga_HitN/, congaMute: /Conga_HitFM/, quinto: /Quinto_HitN/, bongoHigh: /BongoH_Hit1/, bongoLow: /BongoL_Hit1/, bongoMute: /Bongo._HitMuted/, slit0: /slitdrum0/, slit1: /slitdrum1/, slit2: /slitdrum2/, slit3: /slitdrum3/,
  kick: /BDrumNew_hit_v[35]/, kickHard: /BDrumNew_hit_v7/, slap: /Cajon_hit1_f/, slap2: /Cajon_hit2_f/, snare: /HDrumS_Hit_v/, rim: /wood_click_ff?[_.]/, shakeSlap: /Shaker_Slap/, guiroHit: /Guiro_Hit/, tsk: /Cabasa1_Hit/, low: /HDrumL_Hit_v2/, tap: /HDrumS_HitMuted_v2/, shakeDown: /Shaker(Low|High)Faster_Down/, shakeUp: /Shaker(Low|High)Faster_Up/, wood: /wood_click_(pp|mp)/, log: /LogDrum.._MedM_v1/, scrape: /Guiro_(Fast|Med)/, rub: /Cabasa1_Rub/, box: /Cajon_hit3_(p|mp)/ }
export const HIT_VOLUME = { conga: 1.55, congaMute: 1.2, quinto: 1.3, bongoHigh: 1.05, bongoLow: 1.2, bongoMute: 0.9, slit0: 1.15, slit1: 1.15, slit2: 1.15, slit3: 1.15,
  kick: 1.8, low: 1.5, slap: 1.1, slap2: 0.6, snare: 0.6, rim: 0.8, shakeSlap: 1.1, guiroHit: 0.12, tsk: 0.32, tap: 0.5, shakeDown: 0.35, shakeUp: 0.25, wood: 0.3, log: 0.55, scrape: 0.22, rub: 0.35, box: 0.5,
  key: 0.55, shutter: 0.85, tick: 0.42, snip: 0.42, fork: 0.7, spoon: 1.6, drawer: 0.6, drip: 0.7, keyring: 0.95, coin: 0.42, zip: 0.4 }
const SPEAKS = { bowbass: 0.033, tuba: 0.033 } // a bowed bass or a tuba takes longer to speak than a plucked string, so each of their notes is begun early: enough to be at six tenths of its loudest this many seconds after its time, as the plucked bass is
function speaks(d, from, rate) { // seconds a recording takes, from its start, to reach six tenths of its loudest (within its first half second)
  const W = Math.round(0.006 * rate), end = Math.min(d.length - W, from + Math.round(0.5 * rate)), env = []; for (let i = from; i < end; i += W >> 1) { let t = 0; for (let j = i; j < i + W; j++) t += d[j] * d[j]; env.push(t) }
  const peak = Math.max(...env); return Math.max(0, env.findIndex(e => e >= 0.36 * peak)) * (W >> 1) / rate
}
const STOPPED = { organ: 1.3, harmonica: 1.3 } // their volumes above are right for long chords; a note stopped short needs a little more to be heard among plucks
const SLICE_VOLUME = { cello: 1.7, bowed: 2.4, psalterybow: 2.4, glass: 2.4, piano: 2.2 } // short slices need lifting to be noticed

const WORN = { low: 320, high: 1300, lift: { marimba: 0.3, psaltery: 0.2 } } // a worn instrument keeps only what lies between (Hz); two need a little more volume to make up for it

async function get(f) {
  const packed = globalThis.PACKED; if (packed) return Uint8Array.from(atob(packed.files[f]), c => c.charCodeAt(0)).buffer
  const r = await fetch('samples/' + f); if (!r.ok) throw new Error('Could not load ' + f); return r.arrayBuffer()
}
// The list of recordings, and a way to fetch each instrument's sound only while a piece needs it.
export async function openBank(ctx) {
  const packed = globalThis.PACKED, list = packed ? packed.manifest : await (await fetch('samples/manifest.json')).json(), got = {} // the one-file version carries the recordings inside the page
  let free = 6; const queue = [], turn = async () => { if (free > 0) free--; else await new Promise(ok => queue.push(ok)) }, over = () => { const next = queue.shift(); if (next) next(); else free++ } // a few at a time, so a fetch during the music stays light
  const fetchOne = async (k, tick) => {
    const file = await get(k + '.mp3'), all = list[k], ready = []; let next = 0, failed = false
    const worker = async () => {
      while (next < all.length && !failed) {
        const s = all[next++]; await turn(); let b; try { b = await ctx.decodeAudioData(file.slice(s.at, s.at + s.n)) } catch (e) { failed = true; throw e } finally { over() }
        const d = b.getChannelData(0); let i = 0; while (i < d.length && Math.abs(d[i]) < 0.004) i++
        const start = Math.max(0, i / b.sampleRate - 0.003); ready.push([s, b, start, k in SPEAKS ? speaks(d, Math.round(start * b.sampleRate), b.sampleRate) : 0]); tick()
      }
    }
    await Promise.all(Array.from({ length: 4 }, worker))
    for (const [s, b, start, slow] of ready) { s.start = start; s.buffer = b; s.rev = null; s.slow = slow } // all at once: a half-arrived instrument would play the wrong recordings, stretched
  }
  const drop = k => { for (const s of list[k]) s.buffer = s.rev = null; delete got[k] }
  return { list,
    need(names, progress = () => {}) { // done when every one of them can be played
      names = names.filter(k => list[k] || void console.warn('No recordings for ' + k)); const fresh = names.filter(k => !got[k]), total = fresh.reduce((n, k) => n + list[k].length, 0); let done = 0
      for (const k of fresh) { const g = got[k] = { wanted: true }; g.ready = fetchOne(k, () => progress(++done / total)).then(() => { g.done = true; if (!g.wanted) drop(k) }, e => { drop(k); throw e }); g.ready.catch(() => {}) }
      for (const k of names) got[k].wanted = true
      return Promise.all(names.map(k => got[k].ready))
    },
    keep(names) { for (const k in got) if (!names.includes(k)) { got[k].wanted = false; if (got[k].done) drop(k) } }, // lets go of the rest; notes already sounding keep theirs
    forget() { for (const k in got) for (const s of list[k]) s.rev = null }, // the backwards copies, which are made again when wanted
    held() { let bytes = 0; for (const k in got) for (const s of list[k]) if (s.buffer) bytes += s.buffer.length * s.buffer.numberOfChannels * 4; return { names: Object.keys(got).sort(), mb: Math.round(bytes / 1e6) } },
  }
}

function backwards(ctx, b) { // the same recording, end first
  const r = ctx.createBuffer(b.numberOfChannels, b.length, b.sampleRate)
  for (let c = 0; c < b.numberOfChannels; c++) r.getChannelData(c).set(Float32Array.from(b.getChannelData(c)).reverse())
  return r
}

export class Player {
  constructor(ctx, samples, { bare = false } = {}) { // bare: no room and nothing to hold the peaks down, for recording a loop of tape
    this.ctx = ctx; this.samples = samples; this.last = {}; this.takes = new Map(); this.live = new Set(); this.missed = 0; this.loops = new Map(); this.queue = []; this.late = 0; this.tones = new Map()
    this.out = ctx.createGain(); this.out.gain.value = 0.95
    if (bare) { this.out.gain.value = 1; this.out.connect(ctx.destination) } else {
      const limit = ctx.createDynamicsCompressor(); limit.threshold.value = -10; limit.knee.value = 8; limit.ratio.value = 8; limit.attack.value = 0.004; limit.release.value = 0.25
      this.out.connect(limit).connect(ctx.destination)
    }
    this.body = ctx.createGain(); this.body.connect(this.out) // everything but the hard drum hits, so that it can dip under them
    this.room = ctx.createGain()
    if (!bare) { const room = ctx.createConvolver(), roomTone = ctx.createBiquadFilter(); room.buffer = this.makeRoom(ROOM.seconds); roomTone.type = 'highpass'; roomTone.frequency.value = 180; this.room.connect(roomTone).connect(room).connect(this.body) }
    this.strips = {}
    for (const n in MIX) {
      const m = MIX[n], dry = ctx.createGain(), wet = ctx.createGain()
      dry.gain.value = m.vol; wet.gain.value = m.room * ROOM.share
      dry.connect(n === 'drum' ? this.out : this.body); dry.connect(wet); wet.connect(this.room); this.strips[n] = { in: dry, spots: {} }
    }
    const push = ctx.createGain(), crunch = ctx.createWaveShaper(), curve = new Float32Array(1025); for (let i = 0; i < 1025; i++) curve[i] = Math.tanh(PUNCH.crunch * (i / 512 - 1)) / Math.tanh(PUNCH.crunch)
    push.gain.value = PUNCH.push; crunch.curve = curve; crunch.oversample = '2x'; push.connect(crunch).connect(this.strips.drum.in); this.strips.drum.in = push
    const hot = ctx.createGain(), clip = ctx.createWaveShaper(), quiet = ctx.createGain(), bend = new Float32Array(1025); for (let i = 0; i < 1025; i++) bend[i] = Math.tanh(TAPE.crunch * (i / 512 - 1)) / Math.tanh(TAPE.crunch)
    hot.gain.value = TAPE.push; clip.curve = bend; clip.oversample = '2x'; quiet.gain.value = TAPE.level; hot.connect(clip).connect(quiet).connect(this.strips.tape.in); this.strips.tapehot = { in: hot, spots: {} } // a loop recorded too loud goes through here
    this.hits = {}; for (const h in HITS) this.hits[h] = samples.perc.filter(s => HITS[h].test(s.src))
    for (const k in samples) for (const s of samples[k]) if (s.kind) (this.hits[s.kind] ??= []).push(s) // the everyday things
  }
  spot(voice, x) { // a place from left to right, in steps of a tenth; made when first wanted and then shared, which is lighter than one for every note
    const s = this.strips[voice], k = Math.round(10 * x); if (s.spots[k]) return s.spots[k]
    const p = this.ctx.createStereoPanner(); p.pan.value = k / 10; p.connect(s.in); return s.spots[k] = p
  }
  tone(voice, x, hz) { // the filter that sets how bright a note is, on its way to its place. Notes of one instrument in one place, and as good as equally bright, share one
    const rung = Math.round(Math.log(hz) / Math.log(TONE.step)), k = voice + ' ' + Math.round(10 * x) + ' ' + rung; let f = this.tones.get(k)
    if (!f) { f = this.ctx.createBiquadFilter(); f.type = 'lowpass'; f.Q.value = 0.3; f.frequency.value = TONE.step ** rung; f.connect(this.spot(voice, x)); f.notes = 0; this.tones.set(k, f) }
    f.notes++; return f
  }
  tidy(now) { // a filter left standing costs the browser work even when nothing passes through it, so one that no note has needed for a while is taken away
    for (const [k, f] of this.tones) if (!f.notes && now - f.free > TONE.keep) { f.disconnect(); this.tones.delete(k) }
  }
  makeRoom(secs) { // a soft hall: noise dying away, losing its brightness first
    const rate = this.ctx.sampleRate, n = Math.floor(secs * rate), b = this.ctx.createBuffer(2, n, rate); let sum = 0
    for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); let y = 0
      for (let i = 0; i < n; i++) { const t = i / n, soft = 0.45 * (1 - t) ** 2 + 0.04; y += soft * (Math.random() * 2 - 1 - y); d[i] = y * Math.min(1, i / (0.012 * rate)) * Math.exp(-6 * t); sum += d[i] * d[i] } }
    const g = 1 / Math.sqrt(sum / 2); for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); for (let i = 0; i < n; i++) d[i] *= g }
    return b
  }
  choose(list, key, midi, reach = 1.2) { // the closest recording, but not the same one twice running if another is near
    let l = list
    if (midi !== undefined) { const d = s => Math.abs(s.m - midi), min = Math.min(...list.map(d)); l = list.filter(s => d(s) <= min + reach) }
    if (l.length > 1) l = l.filter(s => s !== this.last[key])
    return this.last[key] = l[Math.floor(Math.random() * l.length)]
  }
  // Records a loop of tape: plays its notes into memory, faster than real time, and lays what rings on past the end over the beginning.
  async tape(t) {
    if (this.loops.has(t.id)) return
    const { ctx } = this, rate = ctx.sampleRate, n = Math.round(t.secs * rate), Off = globalThis.OfflineAudioContext || globalThis.webkitOfflineAudioContext, off = new Off(2, n + Math.round(TAPE.tail * rate), rate), p = new Player(off, this.samples, { bare: true })
    const L = { secs: n / rate, runs: [], buffer: null, back: null }; this.loops.set(t.id, L) // a loop not yet recorded is silent
    for (const [id, old] of this.loops) if (this.loops.size > TAPE.keep && id !== t.id) { this.loops.delete(id); try { old.osc?.stop() } catch {} }
    for (const x of t.notes) p.play(x, x.at)
    if (p.missed === t.notes.length) return
    const b = await off.startRendering(), loop = ctx.createBuffer(2, n, rate), back = ctx.createBuffer(2, n, rate), fade = Math.round(0.25 * rate)
    for (let c = 0; c < 2; c++) {
      const d = b.getChannelData(c), o = loop.getChannelData(c), r = back.getChannelData(c)
      for (let i = 0; i < d.length; i++) o[i % n] += d[i] * Math.min(1, (d.length - i) / fade)
    }
    let sum = 0, peak = 1e-4; for (let c = 0; c < 2; c++) for (const x of loop.getChannelData(c)) { sum += x * x; if (Math.abs(x) > peak) peak = Math.abs(x) }
    const even = Math.min(6, TAPE.loud / Math.max(1e-4, Math.sqrt(sum / 2 / n)), TAPE.peak / peak) // every loop is brought to the same loudness, as a tape machine's meter would be used
    for (let c = 0; c < 2; c++) { const o = loop.getChannelData(c), r = back.getChannelData(c); for (let i = 0; i < n; i++) o[i] *= even; for (let i = 0; i < n; i++) r[i] = o[n - 1 - i] }
    if (t.sway && !this.stopped) { L.osc = ctx.createOscillator(); L.osc.frequency.value = t.sway.hz; L.depth = 2 ** (t.sway.cents / 1200) - 1; L.osc.start() } // the tape's speed wavers, and everything on it together
    L.buffer = loop; L.back = back
  }
  spin(n, when) { // a loop going round for a while, or one piece of it
    const L = this.loops.get(n.loop); if (!L?.buffer) return void this.missed++
    const { ctx } = this, src = ctx.createBufferSource(), amp = ctx.createGain(), v = n.vel * (n.gain ?? 1), end = when + (n.cut ?? n.run); let last = src
    src.buffer = n.back ? L.back : L.buffer; src.playbackRate.setValueAtTime(n.rate, when)
    if (n.worn) { const thin = ctx.createBiquadFilter(), dull = ctx.createBiquadFilter(); thin.type = 'highpass'; thin.frequency.value = TAPE.worn[0] * n.worn; dull.type = 'lowpass'; dull.frequency.value = TAPE.worn[1] / n.worn; thin.Q.value = dull.Q.value = 0.5; src.connect(thin).connect(dull); last = dull }
    last.connect(amp).connect(this.spot(n.crunch ? 'tapehot' : 'tape', n.pan ?? 0))
    if (n.cut) { amp.gain.setValueAtTime(0, when); amp.gain.linearRampToValueAtTime(v, when + 0.003); amp.gain.setValueAtTime(v, Math.max(when + 0.003, end - 0.008)); amp.gain.linearRampToValueAtTime(0, end); src.start(when, Math.max(0, n.from)) }
    else {
      src.loop = true
      if (L.osc) { const d = ctx.createGain(); d.gain.value = n.rate * L.depth; L.osc.connect(d).connect(src.playbackRate); src.addEventListener('ended', () => d.disconnect()) }
      if (n.slow) { src.playbackRate.exponentialRampToValueAtTime(n.rate * TAPE.slowTo, end); amp.gain.setValueAtTime(v, when); amp.gain.setValueAtTime(v, when + 0.5 * n.run); amp.gain.linearRampToValueAtTime(0, end) } // slowing to a stop
      else {
        if (n.up) { src.playbackRate.setValueAtTime(n.rate * TAPE.upFrom, when); src.playbackRate.exponentialRampToValueAtTime(n.rate, when + n.up) } // getting up to speed
        amp.gain.setValueAtTime(0, when); amp.gain.linearRampToValueAtTime(v, when + 0.008); amp.gain.setValueAtTime(v, end - 0.008); amp.gain.linearRampToValueAtTime(0, end)
      }
      src.start(when, 0); L.runs.push({ src, amp, v, at: when, rate: n.rate, end }); if (L.runs.length > 3) L.runs.shift()
    }
    src.stop(end + 0.02); this.live.add(src); src.onended = () => { this.live.delete(src); amp.disconnect() }
  }
  end(e, when) { // a loop stopped before its time: cut, or slowing to a stop
    for (const r of this.loops.get(e.loop)?.runs ?? []) if (r.at < when && r.end > when) {
      r.amp.gain.cancelScheduledValues(when); r.amp.gain.setValueAtTime(r.v, when)
      if (e.slow) { r.src.playbackRate.cancelScheduledValues(when); r.src.playbackRate.setValueAtTime(r.rate, when); r.src.playbackRate.exponentialRampToValueAtTime(r.rate * TAPE.slowTo, when + e.secs); r.amp.gain.setValueAtTime(r.v, when + 0.5 * e.secs) }
      r.amp.gain.linearRampToValueAtTime(0, when + e.secs); r.src.stop(when + e.secs + 0.02); r.end = when + e.secs
    }
  }
  close() { this.stopped = true; this.queue.length = 0; for (const L of this.loops.values()) try { L.osc?.stop() } catch {} }
  // Notes wait here until shortly before they sound: the browser works much harder for every note it has been handed, even one that is still silent.
  book(n, at, end = false) { this.queue.push([n, at, end]) } // a note, or the early stopping of a loop, for this moment
  hand(until, now = -1) { // hands over what is due before this moment, in the order it was booked, so a loop is always handed over before its stopping
    const q = this.queue; let kept = 0
    for (let i = 0; i < q.length; i++) {
      const [n, at, end] = q[i]
      if (at >= until) q[kept++] = q[i]
      else if (end) this.end(n, at)
      else if (at < now - 0.05 && !n.hold && !n.run) this.late++ // after a hold-up, a short note whose moment has passed is left out: a bunch of late ones would sound worse
      else this.play(n, at)
    }
    q.length = kept; this.tidy(Math.max(now, this.ctx.currentTime))
  }
  play(n, when) {
    if (n.loop) return this.spin(n, when)
    const { ctx } = this, voice = n.voice ?? n.part, kept = n.take && this.takes.get(n.take), hard = n.punch >= 0.5 ? this.hits[n.hit + 'Hard'] : null, strip = n.punch ? 'drum' : voice // a hard hit uses a harder recording where there is one
    const ready = kept ? [kept.s].filter(s => s.buffer) : (hard ?? (n.hit ? this.hits[n.hit] : this.samples[voice]) ?? []).filter(s => s.buffer)
    if (!ready.length || !MIX[voice]) return void this.missed++ // its recordings aren't here (yet): the music goes on without this note
    const s = kept ? kept.s : n.hit ? this.choose(ready, n.hit) : this.choose(ready, voice + n.midi, n.midi, n.ring ? 3 : 1.2)
    const stray = kept ? kept.stray : Math.random() - 0.5, rate = n.hit ? (1 + stray * 0.06) * (n.hit === 'kick' && n.punch ? PUNCH.deep : 1) : 2 ** ((n.midi - s.m + stray * 0.05 + (n.cents ?? 0) / 100) / 12), worn = n.worn ?? 0
    if (s.slow && !n.cut) when = Math.max(0, when - Math.max(0, s.slow - SPEAKS[voice]) / rate) // begun early, to speak on time
    if (n.take && !kept) { this.takes.set(n.take, { s, stray }); if (this.takes.size > 60) this.takes.delete(this.takes.keys().next().value) }
    const src = ctx.createBufferSource(), amp = ctx.createGain()
    src.buffer = n.back ? s.rev ??= backwards(ctx, s.buffer) : s.buffer; src.playbackRate.value = rate
    let hz = n.punch ? MIX.drum.bright : MIX[voice].bright * (0.3 + 0.7 * (n.bright ?? 0.21 + 0.79 * n.vel)) // how bright: a soft note is duller
    if (worn) hz *= Math.min(1, WORN.high / hz) ** worn // duller still
    const v = n.vel * (n.gain ?? 1) * (n.hit ? HIT_VOLUME[n.hit] : 1) * (n.ring ? 1.7 : 1) * (n.cut && !n.whole ? (n.stutter ? (n.hit ? 1.5 : 1.9) : SLICE_VOLUME[voice] ?? 2) : 1) * (1 + (WORN.lift[voice] ?? 0) * worn) * (n.damp ? STOPPED[voice] ?? 1 : 1), full = (s.buffer.duration - s.start) / rate / 2 ** (Math.max(0, ...(n.bend ?? []).map(b => b[1])) / 12)
    let from = s.start, begin = when
    if (n.back) { // played backwards for this long, so that it swells up to its sharp front, which lands exactly at the end
      const have = Math.min(n.cut, (s.buffer.duration - s.start) / rate), end = when + n.cut; begin = end - have; from = Math.max(0, s.buffer.duration - s.start - have * rate)
      amp.gain.setValueAtTime(0, begin); amp.gain.linearRampToValueAtTime(v, begin + 0.01); amp.gain.setValueAtTime(v, end - 0.004); amp.gain.linearRampToValueAtTime(0, end)
    } else if (n.cut) { // a slice, with edges just soft enough not to click
      const room = Math.max(0.05, s.buffer.duration - s.start - n.cut * rate - 0.05); from += (n.from * rate) % room
      amp.gain.setValueAtTime(0, when); amp.gain.linearRampToValueAtTime(v, when + 0.004); amp.gain.setValueAtTime(v, when + n.cut - 0.012); amp.gain.linearRampToValueAtTime(0, when + n.cut)
    } else if (n.hold) {
      const up = Math.min(1.4, n.hold * 0.3), end = Math.min(n.hold, full - 1.6)
      amp.gain.setValueAtTime(0, when); amp.gain.linearRampToValueAtTime(v, when + up); amp.gain.setValueAtTime(v, when + Math.max(up, end - 0.4)); amp.gain.linearRampToValueAtTime(0, when + Math.max(up, end - 0.4) + 2)
    } else if (n.punch) { // a hard hit: sharp at the front, then cut short
      if (PUNCH.falls.includes(n.hit)) { src.playbackRate.setValueAtTime(rate * (1 + PUNCH.fast * n.punch), when); src.playbackRate.exponentialRampToValueAtTime(rate, when + PUNCH.fastSecs) }
      amp.gain.setValueAtTime(v, when); amp.gain.setTargetAtTime(0, when + PUNCH.hold, PUNCH.fade / n.punch)
    } else { amp.gain.setValueAtTime(v, when); if (n.ring) amp.gain.setTargetAtTime(0, when + n.ring * 0.4, n.ring * 0.25); if (n.damp) amp.gain.setTargetAtTime(0, when + n.damp, 0.07) } // quick notes make way for the next
    if (n.duck) { const g = this.body.gain; g.setTargetAtTime(1 - n.duck, Math.max(0, when - 0.006), 0.002); g.setTargetAtTime(1, when + 0.04, PUNCH.dipBack) } // everything else dips under this hit and comes straight back
    if (n.wobble || n.bend) { // a slow waver in pitch that grows from nothing and settles again; or a slide, easing away from one pitch and into the next; or both
      const secs = Math.min(n.hold ? n.hold + 2 : 7, full), c = new Float32Array(Math.max(8, Math.round(secs * (n.bend ? 40 : 16))))
      const slid = t => { const B = n.bend; if (!B) return 0; let i = 0; while (i < B.length - 1 && t >= B[i + 1][0]) i++; if (i === B.length - 1) return B[i][1]; const [a, from] = B[i], [b, to] = B[i + 1]; return from + (to - from) * (0.5 - 0.5 * Math.cos(Math.PI * (t - a) / (b - a))) }
      if (secs > 1.5) { for (let i = 0; i < c.length; i++) { const x = i / (c.length - 1); c[i] = rate * 2 ** (slid(x * secs) / 12 + (n.wobble ? n.wobble.cents * Math.sin(2 * Math.PI * n.wobble.hz * x * secs) * Math.min(1, 5 * x, 5 * (1 - x)) / 1200 : 0)) } src.playbackRate.setValueCurveAtTime(c, when, secs) }
    }
    if (worn) { const thin = ctx.createBiquadFilter(); thin.type = 'highpass'; thin.Q.value = 0.3; thin.frequency.value = WORN.low * worn; src.connect(thin).connect(amp) } else src.connect(amp) // narrower
    const tone = this.tone(strip, n.pan ?? 0, hz); amp.connect(tone); src.start(begin, from)
    if (n.cut) src.stop(when + n.cut + 0.02)
    if (n.ring) src.stop(when + n.ring * 2)
    if (n.punch) src.stop(when + PUNCH.hold + 8 * PUNCH.fade / n.punch)
    if (n.damp) src.stop(when + n.damp + 0.6)
    if (n.hold) src.stop(when + n.hold + 2.5)
    this.live.add(src); src.onended = () => { this.live.delete(src); amp.disconnect(); tone.notes--; tone.free = ctx.currentTime }
  }
}
