// Decides the notes. Knows nothing about sound, and the same seed always gives the same music.
// Short patterns of different lengths go round against each other, mostly over one home note, which now and then moves.

export const RULES = {
  speed: {                         // seconds per small step (4 to a beat), on one slow curve that never stops moving, so no change stands out
    piece: [0.925, 1.03],          // each piece has a steady speed of its own: all the lengths below are multiplied by a number between these, so some pieces are about 4 beats a minute slower and some up to 9 quicker
    calm: 0.140, floating: 0.1375, grounded: 0.135, // about 107, 109 and 111 beats a minute, at the calmest point and at each kind of peak (104 to 116, and 108 to 120, with the piece's own speed)
    eased: 0.139,                  // about 108: as slow as it gets in a short calm between two drives
    perMinute: 0.015,              // and never changing faster than this share in a minute, so a calm between close drives stays quicker still
    wander: 0.005, wanderMinutes: 9,// and up to this share faster or slower, on a curve of its own
  },
  bars: [16, 16, 12, 14, 10, 18],  // small steps in a bar
  phraseBars: [2, 3],              // bars in a phrase: the clock everything keeps, whether or not the harmony moves
  harmony: {                       // most of the time it stays on one home note; now and then it moves, and settles again
    firstMinutes: [2, 4], homeMinutes: [2.3, 4.9], // a drone and repeating figures in one key: a piece's first stretch of it, and the later ones
    movingMinutes: [1.7, 3.3],     // between them, one of two kinds of movement
    shift: 0.4,                    // chance that it is the whole music moved bodily to another pitch and back, like a tape played faster or slower; otherwise two chords in a new key, taking turns
    shifts: [2, -2, -2, 3, -3, 5], // how far, in half steps
    another: 0.3,                  // chance that the next shift goes somewhere else
    hold: [2, 3, 4],               // phrases before a chord or a shift gives way
  },
  riff: {                          // each piece has a few riffs of its own, made once, which come back all the way through and pass from instrument to instrument
    count: [2, 2, 3],              // how many
    lengths: [8, 12, 16, 16, 24, 32], // small steps in a riff; it begins again with every phrase
    first: [[1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 1, 0], [1, 0, 0, 1], [1, 1, 0, 0]], // its rhythm is built a beat (4 small steps) at a time from these; the first beat always begins with a note
    cells: [[1, 0, 0, 0], [1, 0, 1, 0], [1, 0, 0, 1], [0, 0, 1, 0], [0, 0, 1, 0], [0, 1, 0, 0], [1, 0, 1, 1], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]],
    notes: [3, 8],                 // how many notes it may have (at least one for every four steps and never more than one for every two), with a rest of 3 steps or more somewhere
    starts: [0, 0, 0, 4, 2],       // the step of the scale it begins on: 0 is the home note, 4 its fifth
    moves: [0, 0, 1, 1, -1, -1, -1, 2, -2, 3, -3, 4], // from note to note, in steps of the scale; after a leap of 3 or more it steps back
    span: 7,                       // from its lowest note to its highest, in steps of the scale, at most
    on: [1, 2], off: [0.2, 0.46], // minutes a riff is about, and minutes without one (it also stops for sparse passages, solos, the drums alone and floating drives)
    keeps: [3, 4, 4, 6],           // phrases an instrument has it before it passes to another (a phrase is about 4 to 8 seconds)
    bass: 1.3,                     // how likely the bass is to take it, against 1 for each instrument of the cast
    ways: { plain: 5, short: 2, up: 1.2, split: 1.8 }, // in each phrase: as it is; once and then space; moved up or down the scale; or shared between two instruments, half each
    ups: [2, 2, -3, 4],            // how far it is moved, in steps of the scale
    spaceAfter: 20,                // seconds into a piece before a riff may be played once and then leave space: at the very start nothing else is there to fill it
    another: 0.85,                 // chance that after a time without, another of the piece's riffs comes instead (never while a loop of tape is playing the last one)
    vary: 0.9,                     // chance that a phrase has small changes: every second time round, or the whole phrase if the riff only fits once. The plain tune always comes back
    fresh: 0.5,                    // chance that the changes are new ones, not those of the phrase before
    changes: { drop: 2, add: 2, move: 3, end: 3 }, // one or two notes: left out, added, moved a step or two, or another last note
    floating: 0.5,                 // it stops once a floating drive has come this far
    others: 0.55, soft: 0.75,      // while a riff sounds, the share of their notes the other patterns play, and how loud
    loud: 0.95, bassLoud: 0.9, bassMost: 5, // how loud it is; and a riff with more notes than this keeps only those on the even steps when the bass has it
  },
  scenes: [2, 2, 3],               // phrases between one instrument coming in, leaving or swapping
  waves: {                         // the slow shape: a calm, then a drive, of uneven lengths, each decided well ahead
    floatAfter: 0.38, groundedRun: 3, // chance that a floating drive follows a grounded one; floating never twice running, grounded at most this often: about two drives in three are grounded
    long: 0.35, shortRun: 3,       // chance that the calm before a drive is a long one; and after this many short ones it must be
    longMinutes: [2.3, 3.4],       // a long calm: everything settles, with room for a sparse or a still passage
    shortMinutes: [0.4, 0.9],      // a short one: the drive only eases off before the next
    low: [0.2, 0.5],               // how far the energy falls in a long calm and in a short one (a peak is 1)
    opening: [1.1, 1.8],           // minutes before a piece's first drive begins to arrive
    ahead: 4,                      // how many are decided in advance
  },
  floating: {                      // a pulse you feel, with no one instrument keeping it
    fullMinutes: [1.2, 2], turnMinutes: [1, 1], // how long it lasts, and how long it takes to arrive and to leave
    lengths: [19, 21, 23, 25],     // steps in the woven line
    rests: 0.2, soft: 0.42, accent: 1,
    others: 0.5,                   // how far the slower patterns step back while it lasts
    swellSeconds: 26,              // the whole weave rises and falls this slowly
    range: { marimba: [50, 72], kalimba: [64, 83], harp: [62, 86], zither: [60, 83], psaltery: [69, 90], fluteshort: [69, 91], clarinetshort: [55, 79], hornshort: [43, 64], clink: [74, 90], vibes: [60, 81], strings: [60, 84], organ: [55, 76], harmonica: [64, 84], bassoonshort: [43, 64] }, // vibes only when the cast has too few of the others
  },
  grounded: {                      // a steady low drum
    fullMinutes: [1.2, 2], turnMinutes: [1.6, 2], quickTurnMinutes: [1.2, 1.5], // it builds more slowly out of a long calm than out of a short one
    readyMinutes: 0.75,            // the bars become even this long before the drum begins to arrive
    bassLines: [[0, 6, 8, 14], [0, 3, 8, 11], [0, 6, 10], [2, 6, 10, 14]],
  },
  punch: {                         // the steady drum hits hard: dry, short and sharp at the front, and everything else dips a little under each hit
    kick: 1, back: 0.75,           // how hard the low drum is made, and the backbeat with it (0 is as recorded)
    dip: 0.45,                     // how far the rest of the music falls at each hit of the low drum, as a share of its loudness; it is back within a beat
    full: 0.9,                     // a drum that slams in arrives at this share of its full strength
    backs: [[4, 12], [4, 12], [4, 12, 15], [4, 11, 12], [4, 10, 12], [4, 7, 12]], // the steps of the bar the backbeat falls on (4 and 12 are beats two and four); each drive picks one
    hats: [[2, 6, 10, 14], [2, 6, 10, 14], [2, 6, 10, 13, 14], [2, 5, 6, 10, 14], [2, 6, 9, 10, 14]], // and where the bright ticks between the beats fall
    snares: {                      // what takes the snare's part on beats two and four. Each drive picks one: a hard hit, a looser one under it, and any more ([which, how loud, seconds late])
      box:  ['slap', 'tap'],                                                  // a slap on the wooden box
      skin: ['snare', 'tap', ['shakeSlap', 0.5, 0.004]],                      // an open hand drum with a rattle on top
      rim:  ['rim', 'slap2', ['tsk', 0.5, 0]],                                // a hard knock on wood
      clap: ['slap2', 'shakeSlap', ['rim', 0.6, 0.009], ['bongoMute', 0.7, 0.016], ['slap', 0.7, 0.023]], // several small hits a moment apart, like hands
      wide: ['slap', 'snare', ['shakeSlap', 0.6, 0.006]],                     // box and drum together
    },
    swap: 0.45,                    // chance that a drive changes to another of them at its peak
    swell: 0.4,                    // chance that a drive has a drum played backwards, swelling into beat four
    ticks: { cabasa: ['tsk', 'shakeDown', 'wood'], scrape: ['guiroHit', 'shakeDown', 'wood'], dry: ['wood', 'tsk', ['tap', 0.5]], rattle: [['shakeSlap', 0.15], 'shakeDown', 'wood'] }, // and what plays the bright ticks between (a number: that much quieter)
    things: { desk: { back: 'shutter', hat: 'tick' }, kitchen: { back: 'drawer', hat: 'fork' }, pocket: { back: 'keyring', hat: 'coin' } }, // a piece with everyday things uses them for both
    bass: 0.4,                     // seconds a bass note sounds before it is stopped, so bass and drum leave each other room
  },
  beats: {                         // where the low drum falls: each steady-drum drive picks one kind, and one row of it. One letter for each of the bar's 16 steps: X a full hit, x a lighter one. Always one on beat one; the backbeat stays on two and four and the ticks never stop, so all of them dance
    plain: 0.5,                    // chance of the plain four when the drive before had something else; never the same kind twice running, so about a third of drives have it
    swap: 0.35,                    // chance that a drive moves to another kind at its peak, as a phrase begins
    close: 3, dip: 0.6, light: 0.7, // a hit this few steps or fewer after the last, or a light one, pushes the rest down by only this share of the usual, so the music comes back up between; and how hard a light one is
    turn: 2,                       // the last bar of every this many phrases has the row's own small change
    kinds: {
      plain:   { rows: ['X...X...X...X...'] },                                                             // four to the floor
      push:    { rows: ['X...X...X..xX...', 'X...X..xX...X...', 'X...X...X...X.x.'], turns: ['X...X..xX..xX.x.', 'X...X...X.x.X.x.'], bass: [[0, 6, 8, 11], [0, 3, 8, 11], [0, 7, 8, 14]] }, // the same, with an extra hit leaning into a beat
      broken:  { rows: ['X.....X...X.....', 'X..x......X.....', 'X......x..X.....', 'X.....X...X..x..'], turns: ['X..x..X...X..x..', 'X.....X...X...x.'], bass: [[0, 6, 10], [0, 6, 10, 14], [0, 3, 10]] }, // on one, then between the beats
      twostep: { rows: ['X.........X.....', 'X.........X...x.', 'X.....x...X.....'], turns: ['X.....x...X..x..'], bass: [[0, 7, 10], [0, 3, 10], [0, 10, 14]], ticks: [[5, 13], [3, 9], [5, 9, 13]] }, // few low drums, and skipping ticks between
      rolling: { rows: ['X..x..X.X..x..X.', 'X..X..X.X.....x.', 'X..x..X...X.x...'], turns: ['X..X..X..X..X.x.'], bass: [[0, 3, 6, 8, 11, 14], [0, 3, 6, 11], [0, 6, 8, 14]] }, // threes across the beat: three, three, two
    },
  },
  drops: {                         // in some steady-drum drives the drum is held back and slams in, and now and then it drops out with the bass for a moment and slams back
    chance: 0.5, run: 2,           // about half of them; never more than this many drives alike in a row
    arrive: 0.5,                   // the drum is held back until the drive has come this far
    steps: [4, 8, 8, 16, 16, 32],  // how long a gap is, in small steps; it always ends as a phrase begins
    silent: 0.5,                   // chance that in a short gap (8 steps or fewer) nothing new sounds at all
    roll: 0.4,                     // chance of a quick run of slaps leading out of a longer gap
    apart: [4, 8], most: 2,        // phrases from one gap to the next, and how many more a drive may have once its drum is in
  },
  touches: {                       // artificial, but only by placing and cutting: no sound effects
    echoScenes: 0.8, echoNotes: 0.27, echoGaps: [2, 3, 3, 5], echoFade: 0.66, echoTimes: [3, 6],
    chop: 0.05, chopBusy: 0.095, // chance per phrase that a chopped sound begins; the second is for floating and grounded stretches
    chops: {                       // no two alike
      runs: [1, 1, 1, 1, 2, 3, 6, 12], // phrases one goes on for, the same each time round, like a loop of its own
      stay: 3, stayHigh: 2,          // but after this many phrases it is silent for as many, and then comes back (the high instruments sooner: a bright sound wears out faster)
      from: [0, 0.25, 0.5, 0.5, 0.67], // how far into the phrase the slicing begins
      slice: [0.4, 0.75, 0.75, 1.5, 2.5], // how long a slice is, in small steps
      ways: ['even', 'uneven', 'bursts'], // its rhythm: spread evenly, in twos and threes, or in runs with gaps
      one: 0.35, soft: 0.55, quiet: 0.35, // chance of a single note in place of a chord; how loud the quieter slices are, and their share
    },
    stutter: 0.09, stutterBusy: 0.165, notBefore: 40, // seconds of plain playing first
    ranges: { cello: [43, 67], bowed: [69, 86], piano: [55, 76] },
  },
  bursts: {                        // more stutters, of more kinds, by a chance of their own
    chance: 0.3, busy: 0.09, notBefore: 30, // per phrase, in calmer playing and in the drives (fewer there: those are the busiest moments for a slow phone); seconds of plain playing first
    where: { end: 3, middle: 2, riff: 3, back: 4 }, // into the next phrase, somewhere in this one, on a note of the riff with room after it, or (under a steady drum) on the backbeat
    pace: { even: 2, faster: 3, slower: 2 }, // how the repeats follow one another
    ticks: [4, 4, 6, 8], close: 1 / 3, apart: 1.25, // how long one lasts, in small steps, and the closest and farthest repeats in it
    across: { over: 3, sides: 3, scatter: 1 }, far: 0.8, // where they land: travelling from one side to the other, side to side, or anywhere
    climb: 0.4, reach: 7,          // chance that the repeats climb or fall through the notes that fit, and how far at most, in half steps
    loud: 0.62,
  },
  cuts: { chance: 0.14, busy: 0.03, runs: [1, 1, 2], slice: [0.75, 0.75, 1.5], parts: ['bowed', 'cello', 'cello'] }, // more chopped sounds too: short ones, always moving from side to side or across
  slides: {                        // now and then a long note slides in pitch
    every: [30, 65], notBefore: 45, // seconds from one to the next (it waits for a phrase to begin with a note that can)
    most: 5,                       // half steps: a recording slid further sounds odd
    never: ['organ'],              // (a pipe can't)
    kinds: { glide: 3, travel: 4, scoop: 2, droop: 1 }, // the held chord slides from the last one's notes to its own; a note moves slowly to another of the chord; it comes up from just below; it sinks away at its end
    seconds: [2, 4], scoop: [0.7, 1.3], droop: 2, // how long the slide takes
  },
  modes: { major:[0,2,4,5,7,9,11], dorian:[0,2,3,5,7,9,10], lydian:[0,2,4,6,7,9,11], mixolydian:[0,2,4,5,7,9,10], minor:[0,2,3,5,7,8,10] },
  rareModes: { phrygian:[0,1,3,5,7,8,10], phrygianDominant:[0,1,4,5,7,8,10], harmonicMinor:[0,2,3,5,7,8,11], lydianDominant:[0,2,4,6,7,9,10] },
  telling: { phrygian:1, phrygianDominant:1, harmonicMinor:4, lydianDominant:1 }, // the chord (counted from home = 0) that gives each rare mode away
  colour: { phrygian:1, phrygianDominant:1, harmonicMinor:6, lydianDominant:3, lydian:3, dorian:5, mixolydian:6 }, // and the note that does
  often: { major: 2, lydian: 2, mixolydian: 2, dorian: 2, minor: 3 }, // how likely each ordinary mode is to be chosen; minor needs more, because it is never chosen from a dark mode and never stays for a shift. Together these give the favourites (the first four) about three quarters of the time
  dark: ['minor', 'phrygian', 'phrygianDominant', 'harmonicMinor'], // never outstay their welcome: from one of these the next move is always to a new key in a mode that is not dark
  rareKeys: 0.1, rareHome: 0.13,   // chance of a rare mode at a key change, and on settling on a home note
  drums: {                         // mainly percussion, inside some of the busy peaks
    chance: 0.45, chanceFloating: 0.2, fullMinutes: 1.2, turnMinutes: 0.4, after: 0.3, // chance per grounded drive; rarer when floating; centred this many minutes after the peak
    kinds: { conga: ['conga', 'conga', 'congaMute', 'quinto'], bongo: ['bongoHigh', 'bongoLow', 'bongoMute', 'bongoMute'], slit: ['slit0', 'slit1', 'slit2', 'slit3'] },
  },
  // Some parts can be played by more than one instrument; a new one may take over each time the part comes in.
  // share: how likely; low and high: its own range; up: how far its notes move to suit it
  voices: {
    marimba: { marimba: { share: 2 }, balafon: { share: 1, low: 60, high: 84, up: 12 } },
    bowed:   { bowed: { share: 1 }, psalterybow: { share: 1, low: 69, high: 88 }, glass: { share: 1, low: 72, high: 88 }, flute: { share: 1, low: 67, high: 91 } },
    cello:   { cello: { share: 2 }, horn: { share: 1, low: 36, high: 64 }, clarinet: { share: 1, low: 50, high: 74 }, sax: { share: 1, low: 44, high: 70 }, // the long held chords
               viola: { share: 0, extra: 2, low: 48, high: 76 }, bassoon: { share: 0, extra: 1, low: 36, high: 62 }, organ: { share: 0, extra: 1, low: 43, high: 72 } }, // (extra: these take the part only by the chance in `extra` below, drawn apart from everything else)
    breath:  { recorder: { share: 2 }, flute: { share: 1, low: 64, high: 86 }, clarinet: { share: 1, low: 55, high: 79 }, hornmute: { share: 1, low: 48, high: 72 }, sax: { share: 1, low: 50, high: 74 }, trumpet: { share: 0, extra: 1, low: 58, high: 79 } }, // (the trumpet has a mute in)
    clink:   { clink: { share: 1, low: 80, high: 98, up: 7 }, bell: { share: 1, low: 80, high: 98, up: 7 }, bowl: { share: 1, low: 57, high: 84, up: -9 } }, // everyday things that ring: glasses and cups; bicycle bells; bowls, a pot lid and a brake drum
  },
  bass: { low: 28, high: 47, top: 51, // the bass is a plucked double bass: its lowest note, the highest a riff may reach, and the highest it ever plays
    other: 0.5, others: { bowbass: {}, tuba: { low: 34, high: 53, top: 53 } } }, // in about half of pieces, by a chance of its own, a bowed double bass (short strokes) or a tuba has the part all through; the tuba sits a little higher
  extra: { cello: 0.4, breath: 0.25 }, // chance that one of a part's extra instruments plays it, in place of the one chosen in the usual way (never one that is also in the cast)
  kits: {                          // everyday things that don't ring, tapped quietly among the percussion
    chance: 0.5,                   // that a piece has a kit
    kinds: { desk: ['key', 'shutter', 'tick', 'snip'], kitchen: ['fork', 'spoon', 'drawer', 'drip'], pocket: ['keyring', 'coin', 'zip'] },
    lengths: [12, 14, 20, 22], hits: [2, 3], from: 0.42, knocks: 0.45, // a line of its own; the energy it needs; and its share of the light knocks in a floating stretch
  },
  ranges: { bowed: { low: 69, high: 88 }, cello: { low: 36, high: 67 }, breath: { low: 64, high: 79 } }, // for the parts that have no pattern
  cast: {                          // the few tuned instruments a piece keeps to, so pieces differ
    four: 0.3, breath: 0.6,        // chance of four in place of three; and that a breath instrument belongs
    fadeSeconds: 20,               // how long a leaving instrument's recordings are kept, while it fades out
    minutes: [12, 20],             // one of them is swapped at the first long calm after this long
    noticeMinutes: 7,              // and its recordings are asked for this long before
    low: ['piano', 'marimba', 'zither', 'clarinetshort', 'hornshort', 'organ', 'bassoonshort'], high: ['harp', 'psaltery', 'kalimba', 'vibes', 'clink', 'fluteshort', 'harmonica', 'strings'], ringing: ['piano', 'harp', 'zither', 'psaltery', 'vibes', 'organ', 'harmonica'], short: ['marimba', 'kalimba', 'clink', 'fluteshort', 'clarinetshort', 'hornshort', 'strings', 'bassoonshort'], // each cast has at least one of each
    families: {                    // and never too many of one family, so no one kind of sound is the sound of every piece
      mallets: ['marimba', 'kalimba', 'vibes', 'clink'], // struck bars and things that ring like them: a piece has one of these, or none at all
      plucked: ['harp', 'zither', 'psaltery'], blown: ['fluteshort', 'clarinetshort', 'hornshort'],
      fresh: ['strings', 'organ', 'harmonica', 'bassoonshort'], // bowed, blown and held sounds that don't begin with a tap: a piece has one of these, or none at all
    },
    most: { plucked: 2, blown: 1 }, // of these, at most this many in a cast (the short blown notes are the likeliest to sound fake)
    noMallets: 0.35,               // chance that a piece has no mallet instrument at all; the rest have exactly one
    fresh: 0.5,                    // chance that a piece has one of the fresh family; the rest stay all taps, plucks and short blown notes, and play the very notes they did before this family came
    held: ['organ', 'harmonica'],  // these sound for as long as they are held, so each of their notes is given an end
    heldNotes: { share: 0.9, most: 6, plain: 2 }, // it lasts this share of the way to the instrument's next note; never longer than this many small steps; and this many where the next note isn't known
  },
  sparse: {                        // a few notes, then real quiet, in some of the calm parts
    chance: 0.88,                  // chance that a long calm holds one, or a solo in its place (never two long calms without either)
    minutes: [2, 2.6],             // how long, when the calm has room: always clear of the drives on both sides
    turnMinutes: 0.35, silence: [4, 8], // everything else falls away this fast; seconds from a phrase's last note to the next phrase
    notes: [2, 5], gaps: [2, 3, 3, 4, 6], ringing: 0.8, answer: 0.3, echo: 0.35, bass: 0.3, held: 0.18,
  },
  imperfect: {                     // played a little loosely, on slightly worn instruments, at times; the notes themselves never change
    waves: [11, 4.7], bias: 0.1,   // minutes; two slow curves that decide how loose it is: 0 is clean, 1 is loosest. More bias, more loose
    lean: [0.009, 0.015], leanDrift: 0.0035, jitter: 0.002, // seconds each instrument keeps ahead or behind, how far that wanders, and by note (25 thousandths at most in all)
    cents: [4, 7], centsDrift: 2.5, driftMinutes: [2, 5],   // hundredths of a semitone each is out of tune, and how far that wanders
    tuning: { bass: 0.4, cello: 0.5, bowed: 0.6 },          // long held notes stay closer to true, or they turn sour
    wobble: { chance: 0.45, worn: 0.8, cents: [6, 11], hz: [0.35, 0.8] }, // a slow waver on some notes long enough to show it
    worn: { minutes: [1.5, 2.8], rest: [1.5, 4], fadeMinutes: 0.4, sparse: 0.5 }, // one instrument dull and narrow for a while; and the chance that a sparse passage is
  },
  places: {                        // where each sound sits, from -1 (left) to 1 (right); the big drums and the bass stay in the middle
    most: 0.8,                     // never further out than this: hard left or right is tiring in headphones
    spots: { strings: 0.45, organ: -0.22, harmonica: 0.24, bassoonshort: -0.56, harp: -0.65, psaltery: -0.5, vibes: -0.4, clarinetshort: -0.3, piano: -0.15, hornshort: 0.15, fluteshort: 0.3, marimba: 0.38, zither: 0.52, kalimba: 0.62, clink: 0.7, cello: 0, bowed: -0.45, breath: 0.4, bass: 0 },
    widths: { marimba: 0.32, vibes: 0.3, piano: 0.2, harp: 0.12, kalimba: 0.12, cello: 0.4 }, // how far its lowest and highest notes lie to either side of that, as the bars of a marimba do
    hits: { kick: 0, low: 0, slap: 0.1, snare: 0.14, rim: -0.16, slap2: 0.22, shakeSlap: 0.3, guiroHit: -0.4, tsk: -0.3, box: -0.3, tap: -0.5, wood: 0.7, log: -0.6, scrape: -0.72, rub: 0.5, shakeDown: 0.55, shakeUp: 0.68,
      conga: -0.5, congaMute: -0.6, quinto: -0.35, bongoHigh: 0.6, bongoLow: 0.42, bongoMute: 0.5, slit0: -0.75, slit1: -0.2, slit2: 0.25, slit3: 0.75 }, // drummers spread across a room
    kit: 0.7,                      // the everyday things lie in a row this wide
    hop: { ways: ['sides', 'steps', 'scatter'], seconds: [15, 40], two: 0.4, far: 0.7, stays: ['kick', 'low', 'shakeDown', 'shakeUp'] }, // while the playing is clean, one instrument's notes (or two instruments') jump about, in one way for a while
    solo: 0.4, pair: 0.4,          // an instrument alone moves in to this share of its usual distance; a pair sit this far to each side
    echoes: 0.6, echoFar: 0.65, slices: 0.85, sliceFar: 0.6, // chance that a note's echoes, or a chopped sound, jump from side to side, and how far
  },
  phrases: {                       // between the drives each instrument plays a phrase, rests, and plays again, so they take turns
    notBefore: 45,                 // seconds of unbroken playing first
    until: 0.85,                   // the resting thins out as a drive arrives, and is gone by this share of its build-up
    play: [24, 48], rest: [16, 40],// small steps a phrase lasts, and a rest (each rounded up to whole rounds of the pattern)
    answer: 0.35, tail: [2, 4], wait: [2, 4], soft: 0.8, // chance that another instrument answers with the phrase's last few notes; how many, how soon, how loud
  },
  solo: {                          // one instrument alone, or two taking turns, in some long calms, in place of a sparse passage
    share: 0.6,                    // of the long calms that hold either; never three of one kind running
    carries: ['piano', 'harp', 'zither', 'psaltery', 'marimba', 'vibes', 'kalimba'], // those loud and full enough to be heard alone: glasses or short blown notes by themselves sound like the music has stopped
    minutes: [1.5, 1.9], turnMinutes: 0.3, // how long, with everything else falling away and coming back
    two: 0.4,                      // chance that it is a pair, when two of them can carry it
    turns: [24, 44],               // small steps each of a pair plays before handing over
    more: 0.4,                     // each time round, one note of its pattern moves; this is the chance of a second
  },
  tape: {                          // loops of tape: a few seconds of the piece's own instruments, recorded once, and from then on handled as one thing, as on a tape machine or an early sampler
    notBefore: 1.2,                // minutes of plain playing first
    minutes: [1.3, 2.6], rest: [0.05, 0.2], // how long loops run, and how long there are none: about half the time in all, since they also stop for key changes, solos and sparse passages
    same: { rounds: [8, 12], seconds: 24, high: 74, highSeconds: 12 }, // (high: a loop that sounds this high on average, as midi notes, is bright and wears out sooner, so it gets only highSeconds)
    // a loop goes round unchanged this many times at most, and no longer than this (but always at least 3 times); then something about it changes
    changes: { rest: 1, back: 1, thin: 2, speed: 2 }, // what may change, and how likely: it stops for a while and comes back, it turns about, a note or two is left out (on the beat only), or it runs at double or half speed
    away: [2, 4],                  // how long it stops for, in seconds
    round: 2,                      // once round takes at least this long as heard: a shorter loop is recorded twice or more in a row, with a difference in every second one and always in the last
    steady: ['hornshort', 'harmonica', 'bassoonshort'], // never run faster than they were played: it makes them harsh
    two: 0.3, twoAfter: 2,         // chance that a second loop of another length joins the first, and how many phrases later
    things: 0.3,                   // chance that a loop is made of knocks and everyday things, not notes
    knocks: ['wood', 'log', 'box', 'tap', 'scrape', 'rub', 'rim', 'guiroHit', 'slit0', 'slit2', 'bongoMute', 'congaMute'],
    lengths: [5, 6, 7, 9, 10, 11, 12, 14], notes: [3, 6], // small steps in a loop of knocks, and how many (a loop of notes is the piece's riff, up to 16 steps of it)
    speeds: [[0.5, 3], [1, 3], [2, 2], [2 / 3, 2], [0.75, 2], [1.5, 1]], // how fast the tape runs, and how likely: half speed sounds an octave lower, 2/3 a fifth lower, 3/4 a fourth lower; the notes recorded are chosen so that what is heard fits
    locked: [0.5, 1, 2],           // a loop on the beat is cut up and each piece set in its place; only these speeds can be. Loops of knocks always are; a loop of notes may run loose in a calm, one at a time, but never against a steady drum
    back: [0, 0, 0.35, 1],         // the share of a loop played backwards: none, some of it, all
    rounds: [2, 3, 4, 6],          // times round before the tape may turn about
    worn: 0.5, crunch: 0.5, wobble: [0, 0, 5, 9], sway: [0.4, 1.1], // chance it is dull and narrow, chance it is recorded too loud (never one that runs fast, which grates), how far its speed wavers (hundredths of a half step), and how many times a second
    startUp: 0.5, upSeconds: 0.5,  // chance that it begins like a tape getting up to speed
    slowDown: 0.7, stopSeconds: 1.3, // and that it ends slowing to a stop
    loud: 0.8, ring: 1.4, far: [0.25, 0.6], // how loud; how soon its notes die away (so they don't pile up as the loop goes round); how far to the left or right it sits
  },
  thin: {                          // pieces differ in how many notes they play: each has a fullness of its own, all the way through
    full: [0.42, 0.95],            // the share of its patterns' notes a piece plays, against all of them
    crowd: [1, 2],                 // how many more instruments than one play together at a drive's height, in the thinnest piece and in the fullest
    weave: 0.3,                    // and the thinnest piece's floating line has this many more rests (as a share of its steps)
  },
  breath: { chance: 0.1, chanceHome: 0.16, chords: [2, 4], notBefore: 90, vel: 0.62 }, // a recorder or another wind, a slow note or two at a time; chance per phrase that it begins
  // lowest and highest note, possible pattern lengths, share of steps with a note
  patterns: {
    piano:   { low:55, high:79, lengths:[16,12,20], fill:0.50 },
    marimba: { low:48, high:72, lengths:[10,12,14], fill:0.55 },
    harp:    { low:62, high:86, lengths:[14,18,22], fill:0.38 },
    kalimba: { low:64, high:83, lengths:[9,11,13],  fill:0.42 },
    vibes:   { low:60, high:81, lengths:[15,20,24], fill:0.30 },
    zither:  { low:57, high:83, lengths:[13,16,20], fill:0.36 },
    psaltery:{ low:69, high:90, lengths:[15,19,21], fill:0.32 },
    fluteshort:    { low:69, high:91, lengths:[11,13,17], fill:0.30 }, // short blown notes
    clarinetshort: { low:52, high:84, lengths:[10,13,16], fill:0.32 },
    hornshort:     { low:41, high:64, lengths:[12,14,17], fill:0.26 },
    clink:   { low:72, high:91, lengths:[13,17,19], fill:0.28 },
    strings:      { low:48, high:84, lengths:[12,14,18], fill:0.30 }, // the fresh family, always last here: short bowed strings (cellos, violas and violins as one instrument)
    organ:        { low:50, high:79, lengths:[12,16,20], fill:0.28 }, // a small organ
    harmonica:    { low:60, high:84, lengths:[11,14,17], fill:0.26 },
    bassoonshort: { low:38, high:65, lengths:[10,12,16], fill:0.28 },
  },
}

export function random(seed) {
  let a = seed >>> 0
  return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296 }
}
const mod = (a, n) => ((a % n) + n) % n
const clamp = (x, a, b) => Math.max(a, Math.min(b, x))
// n hits spread as evenly as possible over len steps
const spread = (n, len, turn = 0) => Array.from({ length: len }, (_, i) => mod((i + turn) * n, len) < n)

export class Composer {
  constructor(seed) {
    this.r = random(seed); this.time = 0; this.tick = 0
    this.tonic = this.int(0, 11); this.mode = this.pick(this.weighted(Object.keys(RULES.modes)))
    this.bar = this.pick(RULES.bars); this.tempoPhase = this.r(); this.pace = this.within(RULES.speed.piece)
    this.gap = null; this.slam = false; this.mute = false; this.groove = null; this.lastDrops = { yes: false, run: 0 }
    this.c = random(seed ^ 0x9e3779b9); this.mallets = this.c() < RULES.cast.noMallets ? 0 : 1; this.full = this.c() // chance of its own for what kind of piece this is: with a mallet instrument or without, and how full
    this.fresh = random(seed ^ 0xb29c6a7f)() < RULES.cast.fresh ? 1 : 0; this.xv = random(seed ^ 0x1ae59ea8) // chances of their own for the sounds that came later (the fresh family, and the extra instruments for the held parts), so a piece without them keeps the notes it had. These two numbers were picked so that pieces 1001 to 1009 and 7290, which the owner's notes point into, begin without any
    this.names = Object.keys(RULES.patterns).filter(n => this.fresh || !RULES.cast.families.fresh.includes(n)) // the pattern instruments this piece may ever use
    this.cast = this.pick(this.casts(this.r() < RULES.cast.four ? 4 : 3)); this.breathing = this.r() < RULES.cast.breath; this.kit = this.newKit(); this.coming = null
    this.opener = this.pick(this.cast.filter(n => RULES.cast.ringing.includes(n))); this.order = [this.opener, ...this.shuffle(this.cast.filter(n => n !== this.opener))]
    this.on = new Set([this.opener])
    this.q = random(seed ^ 0x5bd1e995) // chance of its own for the imperfections, so they never change which notes are played
    this.loosePhase = [this.q(), this.q()]; this.habits = {}; for (const n of [...this.cast, 'cello', 'bowed', 'breath', 'perc', 'bass']) this.newHabit(n)
    this.f = random(seed ^ 0x2545f491); this.solos = []; this.lastQuiet = { solo: false, run: 0 } // and for the phrases and solos
    this.p = random(seed ^ 0x3c6ef372); this.hop = { to: 0, at: {} }; this.jumps = new Map() // and for left and right
    this.v = random(seed ^ 0x1b873593); this.lastSnare = null // and for which sounds a drive's backbeat has
    this.bt = random(seed ^ 0x243097b2); this.lastBeat = null; this.turns = 0 // and for where its low drum falls. (This number was picked so that 1001 at 3 minutes and 1002 at 7, which the owner's open questions about the drums point into, keep the plain four)
    this.tp = random(seed ^ 0x85ebca6b); this.tapes = []; this.tapeId = 0; this.tapeSpell = null; this.tapeAt = RULES.tape.notBefore // and for the loops of tape
    this.fx = random(seed ^ 0x6c62272e); this.burst = null; this.cutting = null; this.slideAt = RULES.slides.notBefore; this.heldNotes = [] // and for the later effects: more stutters and chops, and the slides
    this.rf = random(seed ^ 0x7f4a7c15); this.riffs = []; for (let n = RULES.riff.count[Math.floor(this.rf() * RULES.riff.count.length)]; n > 0; n--) this.riffs.push(this.newRiff()) // and for the riffs: this piece's own, made once
    this.rd = random(seed ^ 0x4cf5ad43); this.altered = false; this.lastAlt = null // and for the small changes in them, and which comes back
    this.theme = 0; this.themeAt = 0; this.playing = null; this.riffLevel = 0; this.riffSpell = { on: true, to: RULES.riff.on[0] + this.rf() * (RULES.riff.on[1] - RULES.riff.on[0]) }
    this.spell = { part: null, from: 0, to: this.q() * RULES.imperfect.worn.rest[0] }
    this.level = {}; this.parts = {}; this.lastCello = []
    for (const name of this.names) { this.parts[name] = this.newPattern(name); this.level[name] = 0 }
    for (const n of ['bass', 'cello', 'bowed', 'perc']) this.level[n] = 0
    const first = this.parts[this.opener].steps; while (!first[0]) first.push(first.shift()); first[0].rank = 0 // every piece begins with a note
    this.voice = {}
    { const b = random(seed ^ 0xc1170c7e), B = RULES.bass, l = Object.keys(B.others), yes = b() < B.other, k = l[Math.floor(b() * l.length)]; if (yes) this.voice.bass = k } // (this number, too, was picked so that pieces 1001 to 1009 and 7290 keep the plucked bass)
    this.usual = {}; for (const n in RULES.voices) this.newVoice(n) // usual: the instrument the old dice chose for each part, which says how the dice fall from here on, whoever plays it
    this.breath = 0; this.sparses = []; this.phrase = null; this.phraseOf = null; this.skipped = { sparse: true }
    this.lift = 0; this.span = null; this.chopRest = 0; this.sceneIn = this.pick(RULES.scenes)
    this.chordLeft = 0; this.barStep = 0; this.scene = 0; this.percRest = 0; this.newBeat(); this.weave = this.newWeave(); this.newAccents()
    this.later = new Map(); this.takes = 0; this.echo = null; this.chop = null; this.stutter = null; this.bassLine = this.pick(RULES.grounded.bassLines)
    this.leaving = null; this.staying = false; this.palette = null; this.drumPeak = null
    this.coming = this.nextCast(); this.waves = []; this.addWaves(); this.plan()
  }
  int(a, b) { return a + Math.floor(this.r() * (b - a + 1)) }
  within([a, b]) { return a + this.r() * (b - a) }
  pick(l) { return l[Math.floor(this.r() * l.length)] }
  shuffle(l) { l = [...l]; for (let i = l.length - 1; i > 0; i--) { const j = this.int(0, i); [l[i], l[j]] = [l[j], l[i]] } return l }

  casts(size) { // every good mix of this many
    const C = RULES.cast, all = this.names, mixes = all.reduce((l, n) => [...l, ...l.map(c => [...c, n])], [[]])
    const count = (c, family) => c.filter(n => C.families[family].includes(n)).length
    return mixes.filter(c => c.length === size && [C.low, C.high, C.ringing, C.short].every(kind => c.some(n => kind.includes(n))) && count(c, 'mallets') === this.mallets && count(c, 'fresh') === this.fresh && Object.keys(C.most).every(f => count(c, f) <= C.most[f]))
  }
  newKit() { return this.r() < RULES.kits.chance ? this.pick(Object.keys(RULES.kits.kinds)) : null }
  nextCast() { // decided long before it happens, so its recordings can be fetched in good time; book() then finds it a long calm
    const next = this.pick(this.casts(this.cast.length).filter(c => c.filter(n => !this.cast.includes(n)).length === 1)), fresh = next.find(n => !this.cast.includes(n)), voice = {}, usual = {}
    for (const p of [fresh, 'cello', 'bowed', 'breath']) if (RULES.voices[p]) voice[p] = this.pickVoice(p, next, usual)
    return { notBefore: this.time / 60 + this.within(RULES.cast.minutes), at: null, cast: next, fresh, voice, usual, breathing: this.r() < RULES.cast.breath, kit: this.newKit() }
  }
  changeCast() { // one leaves and another takes its place, at the calmest point of a long calm; the held, bowed and breath instruments may change too
    const { cast: next, fresh, voice, usual, breathing, kit } = this.coming
    this.leaving = { names: this.needs(), until: this.time + RULES.cast.fadeSeconds } // what leaves is still fading out, so its recordings are wanted a little longer
    this.cast = next; Object.assign(this.voice, voice); Object.assign(this.usual, usual); this.breathing = breathing; this.kit = kit
    for (const n of [...this.on]) if (!next.includes(n)) this.on.delete(n)
    this.newHabit(fresh); this.parts[fresh] = this.newPattern(fresh); this.on.add(fresh); this.weave = this.newWeave(); this.wake()
  }
  // ---- imperfections
  newHabit(part) { // some drag, some rush; the tuned instruments never all the same way
    const I = RULES.imperfect, q = this.q, within = ([a, b]) => a + q() * (b - a), others = this.cast.filter(n => n !== part && this.habits[n]), sum = others.reduce((s, n) => s + Math.sign(this.habits[n].lean), 0)
    const way = this.cast.includes(part) && sum !== 0 ? -Math.sign(sum) : q() < 0.5 ? -1 : 1
    this.habits[part] = { lean: way * within(I.lean), cents: (q() < 0.5 ? -1 : 1) * within(I.cents), phase: q(), phase2: q(), minutes: within(I.driftMinutes) }
  }
  loose() { // 0 clean to 1 loosest
    const I = RULES.imperfect, m = this.time / 60, s = 0.6 * Math.sin(2 * Math.PI * (m / I.waves[0] + this.loosePhase[0])) + 0.4 * Math.sin(2 * Math.PI * (m / I.waves[1] + this.loosePhase[1])), x = clamp((s + I.bias) / 0.4, 0, 1)
    return Math.max(x * x * (3 - 2 * x), this.passage()?.worn ? this.quiet() : 0)
  }
  worn(part) { // 0 to 1: how dull and narrow this instrument sounds now
    const s = this.spell, m = this.time / 60, x = s.part === part ? clamp(Math.min(m - s.from, s.to - m) / RULES.imperfect.worn.fadeMinutes, 0, 1) : 0
    return Math.max(x * x * (3 - 2 * x), this.passage()?.worn && this.cast.includes(part) ? this.quiet() : 0)
  }
  newSpell() { // a rest, or one instrument's turn
    const W = RULES.imperfect.worn, m = this.time / 60, rest = this.spell.part !== null, [a, b] = rest ? W.rest : W.minutes, on = [...this.on, 'cello']
    this.spell = { part: rest ? null : on[Math.floor(this.q() * on.length)], from: m, to: m + a + this.q() * (b - a) }
  }
  imperfect(part, o, loose, g) { // what this note's player adds to it
    const I = RULES.imperfect, h = this.habits[part], out = { late: 0 }; if (!h) return out
    const turn = 2 * Math.PI * this.time / 60 / h.minutes, q1 = this.q(), q2 = this.q(), q3 = this.q(), q4 = this.q()
    if (!o.cut && part !== 'bass' && o.hit !== 'kick' && !o.punch) out.late = loose * (part === 'perc' ? 1 - g : 1) * (h.lean + I.leanDrift * Math.sin(turn + 6.3 * h.phase) + (o.take ? 0 : I.jitter * (2 * q1 - 1)) - 0.0045)
    if (o.hit) return out
    const cents = loose * (I.tuning[part] ?? 1) * (h.cents + I.centsDrift * Math.sin(turn + 6.3 * h.phase2)), worn = part === 'bass' ? 0 : this.worn(part), W = I.wobble
    if (Math.abs(cents) > 0.2) out.cents = cents
    if (worn > 0.05) out.worn = worn
    if (!o.cut && !o.ring && part !== 'bass' && !RULES.cast.short.includes(part) && !RULES.cast.held.includes(part) && q2 < Math.max(W.chance * loose, W.worn * worn)) out.wobble = { cents: Math.max(loose, worn) * (W.cents[0] + q3 * (W.cents[1] - W.cents[0])) * (I.tuning[part] ?? 1), hz: W.hz[0] + q4 * (W.hz[1] - W.hz[0]) }
    return out
  }
  // ---- left and right: each sound has a place of its own; in clean stretches some jump about instead
  newHop() {
    const H = RULES.places.hop, from = [...this.on, 'perc'], take = () => from.splice(Math.floor(this.p() * from.length), 1)[0], [a, b] = H.seconds, first = take()
    this.hop = { parts: this.p() < H.two && from.length ? [first, take()] : [first], way: H.ways[Math.floor(this.p() * H.ways.length)], to: this.time + a + this.p() * (b - a), at: {} }
  }
  jump(part) { // where this instrument's next note lands
    const { way, at } = this.hop, far = RULES.places.hop.far, h = at[part] ??= { n: Math.floor(this.p() * 8), x: 0 }; h.n++
    if (way === 'sides') return h.x = h.n % 2 ? far : -far
    if (way === 'steps') return h.x = far * (Math.abs(h.n % 8 - 4) / 2 - 1)
    let x; do x = far * (2 * this.p() - 1); while (Math.abs(x - h.x) < 0.35); return h.x = x
  }
  place(n, notes) {
    const P = RULES.places, voice = n.voice ?? n.part, kinds = n.hit && RULES.kits.kinds[n.voice], most = x => clamp(x, -P.most, P.most)
    if (n.part === 'tape') return n.pan
    if (n.part === 'bass' || n.hit === 'kick' || n.hit === 'low' || n.mid) return 0 // and the knock on top of the low drum
    const lone = this.solo(), alone = !n.hit && lone?.parts?.includes(n.part) ? this.alone() : 0 // a soloist comes in towards the middle and keeps still
    if (n.take && (n.cut || n.bright)) { // echoes and slices: decided once for each, then from side to side
      let j = this.jumps.get(n.take); if (!j) { this.jumps.set(n.take, j = this.p() < (n.cut ? P.slices : P.echoes) ? { way: this.p() < 0.5 ? -1 : 1, far: n.cut ? P.sliceFar : P.echoFar } : {}); if (this.jumps.size > 60) this.jumps.delete(this.jumps.keys().next().value) }
      if (j.way) return j.far * (1 - 0.5 * alone) * (j.way = -j.way)
    }
    let x = kinds ? P.kit * (kinds.length > 1 ? 2 * kinds.indexOf(n.hit) / (kinds.length - 1) - 1 : 0.5) : n.hit ? P.hits[n.hit] : P.spots[n.part]
    let wide = 0; if (P.widths[n.part] && !n.hit) { const q = this.reach(n.part, voice); x += wide = P.widths[n.part] * (2 * clamp((n.midi - q.low) / (q.high - q.low), 0, 1) - 1) }
    const clean = 1 - clamp(2.5 * this.loose(), 0, 1)
    if (clean > 0 && alone < 1 && this.hop.parts?.includes(n.part) && !n.cut && !n.flam && !P.hop.stays.includes(n.hit)) x += (this.jump(n.part) - x) * clean * (1 - alone)
    if (alone) x += ((lone.parts.length === 1 ? (P.spots[n.part] + wide) * P.solo : (lone.parts.indexOf(n.part) ? P.pair : -P.pair) + wide * 0.5) - x) * alone
    return most(x)
  }
  book() { // the cast changes at the first long calm that is far enough off
    const c = this.coming; if (c.at !== null) return
    const w = this.waves.find((w, i) => i > 0 && w.long && w.calm >= c.notBefore); if (w) c.at = w.calm
  }
  needs() { // the recordings this piece uses now, and those of the cast that comes next (from 7 minutes before)
    const of = (cast, voice, breathing, kit) => [...cast.map(p => voice[p] ?? p), voice.cello, voice.bowed, ...(breathing ? [voice.breath] : []), ...(kit ? [kit] : [])], c = this.coming, l = this.leaving
    return [...new Set(['perc', this.voice.bass ?? 'bass', ...of(this.cast, this.voice, this.breathing, this.kit), ...(c && c.at !== null && this.time / 60 >= c.at - RULES.cast.noticeMinutes ? of(c.cast, { ...this.voice, ...c.voice }, c.breathing, c.kit) : []), ...(l && this.time < l.until ? l.names : [])])].sort()
  }
  pickVoice(part, cast = this.cast, usually = this.usual) { // the usual choice is always made, so the dice fall as they did; then, by a chance of its own, one of the part's extra instruments may take its place
    const v = RULES.voices[part], usual = usually[part] = this.pick(Object.keys(v).flatMap(k => Array(v[k].share).fill(k))); if (!RULES.extra[part]) return usual
    const yes = this.xv() < RULES.extra[part], pool = Object.keys(v).filter(k => v[k].extra && !cast.includes(k)).flatMap(k => Array(v[k].extra).fill(k)), k = pool[Math.floor(this.xv() * pool.length)]
    return yes && k ? k : usual
  }
  newVoice(part) { if (RULES.voices[part]) this.voice[part] = this.pickVoice(part) }
  deep() { const B = RULES.bass; return { low: B.low, high: B.high, top: B.top, ...B.others[this.voice.bass] } } // the range of this piece's bass
  root() { const { low } = this.deep(); return low + mod(this.chord[0] - low, 12) } // the lowest home note of the chord it can play
  reach(part, voice = this.voice[part]) { // the range this part has with this instrument
    const p = RULES.patterns[part] ?? RULES.ranges[part], v = RULES.voices[part]?.[voice] ?? {}
    return { low: v.low ?? p.low, high: v.high ?? p.high, up: v.up ?? 0 }
  }

  // ---- harmony
  scale(t = this.tonic + this.lift, m = this.mode) { return (RULES.modes[m] ?? RULES.rareModes[m]).map(i => mod(i + t, 12)) }
  chordOn(degree, scale) { return [0, 2, 4, 6, 8].map(k => scale[mod(degree + k, 7)]) }  // root, 3rd, 5th, 7th, 9th
  usable(scale) { // leave out the chord with the unsettled (diminished) fifth
    return [0, 1, 2, 3, 4, 5, 6].filter(d => mod(scale[mod(d + 4, 7)] - scale[d], 12) === 7)
  }
  softened(c) { // a 7th or 9th a half step from the root grinds, so leave it out
    return c.filter((p, i) => i < 3 || (i === 4 ? mod(p - c[0], 12) !== 1 : true) && (i === 3 ? mod(p - c[0], 12) !== 11 || c[1] === mod(c[0] + 4, 12) : true))
  }
  newLoop(from) { // two chords: the one that shares most with what we are leaving, and home; or, from home, the chord that gives the mode away
    const scale = this.scale(), ok = this.usable(scale), share = d => this.chordOn(d, scale).slice(0, 4).filter(p => from.includes(p)).length
    const first = [...ok].sort((a, b) => share(b) - share(a))[0], tell = RULES.telling[this.mode]
    this.loop = first === 0 ? [0, tell ?? this.pick(ok.filter(d => d !== 0))] : [first, 0]
  }
  weighted(modes, of = m => m) { return modes.flatMap(x => Array(RULES.often[of(x)] ?? 1).fill(x)) }
  moveKey() {
    const old = new Set(this.scale()), here = this.chord, gloom = RULES.dark.includes(this.mode)
    const near = modes => { const l = []; for (let t = 0; t < 12; t++) for (const m in modes) {
      const shared = this.scale(t, m).filter(p => old.has(p)).length
      if ((shared === 5 || shared === 6) && t !== this.tonic && !(gloom && RULES.dark.includes(m))) l.push([t, m])
    } return l }
    let choices = this.r() < RULES.rareKeys ? near(RULES.rareModes) : []; if (!choices.length) choices = near(RULES.modes);
    [this.tonic, this.mode] = this.pick(this.weighted(choices, c => c[1]))
    this.newLoop(here)
    if (this.r() < 0.6 && !this.evenBars()) { this.bar = this.pick(RULES.bars); this.percRest = this.bar * 6; this.newBeat() }
  }
  newSpan() { // a long stretch on one home note, then a shorter one that moves, then home again
    const H = RULES.harmony, m = this.time / 60, was = this.span?.kind
    this.lift = 0
    if (was === 'home') {
      const kind = this.r() < H.shift && !RULES.dark.includes(this.mode) ? 'shift' : 'two'
      this.span = { kind, to: m + this.within(H.movingMinutes), left: 0, at: 1 }
      if (kind === 'two') { this.moveKey(); this.staying = false; this.palette = null }
    } else {
      this.span = { kind: 'home', to: m + this.within(was ? H.homeMinutes : H.firstMinutes) }
      if (was !== 'shift') { // settling in a new key: the scale starts from a few notes again
        this.staying = true; this.phrases = 0
        if (was && this.riffs.length > 1) this.nextTheme(this.rf()) // and another of the piece's riffs has its turn
        if (this.r() < RULES.rareHome) this.mode = this.lastRare = this.pick(Object.keys(RULES.rareModes).filter(m => m !== this.lastRare))
      }
    }
  }
  stay() { // one more phrase over the home note; the scale opens up a note at a time
    const scale = this.scale(), special = RULES.colour[this.mode] ?? 5, order = [0, 4, 2, special, ...[6, 3, 5, 1].filter(d => d !== special)].map(d => scale[d])
    this.palette = [...new Set([...order.slice(0, 3 + Math.floor(this.phrases++ / 2)), ...this.riffNotes()])] // the notes this stretch's riff needs are open from the start
    this.chord = this.softened(this.chordOn(0, scale)).filter(p => this.palette.includes(p))
  }
  nextChord() { // at the end of every phrase; most times the harmony stays where it is
    if (this.evenBars() && this.bar !== 16) { this.bar = 16; this.newBeat(); this.bassLine = this.pick(RULES.grounded.bassLines) }
    const H = RULES.harmony
    if (!this.span || this.time / 60 >= this.span.to) this.newSpan()
    const s = this.span
    if (s.kind !== 'home' && --s.left <= 0) { // the other chord's turn, or the whole music moves and comes back
      s.left = this.pick(H.hold)
      if (s.kind === 'two') s.at = 1 - s.at
      else this.lift = this.lift ? 0 : (s.by = s.by === undefined || this.r() < H.another ? this.pick(H.shifts) : s.by)
    }
    this.planRiff()
    if (s.kind === 'two') this.chord = this.softened(this.chordOn(this.loop[s.at], this.scale())); else this.stay()
    this.chordLeft = this.chordTicks = this.pick(RULES.phraseBars) * this.bar
    const P = this.playing, once = !!P?.alt && this.chordTicks < 1.5 * P.riff.L; if (once && this.altered) P.alt = null; this.altered = once && !!P.alt // never two whole phrases in a row with changes
  }
  tuned(target, low, high) { return this.nearest(target, low, high, this.palette ?? this.chord) } // patterns may use the whole scale while the chords stand still
  nearest(target, low, high, set = this.chord) { // the chord note closest to where the pattern wants to be
    let best = null
    for (let m = low; m <= high; m++) if (set.includes(mod(m, 12)) && (best === null || Math.abs(m - target) < Math.abs(best - target))) best = m
    return best
  }

  // ---- repeating patterns
  fullness() { const [a, b] = RULES.thin.full; return a + this.full * (b - a) } // the share of its patterns' notes this piece plays
  newPattern(name) {
    const p = RULES.patterns[name], length = this.pick(p.lengths), hits = spread(Math.round(length * p.fill), length, this.int(0, length - 1))
    let at = (p.low + p.high) / 2
    const steps = hits.map(h => {
      if (!h) return null
      at = clamp(at + this.pick([-7, -5, -4, -3, 3, 4, 5, 7]), p.low, p.high)
      return { target: at, rank: this.r(), loud: 0.55 + 0.45 * this.r() }
    })
    return { length, steps, count: 0, changeAt: this.int(3, 5) }
  }
  // ---- riffs: a piece's own short tunes
  newRiff() { // a rhythm with space in it, and a shape: a repeated note, steps, a leap that steps back. Kept as steps of the scale, so it is the same tune in any key
    const R = RULES.riff, f = this.rf, of = l => l[Math.floor(f() * l.length)]
    for (let tries = 0; ; tries++) {
      const L = of(R.lengths), hits = []; for (let b = 0; b < L / 4; b++) hits.push(...of(b ? R.cells : R.first))
      const at = hits.map((h, i) => h ? i : -1).filter(i => i >= 0), n = at.length, gaps = at.map((x, k) => (k + 1 < n ? at[k + 1] : L) - x)
      const ok = n >= Math.max(R.notes[0], L / 4) && n <= Math.min(R.notes[1], L / 2) && Math.max(...gaps) >= 3 && at.some(i => i % 4) && at.filter(i => i < 16).length >= 2 && !this.riffs.some(o => o.L === L && o.steps.every((s, i) => !!s === !!hits[i]))
      let d = of(R.starts), leap = 0; const degs = [d]
      for (let k = 1; k < n; k++) { let m = leap ? -Math.sign(leap) : of(R.moves); leap = Math.abs(m) >= 3 ? m : 0; if (d + m > 7 || d + m < -3) m = -m; d += m; degs.push(d) }
      const wide = Math.max(...degs) - Math.min(...degs), shaped = wide > 0 && wide <= R.span && (degs.some((x, k) => k && x === degs[k - 1]) || degs.some((x, k) => k && Math.abs(x - degs[k - 1]) >= 3))
      if ((ok && shaped) || tries > 400) { let k = 0; return { id: this.riffs.length + 1, L, steps: hits.map((h, i) => h ? { deg: degs[k++], loud: i === 0 ? 1 : i % 4 === 0 ? 0.88 : i % 2 === 0 ? 0.8 : 0.72 } : null) } }
    }
  }
  rise(d, scale) { return 12 * Math.floor(d / 7) + mod(scale[mod(d, 7)] - scale[0], 12) } // half steps from the home note to this step of the scale
  varied(riff) { // the same tune with one or two notes changed; its first note, its reach and its rest are kept, so it stays the same tune and fits wherever the plain one does
    const R = RULES.riff, f = this.rd, of = l => l[Math.floor(f() * l.length)], L = riff.L, kinds = Object.keys(R.changes).flatMap(k => Array(R.changes[k]).fill(k)), all = riff.steps.filter(Boolean).map(s => s.deg), low = Math.min(...all), high = Math.max(...all)
    for (let tries = 0; tries < 60; tries++) {
      const steps = riff.steps.map(s => s && { ...s })
      for (let n = of([1, 2]); n > 0; n--) {
        const at = steps.map((s, i) => s ? i : -1).filter(i => i > 0), last = at[at.length - 1], kind = of(kinds), i = kind === 'end' ? last : of(at); if (i === undefined) break
        if (kind === 'drop') steps[i] = null
        else if (kind === 'move') steps[i].deg += of([1, -1, 2, -2])
        else if (kind === 'end') steps[i].deg = of([0, 2, 4, steps[i].deg + 1, steps[i].deg - 1])
        else { const free = steps.map((s, j) => !s && j % 2 === 0 ? j : -1).filter(j => j > 0); if (!free.length) break; const j = of(free); let k = j; while (!steps[k]) k--; steps[j] = { deg: steps[k].deg + of([1, -1, 1, -1, 0]), loud: 0.72 } }
      }
      const at = steps.map((s, i) => s ? i : -1).filter(i => i >= 0), degs = at.map(i => steps[i].deg), changed = steps.filter((s, i) => s?.deg !== riff.steps[i]?.deg).length
      if (changed >= 1 && changed <= 2 && at.length >= 3 && at.length <= Math.max(all.length, Math.min(R.notes[1], L / 2)) && Math.min(...degs) >= low && Math.max(...degs) <= high && new Set(degs).size > 1 && Math.max(...at.map((x, k) => (at[k + 1] ?? L) - x)) >= 3) return { L, steps }
    }
    return null
  }
  pitches(riff, low, high, by = 0, scale = this.scale(), turn = 0) { // the riff's notes for an instrument with this range: its home note is put where the whole shape fits, as near the middle as it can be, so the shape is never bent; null if it cannot fit
    const off = d => this.rise(d, scale), offs = riff.steps.map(s => s ? off(s.deg + by) : null), all = offs.filter(x => x !== null), mid = (Math.min(...all) + Math.max(...all)) / 2 - (low + high) / 2
    let best = null; for (let m = low - Math.min(...all); m + Math.max(...all) <= high; m++) if (mod(m - scale[0] - turn, 12) === 0 && (best === null || Math.abs(m + mid) < Math.abs(best + mid))) best = m
    return best === null ? null : offs.map(o => o === null ? null : best + o)
  }
  riffNotes() { // the notes of the scale that this stretch's riff uses
    const scale = this.scale(), by = this.playing?.by ?? 0; return [...this.riffs[this.theme].steps, ...(this.playing?.alt?.steps ?? [])].filter(Boolean).flatMap(s => [scale[mod(s.deg, 7)], scale[mod(s.deg + by, 7)]])
  }
  nextTheme(x) { // another of the piece's riffs, unless this one has only just come
    const m = this.time / 60; if (m - this.themeAt < RULES.riff.on[0]) return
    this.theme = (this.theme + 1 + Math.floor(x * (this.riffs.length - 1))) % this.riffs.length; this.themeAt = m
  }
  planRiff() { // as each phrase begins: is the riff heard in it, who has it, and how is it played?
    const R = RULES.riff, f = this.rf, of = l => l[Math.floor(f() * l.length)], m = this.time / 60, S = this.riffSpell, was = this.playing
    if (m >= S.to) { S.on = !S.on; const [a, b] = S.on ? R.on : R.off; S.to = m + a + f() * (b - a)
      const x = this.rd(), y = this.rd(); if (S.on && this.riffs.length > 1 && x < R.another && !this.tapes.some(L => !L.things)) this.nextTheme(y) } // another of its riffs has its turn
    this.playing = null
    if (!S.on || this.quiet() > 0 || this.solo() || this.drumming() > 0 || this.floating() > R.floating) return
    const riff = this.riffs[this.theme], fresh = !was || was.riff !== riff // it is always heard plain first
    let way = fresh ? 'plain' : of(Object.keys(R.ways).flatMap(w => Array(Math.round(R.ways[w] * 5)).fill(w))); if (way === 'short' && this.time < R.spaceAfter) way = 'plain'; const by = way === 'up' ? of(R.ups) : 0
    const can = part => { const q = part === 'bass' ? this.deep() : this.reach(part); return this.pitches(riff, q.low, q.high, by) }
    let carrier = !fresh && was.left > 1 && (was.carrier === 'bass' || this.cast.includes(was.carrier)) && can(was.carrier) ? was.carrier : null, left = carrier ? was.left - 1 : of(R.keeps)
    if (!carrier) { // it passes to another instrument, or to the bass once the bass is playing
      const pool = [...this.cast.filter(n => n !== was?.carrier), ...(this.level.bass > 0.8 && was?.carrier !== 'bass' ? ['bass'] : [])].filter(can); if (!pool.length) return
      carrier = this.tick === 0 && pool.includes(this.opener) ? this.opener : of(pool.flatMap(n => Array(n === 'bass' ? Math.round(R.bass * 10) : 10).fill(n)))
    }
    let second = null; if (way === 'split') { const others = this.cast.filter(n => n !== carrier && can(n)); if (others.length) second = of(others); else way = 'plain' }
    const notes = { [carrier]: can(carrier) }; if (second) notes[second] = can(second)
    if (carrier === 'bass' && riff.steps.filter(Boolean).length > R.bassMost) notes.bass = notes.bass.map((x, i) => i % 2 ? null : x) // low notes close together turn to mud
    const keep = was?.riff === riff && this.lastAlt && this.rd() >= R.fresh, plain = fresh || way === 'short' || this.tapes.some(L => !L.things) || this.rd() >= R.vary // beside a loop of tape, which has the plain tune, it stays plain
    const alt = plain ? null : this.lastAlt = keep ? this.lastAlt : this.varied(riff), scale = this.scale(), altNotes = {}; if (fresh) this.lastAlt = null
    if (alt) for (const part in notes) { const home = this.pitches(riff, ...(q => [q.low, q.high])(part === 'bass' ? this.deep() : this.reach(part)), by)[0] - this.rise(riff.steps[0].deg + by, scale); altNotes[part] = alt.steps.map((s, i) => s && !(part === 'bass' && riff.steps.filter(Boolean).length > R.bassMost && i % 2) ? home + this.rise(s.deg + by, scale) : null) } // round the same home note as the plain tune
    this.playing = { riff, carrier, second, way, by, left, notes, alt, altNotes }
  }
  evolve(name) { // one note moves, now and then
    const p = this.parts[name], q = RULES.patterns[name], notes = p.steps.filter(Boolean), n = this.pick(notes)
    if (this.r() < 0.6) n.target = clamp(n.target + this.pick([-5, -3, 3, 5]), q.low, q.high); else n.rank = this.r()
    p.changeAt = p.count + this.int(3, 5)
  }
  kitLine() { // which of the kit's things is meant is a share (0 to 1), so the line still fits when the kit changes
    const K = RULES.kits, length = this.pick(K.lengths), two = [this.r(), this.r()]
    return spread(this.int(...K.hits), length, this.int(0, length - 1)).map(h => h ? { which: this.pick(two), loud: 0.6 + 0.4 * this.r() } : null)
  }
  newBeat() {
    const b = this.bar, odd = this.pick([7, 9, 11, 13].filter(n => n !== b))
    this.beat = { low: spread(this.pick([2, 3]), b), odd, oddHits: spread(this.int(3, 4), odd, this.int(0, 3)),
      oddKind: this.pick(['wood', 'log', 'tap', 'scrape', 'rub']), own: this.r(), kit: this.kitLine(), box: spread(this.int(2, 3), b, this.int(1, 3)), shake: this.pick([1, 2]),
      bass: spread(this.pick([3, 4, 5]), b), bassNote: Array.from({ length: b }, () => this.pick([0, 0, 0, 7, 12])) }
  }

  // ---- the floating weave: one quick line, its notes handed from instrument to instrument
  newWeave() {
    const F = RULES.floating, own = this.cast.filter(n => F.range[n] && n !== 'vibes'), names = own.length > 1 ? own : [...own, 'vibes'], length = this.pick(F.lengths); let last = null, at = 0.5
    return Array.from({ length }, (_, i) => {
      if (i > 0 && this.r() < F.rests + RULES.thin.weave * (1 - this.full)) return null
      last = this.pick(names.filter(n => n !== last || (names.length === 2 && this.r() < 0.3))); at = clamp(at + (this.r() - 0.5) * 0.7, 0, 1)
      return { part: last, at }
    })
  }
  newAccents() { // twos and threes in an uneven row, so the stress keeps moving and no beat settles
    const row = () => { const l = []; for (let k = this.int(5, 7); k > 0; k--) l.push(1, ...Array(this.r() < 0.55 ? 2 : 1).fill(0)); return l }
    this.accents = row(); this.knocks = row()
  }
  // ---- the waves: a calm and then a drive, over and over, no two quite alike
  get wave() { return this.waves[0] }
  addWaves() { // each is decided several waves before it is heard
    const W = RULES.waves, S = RULES.speed, slope = S.perMinute * 2 / Math.PI
    while (this.waves.length < W.ahead) {
      const last = this.waves.at(-1), kind = last?.kind !== 'floating' && (last?.run >= W.groundedRun || this.r() < W.floatAfter) ? 'floating' : 'grounded'
      const long = !last || last.shorts >= W.shortRun || this.r() < W.long, D = RULES[kind]
      const gap = this.within(long ? W.longMinutes : W.shortMinutes), full = this.within(D.fullMinutes), turn = this.within(long ? D.turnMinutes : D.quickTurnMinutes ?? D.turnMinutes)
      const from = last ? last.to + gap : this.within(W.opening), calm = last ? last.to + gap / 2 : -0.4, peak = from + turn + full / 2, top = S[kind]
      // slow: the speed at the calm before this drive, no slower than can be reached gently from the drive before and left gently for this one
      const slow = Math.min(long ? S.calm : S.eased, top * (1 + slope * (peak - calm)), last ? last.top * (1 + slope * (calm - last.peak)) : 1)
      this.waves.push({ kind, run: last?.kind === kind ? last.run + 1 : 1, long, shorts: long ? 0 : last.shorts + 1, gap, calm, from, peak, to: from + 2 * turn + full, full, turn, top, slow, low: W.low[long ? 0 : 1] })
    }
    this.book()
  }
  swing(low, top, lowNext) { // from the calm before this wave's drive, up to its peak, and down to the calm after: level at each
    const m = this.time / 60, w = this.wave, n = this.waves[1], [a, b, x] = m < w.peak ? [low, top, (m - w.calm) / (w.peak - w.calm)] : [top, lowNext, (m - w.peak) / (n.calm - w.peak)]
    return a + (b - a) * (0.5 - 0.5 * Math.cos(Math.PI * clamp(x, 0, 1)))
  }
  stretch(kind) { // 0 to 1: this kind of drive arriving, full, and falling away
    const w = this.wave; if (w.kind !== kind) return 0
    const x = clamp((w.full / 2 + w.turn - Math.abs(this.time / 60 - w.peak)) / w.turn, 0, 1); return x * x * (3 - 2 * x)
  }
  floating() { return this.stretch('floating') }
  grounded() { return this.bar === 16 ? this.stretch('grounded') : 0 }
  evenBars() { const m = this.time / 60; return this.waves.slice(0, 2).some(w => w.kind === 'grounded' && m > w.from - RULES.grounded.readyMinutes && m < w.to) }

  drumWithin(minutes) { const m = this.time / 60; return this.waves.slice(0, 2).some(w => w.kind === 'grounded' && m < w.to && m + minutes > w.from) } // is a steady drum playing, or due this soon?

  plan() { // decided as each calm is reached: this wave's drive, and what the calm after it holds
    const w = this.wave, next = this.waves[1], D = RULES.drums, Q = RULES.sparse, loose = w.kind === 'floating'
    const choose = (what, chance) => { const yes = this.skipped[what] || this.r() < chance; this.skipped[what] = !yes; return yes }
    if (this.coming.at !== null && w.calm >= this.coming.at) { this.changeCast(); this.coming = this.nextCast(); this.book() }
    this.drumPeak = w.calm > 0 && this.r() < (loose ? D.chanceFloating : D.chance) ? w.peak + D.after : null
    let sparse = null; this.sparses = this.sparses.filter(s => s.to > w.calm) // one may still be sounding as the next is decided
    this.solos = this.solos.filter(s => s.to > w.calm)
    if (next.long && choose('sparse', Q.chance)) { // only a long calm has room: a sparse passage, or a solo
      // if the cast changes in this calm, a soloist must be one who stays; which of them it is waits until the solo begins
      const O = RULES.solo, L = this.lastQuiet, allowed = this.cast.filter(n => O.carries.includes(n) && (this.coming.at !== next.calm || this.coming.cast.includes(n)))
      const solo = allowed.length > 0 && (L.run >= 2 ? !L.solo : this.f() < O.share); this.lastQuiet = { solo, run: L.solo === solo ? L.run + 1 : 1 }
      const long = Math.min(this.within(solo ? O.minutes : Q.minutes), next.gap - 0.1), from = w.to + 0.05 + this.r() * (next.gap - 0.1 - long)
      if (solo) this.solos.push(sparse = { from, to: from + long, two: this.f() < O.two, allowed, parts: null })
      else this.sparses.push(sparse = { from, to: from + long, worn: this.q() < RULES.imperfect.worn.sparse })
    }
    if (this.drumPeak !== null) this.drumLines = this.newDrumLines(loose)
    if (!loose) { // a steady-drum drive: its own backbeat and ticks, and whether its drum is held back and drops out
      const P = RULES.punch, D = RULES.drops, L = this.lastDrops, yes = L.run >= D.run ? !L.yes : this.r() < D.chance
      this.lastDrops = { yes, run: L.yes === yes ? L.run + 1 : 1 }; this.groove = { back: this.pick(P.backs), hat: this.pick(P.hats) }
      const of = l => l[Math.floor(this.v() * l.length)], snare = of(Object.keys(P.snares).filter(x => x !== this.lastSnare)), swap = this.v() < P.swap // never the same backbeat sound two drives running
      Object.assign(this.groove, { snare, second: swap ? of(Object.keys(P.snares).filter(x => x !== snare)) : null, tick: of(Object.keys(P.ticks)), swell: this.v() < P.swell }); this.lastSnare = this.groove.second ?? snare
      this.newLow()
      Object.assign(w, { drops: yes, slammed: false, gaps: 0, wait: 0 })
    }
  }
  // ---- drop-outs: the drum and bass gone for a moment, then back all at once
  thump(g) { // how far the steady drum itself has come: with the rest of the drive, or held back and then all at once
    const w = this.wave; if (!w.drops || g === 0) return g
    return !w.slammed ? 0 : this.time / 60 < w.peak ? Math.max(g, RULES.punch.full) : g
  }
  planGap() { // decided as a phrase begins: does it end in a gap?
    const D = RULES.drops, w = this.wave, g = this.grounded(); if (w.kind !== 'grounded' || !w.drops || this.bar !== 16) return null
    const due = !w.slammed ? this.stretch('grounded') >= D.arrive && this.time / 60 < w.peak : g === 1 && w.gaps < D.most && --w.wait <= 0
    if (!due) return null
    if (w.slammed) w.gaps++
    const steps = this.pick(D.steps.filter(n => n <= this.chordTicks - 16)), silent = steps <= 8 && this.r() < D.silent
    if (steps >= 8 && this.r() < D.roll) this.stutter = { part: 'perc', note: { hit: this.snare()[0] }, take: ++this.takes, ticks: 4, cuts: 2, rising: true }
    return { from: this.chordTicks - steps, steps, silent }
  }
  inGap() { return this.gap && this.chordTicks - this.chordLeft >= this.gap.from ? this.gap : null }
  drumming() { // 0 to 1
    if (this.drumPeak === null) return 0
    const D = RULES.drums, x = clamp((D.fullMinutes / 2 + D.turnMinutes - Math.abs(this.time / 60 - this.drumPeak)) / D.turnMinutes, 0, 1); return x * x * (3 - 2 * x)
  }
  newDrumLines(loose) { // three players, each going round a different length; loose ones never line up with a beat
    const K = RULES.drums.kinds, line = (kinds, length, hits, vel) => ({ vel, turn: 0, kinds, steps: spread(hits, length, this.int(0, length - 1)).map(h => h ? { kind: this.pick(kinds), loud: 0.7 + 0.3 * this.r() } : this.r() < 0.35 ? { kind: this.pick(kinds), loud: 0.28 } : null) })
    return [line(K.conga, loose ? this.pick([11, 13]) : 16, loose ? 5 : 6, 0.95), line(K.bongo, this.pick(loose ? [9, 14] : [12, 14]), 5, 0.75), line(K.slit, this.pick([10, 15, 18]), this.pick([4, 5]), 0.8)]
  }

  // ---- phrases: between the drives an instrument plays its pattern a round or two, rests, and plays again
  phrasing() { // 0 to 1: how much they rest; none once a drive has mostly arrived
    const P = RULES.phrases; return this.time < P.notBefore ? 0 : 1 - clamp(this.stretch(this.wave.kind) / P.until, 0, 1)
  }
  steps([a, b]) { return a + Math.floor(this.f() * (b - a + 1)) }
  turn(name) { // at the start of each round of its pattern: is this round played?
    const P = RULES.phrases, p = this.parts[name], h = p.ph ??= { play: true, left: this.steps(P.play) }, solo = this.solo()
    if (solo?.parts?.includes(name)) { // alone it never rests; a pair hand over to each other, the one leaving finishing its round
      if (solo.parts.length === 1) h.play = true
      else if (solo.holder === name) { h.play = true; h.left -= p.length; if (h.left <= 0) solo.pass = true }
      else if (h.play) h.play = false
      else if (solo.pass) { h.play = true; h.left = this.steps(RULES.solo.turns); solo.holder = name; solo.pass = false }
      if (h.play) this.unfold(name)
      return
    }
    const others = [...this.on].filter(n => n !== name), heard = others.some(n => this.parts[n].ph?.play !== false); h.left -= p.length
    if (!h.play) { if (h.left <= 0 || this.phrasing() === 0 || (others.length && !heard)) { h.play = true; h.left = this.steps(P.play) } return }
    if (h.left > 0) return
    if (this.f() >= this.phrasing()) return void (h.left = this.steps(P.play)) // no rest this time
    if (others.length && !heard) return void (h.left = p.length)             // never all resting: it plays on until another is back
    h.play = false; h.left = this.steps(P.rest)
    if (!others.length || this.f() < P.answer) this.answer(name)             // an instrument on its own is always answered
  }
  wake() { // after an instrument has come or gone: if all that are left are resting, one begins again
    const on = [...this.on]; if (on.length > 1 && on.every(n => this.parts[n].ph?.play === false)) { const h = this.parts[on[0]].ph; h.play = true; h.left = this.steps(RULES.phrases.play) }
  }
  answer(from) { // another instrument, one not playing just now, repeats the end of the phrase in its own range
    const P = RULES.phrases; if (this.quiet() > 0 || this.solo() || this.drumming() > 0) return
    const free = this.cast.filter(n => n !== from && !(this.on.has(n) && this.parts[n].ph?.play !== false)); if (!free.length) return
    const part = free[Math.floor(this.f() * free.length)], p = this.parts[from], tail = p.steps.map((s, i) => s && { s, i }).filter(Boolean).slice(-this.steps(P.tail)); if (!tail.length) return
    const q = this.reach(part), up = this.reach(from).up, mid = tail.reduce((t, n) => t + n.s.target + up, 0) / tail.length, shift = 12 * Math.round(((q.low + q.high) / 2 - mid) / 12), start = this.tick + this.steps(P.wait)
    tail.forEach((n, k) => { n.len = tail[k + 1] ? tail[k + 1].i - n.i : RULES.cast.heldNotes.most }); for (const n of tail) { const at = start + n.i - tail[0].i; if (!this.later.has(at)) this.later.set(at, []); this.later.get(at).push({ part, voice: this.voice[part], midi: n.s.target + up + shift, vel: n.s.loud * P.soft, level: 1, after: this.f() * 0.009, answer: 1, len: n.len, step: (n.i - tail[0].i) / p.length }) }
  }

  // ---- solos: in some long calms everything falls away but one instrument, or two
  solo() { const m = this.time / 60; return this.solos.find(s => m >= s.from && m <= s.to) }
  alone() { // 0 to 1: how far everything else has fallen away
    const s = this.solo(), m = this.time / 60; if (!s) return 0
    const x = clamp(Math.min(m - s.from, s.to - m) / RULES.solo.turnMinutes, 0, 1); return x * x * (3 - 2 * x)
  }
  beginSolo(s) { // those already playing come first, so the pattern heard alone is one already going round
    const mix = l => { l = [...l]; for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(this.f() * (i + 1)); [l[i], l[j]] = [l[j], l[i]] } return l }
    const ok = s.allowed.filter(n => this.cast.includes(n)); s.parts = [...mix(ok.filter(n => this.on.has(n))), ...mix(ok.filter(n => !this.on.has(n)))].slice(0, s.two ? 2 : 1)
    for (const n of s.parts) if (!this.on.has(n)) { this.parts[n] = this.newPattern(n); this.on.add(n) }
    if (this.echo && !s.parts.includes(this.echo.part)) this.echo.part = s.parts[0]
    s.holder = s.parts[0]; s.pass = false; this.parts[s.holder].ph = { play: true, left: this.steps(RULES.solo.turns) }
  }
  unfold(name) { // a note or two of the pattern moves each time round
    const p = this.parts[name], q = RULES.patterns[name], notes = p.steps.filter(Boolean), f = this.f
    for (let k = f() < RULES.solo.more ? 2 : 1; k > 0; k--) { const n = notes[Math.floor(f() * notes.length)]; n.target = clamp(n.target + [-5, -3, 3, 5][Math.floor(f() * 4)], q.low, q.high) }
  }

  // ---- sparse passages
  passage() { const m = this.time / 60; return this.sparses.find(s => m >= s.from && m <= s.to) } // the sparse passage we are in, if any
  quiet() { // 0 to 1: how far everything else has fallen away
    const s = this.passage(), m = this.time / 60; if (!s) return 0
    const x = clamp(Math.min(m - s.from, s.to - m) / RULES.sparse.turnMinutes, 0, 1); return x * x * (3 - 2 * x)
  }
  newPhrase(length) { // one small figure for the whole passage, coming back a little changed each time
    const Q = RULES.sparse, C = RULES.cast, note = () => ({ up: this.r(), gap: this.pick(Q.gaps), loud: 0.5 + 0.35 * this.r() }), put = (tick, o) => { if (!this.later.has(tick)) this.later.set(tick, []); this.later.get(tick).push({ level: 1, bare: true, step: tick % 32 / 32, ...o }) }
    const here = this.passage(); if (this.phraseOf !== here) { this.phrase = null; this.phraseOf = here } // each passage has a figure of its own
    const P = this.phrase ??= { notes: Array.from({ length: this.int(...Q.notes) }, note), next: 0 }
    if (this.tick < P.next) return
    let end = this.tick
    if (this.r() < Q.held) { // sometimes one long soft note in its place
      const part = this.breathing && this.r() < 0.5 ? 'breath' : 'bowed', q = this.reach(part), hold = 3 + 1.5 * this.r()
      put(end, { part, voice: this.voice[part], midi: this.int(q.low, q.high), vel: part === 'breath' ? 0.5 : 0.75, hold }); end += Math.round(hold / length)
    } else {
      if (this.r() < 0.6) P.notes[this.int(0, P.notes.length - 1)] = note()
      const ringing = this.cast.filter(n => C.ringing.includes(n)), lead = this.pick(this.r() < Q.ringing ? ringing : this.cast), shift = (this.r() - 0.5) * 0.4
      const say = (part, notes) => { const q = this.reach(part); for (const n of notes) { put(end, { part, voice: this.voice[part], midi: q.low + clamp(n.up + shift, 0, 1) * (q.high - q.low), vel: n.loud, len: 2 * n.gap }); end += n.gap } end -= notes.at(-1).gap }
      if (this.r() < Q.bass) put(end, { part: 'bass', midi: this.root(), vel: 0.6 })
      say(lead, P.notes.slice(0, this.int(Math.min(2, P.notes.length), P.notes.length)))
      if (this.r() < Q.answer) { end += this.int(6, 9); say(this.pick(this.cast.filter(n => n !== lead)), P.notes.slice(-2)) }
      else if (this.r() < Q.echo) { const last = this.later.get(end).at(-1), take = ++this.takes; last.take = take; for (let n = 1, v = last.vel * 0.6; n <= 4; n++, v *= 0.6) { end += 5; put(end, { ...last, vel: v, take, after: 0, bright: 0.21 + 0.79 * v, step: end % 32 / 32 }) } }
    }
    P.next = end + Math.round((Q.silence[0] + this.r() * (Q.silence[1] - Q.silence[0])) / length)
  }

  // ---- artificial touches
  chordNotes(low, high, n) { // n different chord notes, spread over the range
    const v = []; for (let i = 0; i < n; i++) { const m = this.nearest(low + (high - low) * (i + this.r()) / n, low, high); if (!v.includes(m)) v.push(m) } return v
  }
  chopped() { const C = this.chop, K = RULES.touches.chops, n = C && (C.part === 'bowed' ? K.stayHigh : K.stay); return C && (C.ran - 1) % (2 * n) < n ? C : null } // the chopped sound, unless it is having a rest
  planTouches(busy) { // decided once for each chord
    const T = RULES.touches, K = T.chops, C = this.chop; this.stutter = null
    if (this.time < T.notBefore || this.quiet() > 0 || this.solo()) return void (this.chop = null)
    if (C && --C.runs > 0 && C.voice === this.voice[C.part]) { C.ran++; if (C.part !== 'cello') C.midis = C.midis.map(m => this.nearest(m, C.low, C.high)); return } // the same again, like a loop; a change of instrument ends it
    if (C) this.chopRest = C.ran > 1 ? C.ran : 0 // after one that went on, as long again without
    this.chop = null
    const x = this.r(), chop = this.chopRest-- > 0 ? 0 : busy ? T.chopBusy : T.chop, stutter = busy ? T.stutterBusy : T.stutter
    if (x < chop) { // part of the phrase, sliced
      const part = this.pick(['cello', 'cello', 'bowed', this.cast.includes('piano') ? 'piano' : 'cello']), q = part === 'bowed' ? this.reach(part) : { low: 0, high: 127 }, low = Math.max(q.low, T.ranges[part][0]), high = Math.min(q.high, T.ranges[part][1])
      const one = this.r() < K.one, slice = this.pick(K.slice), way = this.pick(K.ways), apart = Math.ceil(slice); let gate, since = 99
      if (way === 'even') gate = spread(this.pick([5, 7, 9, 10, 11]), 16, this.int(0, 4))
      else if (way === 'uneven') { gate = []; for (let k = this.int(4, 6); k > 0; k--) gate.push(true, ...Array(this.r() < 0.5 ? 2 : 1).fill(false)) }
      else { gate = []; for (let k = this.int(1, 2); k > 0; k--) gate.push(...Array(this.int(3, 5)).fill(true), ...Array(this.int(3, 7)).fill(false)) }
      gate = gate.map((h, i) => { since++; if (!h || since < apart || i + apart > gate.length) return 0; since = 0; return i > 0 && this.r() < K.quiet ? K.soft : 1 }) // slices never overlap; some are quieter
      this.chop = { part, voice: this.voice[part], low, high, one, slice, gate, runs: this.pick(K.runs), ran: 1, from: this.pick(K.from), midis: part === 'cello' ? null : this.chordNotes(low, high, one ? 1 : part === 'piano' ? 3 : 2), takes: [] }
    } else if (x < chop + stutter) { // a burst that ends just as the next chord arrives
      const on = [...this.on], part = this.r() < 0.2 ? 'perc' : this.pick(on), q = part === 'perc' ? null : this.reach(part)
      this.stutter = { part, note: part === 'perc' ? { hit: this.pick(['wood', 'box', 'tap']) } : { voice: this.voice[part], midi: this.tuned(this.int(q.low, q.high), q.low, q.high) },
        take: ++this.takes, ticks: this.pick([3, 4, 6]), cuts: this.pick([2, 2, 3]), rising: this.r() < 0.4 }
    }
  }

  // ---- the later effects: they draw on dice of their own and are added last, so everything else stays as it was
  deal(weights, can = () => true) { const l = Object.keys(weights).filter(can).flatMap(k => Array(weights[k]).fill(k)); return l[Math.floor(this.fx() * l.length)] }
  planEffects(busy, d) { // as each phrase begins
    const B = RULES.bursts, K = RULES.cuts, x = this.fx, of = l => l[Math.floor(x() * l.length)]; this.burst = null
    if (this.time < B.notBefore || this.quiet() > 0 || this.solo() || this.drumming() > 0) return void (this.cutting = null)
    if (!this.stutter && x() < (busy ? B.busy : B.chance)) {
      const where = this.deal(B.where, k => k === 'riff' ? this.playing && this.playing.carrier !== 'bass' : k === 'back' ? d > 0.5 && this.bar === 16 : true), ticks = Math.min(of(B.ticks), this.chordTicks - 2)
      this.burst = { where, ticks, from: null }
      if (where === 'end' || where === 'middle') { const part = of([...this.on]), q = this.reach(part); this.aim(this.burst, where === 'end' ? this.chordTicks - ticks : Math.floor(x() * (this.chordTicks - ticks)), ticks, { part, voice: this.voice[part] }, this.tuned(q.low + Math.floor(x() * (q.high - q.low + 1)), q.low, q.high)) }
    }
    const C = this.cutting; if (C && --C.runs > 0 && C.voice === this.voice[C.part]) { C.midis = C.midis.map(m => this.nearest(m, C.low, C.high)); return }
    this.cutting = null
    if (!this.chop && x() < (busy ? K.busy : K.chance)) {
      const part = of(K.parts), q = this.reach(part), slice = of(K.slice), T = RULES.touches.ranges[part], low = Math.max(q.low, T[0]), high = Math.min(q.high, T[1]), a = this.nearest(low + Math.floor(x() * (high - low + 1)), low, high), b = this.nearest(a + (x() < 0.5 ? 5 : -5), low, high)
      const gate = []; while (gate.length < 16) gate.push(1, ...Array(slice > 1 || x() < 0.4 ? 1 + Math.floor(x() * 2) : 0).fill(0)) // slices one after another, with gaps here and there
      this.cutting = { part, voice: this.voice[part], low, high, slice, gate, runs: of(K.runs), from: of([0.25, 0.5, 0.5, 0.67]), midis: [...new Set([a, b])], takes: [], over: x() < 0.5, way: x() < 0.5 ? -1 : 1, n: 0 }
    }
  }
  aim(S, from, ticks, note, midi) { // works out every repeat of a stutter
    const B = RULES.bursts, x = this.fx, pace = this.deal(B.pace), times = []; let t = 0, gap = pace === 'even' ? (x() < 0.5 ? 0.5 : B.close) : B.apart
    while (t < ticks - 0.2) { times.push([t, gap]); t += gap; if (pace !== 'even') gap = Math.max(B.close, gap * 0.82) }
    if (pace === 'slower') { const end = times.at(-1)[0] + times.at(-1)[1]; times.forEach((a, i) => times[i] = [end - a[0] - a[1], a[1]]); times.reverse(); const over = Math.max(0, end - ticks); times.forEach(a => a[0] = Math.max(0, a[0] - over)) }
    const n = times.length, across = this.deal(B.across), way = x() < 0.5 ? -1 : 1, up = x() < 0.5 ? 1 : -1, rising = x() < 0.5, set = this.palette ?? this.chord; let steps = [midi]
    if (midi !== undefined && x() < B.climb) { const q = this.reach(note.part); for (let m = midi + up; Math.abs(m - midi) <= B.reach && m >= q.low && m <= q.high; m += up) if (set.includes(mod(m, 12))) steps.push(m) }
    Object.assign(S, { from, note, take: ++this.takes, across, pace, list: times.map(([t, gap], i) => { const z = n > 1 ? i / (n - 1) : 0
      return { t, gap, ...(midi !== undefined && { midi: steps[Math.min(steps.length - 1, Math.floor(z * steps.length))] }), vel: B.loud * (rising ? 0.45 + 0.55 * z : 1 - 0.55 * z), pan: B.far * (across === 'over' ? way * (2 * z - 1) : across === 'sides' ? (i % 2 ? way : -way) : 2 * x() - 1) } }) })
  }
  effects(length, place, put) { // the repeats and slices that fall within this small step
    const at = this.chordTicks - this.chordLeft, S = this.burst, C = this.cutting
    if (S?.from !== null && S) for (const o of S.list) if (Math.floor(S.from + o.t + 1e-9) === at) {
      const late = Math.max(0, S.from + o.t - at), cut = Math.min(o.gap * 0.85, 1 - late) * length; if (cut > 0.032) put(S.note.part, { ...S.note, ...(o.midi !== undefined && { midi: o.midi }), vel: o.vel, take: S.take, stutter: true, from: 0, cut, pan: o.pan, burst: S.where, step: place }, late * length)
    }
    if (C && !this.mute) { const i = at - Math.round(this.chordTicks * C.from), total = this.chordTicks - Math.round(this.chordTicks * C.from)
      if (i >= 0 && C.gate[i % C.gate.length]) { C.n++; C.midis.forEach((m, j) => put(C.part, { voice: C.voice, midi: m, vel: 0.62, take: C.takes[j] ??= ++this.takes, from: 0.8 + i * length, cut: length * Math.min(C.slice, this.chordLeft) * (C.slice < 1 ? 1 : 0.9), pan: RULES.bursts.far * C.way * (C.over ? 2 * i / Math.max(1, total - 1) - 1 : C.n % 2 ? 1 : -1), step: place }, 0)) } }
  }
  slide(notes, start) { // as a phrase begins: may one of its long notes slide? bend: [seconds from its beginning, half steps from its own pitch], the last place held
    const R = RULES.slides, x = this.fx, between = ([a, b]) => a + x() * (b - a), long = notes.filter(n => n.hold > 3 && n.midi !== undefined && !R.never.includes(n.voice ?? n.part)), chord = long.filter(n => n.part === 'cello'), before = this.heldNotes
    const all = notes.filter(n => n.hold && n.part === 'cello').map(n => n.midi); if (all.length) this.heldNotes = all
    if (start < this.slideAt || !long.length) return
    const fits = (n, set, [a, b]) => { const q = this.reach(n.part), l = []; for (let by = a; by <= b; by++) if (by && n.midi + by >= q.low && n.midi + by <= q.high && set.includes(mod(n.midi + by, 12))) l.push(by); return l }
    const from = chord.map(n => before.map(m => m - n.midi).filter(by => by && Math.abs(by) <= R.most).sort((a, b) => Math.abs(a) - Math.abs(b))[0] ?? 0), one = long[Math.floor(x() * long.length)], scale = this.scale()
    const to = fits(one, this.chord, [-R.most, R.most]).filter(by => Math.abs(by) > 1), under = fits(one, scale, [-4, -2]), kind = this.deal(R.kinds, k => k === 'glide' ? from.some(Boolean) : k === 'travel' ? to.length > 0 : under.length > 0)
    if (!kind) return
    const secs = Math.min(between(R.seconds), (kind === 'glide' ? chord[0] : one).hold * 0.5), by = l => l[Math.floor(x() * l.length)]
    if (kind === 'glide') chord.forEach((n, i) => { if (from[i]) n.bend = [[0, from[i]], [0.5, from[i]], [0.5 + secs, 0]] })
    else if (kind === 'travel') { const at = (one.hold - secs) * 0.5; one.bend = [[0, 0], [at, 0], [at + secs, by(to)]] }
    else if (kind === 'scoop') { const b = by(under); one.bend = [[0, b], [0.45, b], [0.45 + between(R.scoop), 0]] }
    else one.bend = [[0, 0], [one.hold - R.droop * 0.6, 0], [one.hold + R.droop * 0.4, by(under)]]
    ;(kind === 'glide' ? chord.find(n => n.bend) : one).slid = kind; this.slideAt = start + between(R.every)
  }

  // ---- loops of tape
  loops() { return this.tapes.map(L => L.spec) } // those going round now, for whoever makes the sound
  newTape(length, until) { // what is recorded: the piece's riff on one of the cast, or a rhythm of knocks; heard from the next phrase on
    const T = RULES.tape, t = this.tp, of = l => l[Math.floor(t() * l.length)], between = ([a, b]) => a + t() * (b - a)
    const things = t() < T.things, beat = things || this.tapes.some(L => !L.beat), part = things ? null : of(this.cast), calm = T.steady.includes(part)
    const rate = of(T.speeds.filter(([x]) => (!(beat || this.evenBars()) || T.locked.includes(x)) && !(calm && x > 1)).flatMap(([x, n]) => Array(n).fill(x))), shift = Math.round(12 * Math.log2(rate)); let once, other
    if (things) {
      const steps = of(T.lengths), hits = spread(Math.min(steps - 2, T.notes[0] + Math.floor(t() * (T.notes[1] - T.notes[0] + 1))), steps, Math.floor(t() * steps)); while (!hits[0]) hits.push(hits.shift())
      const kit = this.kit ? RULES.kits.kinds[this.kit] : [], pool = [...T.knocks, ...kit, ...kit], kinds = [of(pool), of(pool), of(pool)]
      once = hits.map((h, j) => { if (!h) return null; const hit = of(kinds); return { note: { part: 'perc', ...(kit.includes(hit) && { voice: this.kit }), hit }, vel: j ? 0.55 + 0.45 * t() : 1, high: 0.2 + 0.6 * kinds.indexOf(hit) / 2 } })
    } else {
      const voice = this.voice[part] ?? part, q = this.reach(part), all = this.pitches(this.riffs[this.theme], q.low, q.high, 0, this.scale(this.tonic), -shift) // this stretch's riff, recorded higher or lower so that it sounds in key once the tape runs at its own speed
      const bar = l => l.map((m, j) => m === null ? null : { note: { part, voice, midi: m, ring: T.ring }, vel: j ? 0.6 + 0.4 * t() : 1, high: clamp((m + shift - 36) / 60, 0, 1) })
      once = all && bar(all.slice(0, 16)); if (all?.length === 32 && all[16] !== null) other = bar(all.slice(16)) // a long riff's second bar is the difference
      if (!once || once.filter(Boolean).length < 2) return null
    }
    const times = Math.max(1, Math.ceil(T.round * rate / (once.length * length) - 1e-9)), row = []
    for (let n = 0; n < times; n++) row.push(...(n && (n % 2 || n === times - 1) ? other ?? this.unlike(once) : once))
    const notes = [], highs = {}, steps = row.length; row.forEach((x, j) => { if (!x) return; notes.push({ ...x.note, vel: x.vel, at: j * length }); highs[j] = x.high })
    const id = ++this.tapeId, spec = { id, secs: steps * length, notes, sway: of(T.wobble) && { cents: of(T.wobble.filter(Boolean)), hz: between(T.sway) } }
    const L = { id, spec, beat, steps, step: length, secs: steps * length, rate, things, calm, highs, back: of(T.back), worn: t() < T.worn ? 0.5 + 0.5 * t() : 0, crunch: t() < T.crunch && rate <= 1,
      pan: (t() < 0.5 ? -1 : 1) * between(T.far), up: t() < T.startUp, slow: t() < T.slowDown, to: until, mode: null, next: 0, pos: 0, lift: 0, begun: false, out: [], last: null, looks: 0, heardTo: 0, awayTo: 0 }
    this.lasts(L); return L
  }
  unlike(once) { // the same bar with one thing changed: a note left out, swapped for another of its own, or moved to an empty step beside it; the first note stays
    const t = this.tp, of = l => l[Math.floor(t() * l.length)], row = [...once], at = once.map((x, i) => x && i ? i : -1).filter(i => i > 0), i = of(at), same = (a, b) => a.note.midi === b.note.midi && a.note.hit === b.note.hit
    const ways = [], others = once.filter(x => x && !same(x, once[i])), free = [i - 1, i + 1].filter(j => j > 0 && j < once.length && !once[j])
    if (at.length > 1) ways.push('drop'); if (others.length) ways.push('swap', 'swap'); if (free.length) ways.push('move')
    const way = of(ways); if (way === 'drop' || !way) row[i] = null; else if (way === 'swap') row[i] = { ...of(others), vel: once[i].vel }; else { row[of(free)] = once[i]; row[i] = null }
    return row
  }
  lasts(L) { // how many times round from here before something about it must change
    const S = RULES.tape.same, [a, b] = S.rounds, tuned = L.spec.notes.filter(n => n.midi !== undefined), high = tuned.length && tuned.reduce((t, n) => t + n.midi, 0) / tuned.length + 12 * Math.log2(L.rate) >= S.high
    L.left = Math.max(3, Math.min(a + Math.floor(this.tp() * (b - a + 1)), Math.floor((high ? S.highSeconds : S.seconds) * L.rate / L.secs))); L.looks++
  }
  change(L, start) { // it has gone round unchanged for long enough
    const T = RULES.tape, t = this.tp, of = l => l[Math.floor(t() * l.length)], heard = L.spec.notes.filter(n => n.midi !== undefined).map(n => n.midi + 12 * Math.log2(L.rate))
    const speeds = [L.rate / 2, L.rate * 2].filter(x => T.speeds.some(([y]) => Math.abs(y - x) < 1e-9) && !(x > 1 && (L.calm || L.crunch)) && L.secs / x >= T.round * 0.99 && heard.every(m => m + 12 * Math.log2(x / L.rate) >= 45 && m + 12 * Math.log2(x / L.rate) <= 90))
    const can = { rest: true, back: true, thin: L.mode === 'locked' && Object.keys(L.highs).length > 3, speed: speeds.length > 0 }, kind = of(Object.keys(T.changes).filter(k => can[k] && k !== L.last).flatMap(k => Array(T.changes[k]).fill(k)))
    L.out = []; L.last = kind
    if (kind === 'rest') L.awayTo = start + T.away[0] + t() * (T.away[1] - T.away[0])
    else if (kind === 'back') L.back = (L.mode === 'free' ? L.wasBack : L.back > 0.5) ? 0 : 1 // (a free loop turns from the way it was last heard going)
    else if (kind === 'thin') { const at = Object.keys(L.highs).map(Number).filter(Boolean); for (let n = at.length > 4 ? 2 : 1; n > 0; n--) L.out.push(...at.splice(Math.floor(t() * at.length), 1)) }
    else { const x = of(speeds), by = Math.log2(x / L.rate) / 5; for (const j in L.highs) if (!L.things) L.highs[j] = clamp(L.highs[j] + by, 0, 1); L.rate = x }
    this.lasts(L); return kind
  }
  spin(start, length, newChord, g, drums, add, tapes, ends) { // every small step: the loops begin, go round, change how they are played, and end
    const T = RULES.tape, t = this.tp, m = start / 60, between = ([a, b]) => a + t() * (b - a), of = l => l[Math.floor(t() * l.length)]
    const stop = (L, slow) => { if (L.mode === 'free' && L.heardTo > start) ends.push({ loop: L.id, at: start, secs: slow ? T.stopSeconds : 0.04, slow }); L.done = true }
    if (newChord) {
      const away = this.quiet() > 0 || !!this.solo() || !this.staying || drums > 0 // a loop is in one key: it stops when the key moves on, and when everything falls away
      const drum = this.drumWithin(this.chordTicks * length * 1.02 / 60) // loops change over only as a phrase begins, so look ahead to its end
      for (const L of this.tapes) {
        if (away || (drum && !T.locked.includes(L.rate))) { stop(L, L.slow && !!L.mode); continue }
        if (m >= L.to && L.mode !== 'free') { L.done = true; continue } // (a free loop ends at the end of a round, below)
        const mode = drum || L.beat ? 'locked' : 'free'
        if (L.mode !== mode || (mode === 'free' && L.lift !== this.lift)) { // on to the beat, or off it; or the whole music has moved, and the tape changes speed with it
          if (L.mode === 'free' && L.heardTo > start) ends.push({ loop: L.id, at: start, secs: 0.04, slow: false })
          L.mode = mode; L.pos = 0; L.next = Math.max(start, L.awayTo); L.heardTo = Math.min(L.heardTo, start); L.lift = this.lift
        }
      }
      this.tapes = this.tapes.filter(L => !L.done)
      const S = this.tapeSpell
      if (S && !this.tapes.length && (S.made || away)) { this.tapeSpell = null; this.tapeAt = m + between(T.rest) } // then some time with none
      if (!away && !this.tapeSpell && m >= this.tapeAt) this.tapeSpell = { until: m + between(T.minutes), want: t() < T.two ? 2 : 1, made: 0, wait: 0 }
      const N = this.tapeSpell
      if (N && !away && N.made < N.want && --N.wait < 0 && m < N.until - 0.5) { const L = this.newTape(length, N.until); N.made++; N.wait = T.twoAfter; if (L) { this.tapes.push(L); tapes.push(L.spec) } }
    }
    const lift = 2 ** (this.lift / 12), step = this.barStep / this.bar
    for (const L of this.tapes) {
      const say = o => { if (add('tape', { loop: L.id, vel: T.loud, level: 1, pan: L.pan, step, ...(L.worn && { worn: L.worn }), ...(L.crunch && { crunch: true }), ...o }) > 0) L.begun = true }
      if (L.mode === 'free') while (!L.done && L.next < start + length) { // going round freely, a few rounds at a time, forwards or backwards
        if (m >= L.to) { if (L.slow && L.begun) say({ run: T.stopSeconds, rate: L.rate * lift, slow: true, high: 0.5, after: L.next - start }); L.done = true; break }
        if (L.left < 1 && this.change(L, L.next) === 'rest') { say({ run: T.stopSeconds, rate: L.rate * lift, slow: true, high: 0.5, after: L.next - start }); L.next = Math.max(L.awayTo, L.next + T.stopSeconds); L.again = true; continue } // it slows to a stop, and later gets up to speed again
        const rate = L.rate * lift, rounds = Math.min(L.left, of(T.rounds)), run = rounds * L.secs / rate, up = L.again || (!L.begun && L.up)
        L.wasBack = t() < L.back; say({ run, rate, ...(L.wasBack && { back: true }), ...(up && { up: T.upSeconds }), high: 0.5, after: L.next - start }); L.next += run; L.left -= rounds; L.heardTo = L.next; L.again = false
      }
      if (L.mode === 'locked') { // cut up at each of its notes, and each piece set on the beat
        if (start < L.awayTo) continue
        if (L.pos && Math.floor(L.pos * L.rate / L.steps + 1e-9) > Math.floor((L.pos - 1) * L.rate / L.steps + 1e-9) && --L.left < 1) { L.pos = 0; if (this.change(L, start) === 'rest') continue } // once more round
        const onsets = Object.keys(L.highs).map(Number), a = L.pos * L.rate, z = a + L.rate, left = this.gap?.silent ? Math.max(0, this.gap.from - (this.chordTicks - this.chordLeft)) : Infinity
        for (let x = Math.ceil(a - 1e-9); x < z - 1e-9; x++) {
          const j = mod(x, L.steps), i = onsets.indexOf(j); if (i < 0 || L.out.includes(j)) continue
          const far = mod(onsets[(i + 1) % onsets.length] - j - 1, L.steps) + 1, rate = L.rate * lift, wait = (x - a) / L.rate
          const cut = Math.min(far * L.step / rate, far / L.rate * length, 12 * length, (left - wait) * length), back = L.back > 0 && j + far <= L.steps && t() < L.back; if (cut < 0.03) continue
          say({ rate, ...(back && { back: true }), from: back ? L.secs - (j + far) * L.step : j * L.step, cut, high: L.highs[j], after: wait * length })
        }
        L.pos++
      }
    }
    if (this.tapes.some(L => L.done)) this.tapes = this.tapes.filter(L => !L.done)
  }

  // ---- the slow shape
  energy() { // a quiet start, then wave after wave
    return this.swing(this.wave.low, 1, this.waves[1].low) * clamp(0.35 + this.time / 60, 0, 1)
  }
  newScene() { // one instrument comes in, leaves, or swaps
    this.scene++
    if (this.scene % 3 === 1 || (this.echo && !this.on.has(this.echo.part))) { const T = RULES.touches; this.echo = this.r() < T.echoScenes ? { part: this.pick([...this.on]), gap: this.pick(T.echoGaps), times: this.int(...T.echoTimes) } : null } // one instrument echoes for a while
    const names = this.cast, want = 1 + Math.round(this.energy() * (RULES.thin.crowd[0] + this.full * (RULES.thin.crowd[1] - RULES.thin.crowd[0]))), out = names.filter(n => !this.on.has(n)), on = [...this.on]
    const enter = () => { const n = this.scene <= 3 ? this.order.find(x => !this.on.has(x)) : this.pick(out); this.parts[n] = this.newPattern(n); this.on.add(n) }
    if (on.length < want) enter()
    else if (on.length > want) this.on.delete(this.pick(on))
    else if (this.scene > 3 && this.r() < 0.6) { if (on.length > 1) this.on.delete(this.pick(on)); if (out.length) enter() }
    this.wake()
  }

  stepLength() { // slowest in the calm, quickest at the peak, and level at both
    const S = RULES.speed
    return this.pace * this.swing(this.wave.slow, this.wave.top, this.waves[1].slow) * (1 + S.wander * Math.sin(2 * Math.PI * (this.time / 60 / S.wanderMinutes + this.tempoPhase)))
  }

  snare() { const G = this.groove, P = RULES.punch; return P.snares[G.second && this.time / 60 >= this.wave.peak ? G.second : G.snare] } // this drive's backbeat sounds, now
  newLow() { // the kind of beat for this drive's low drum, and perhaps another from its peak on
    const B = RULES.beats, G = this.groove, of = l => l[Math.floor(this.bt() * l.length)], others = Object.keys(B.kinds).filter(k => k !== 'plain')
    const make = not => { const plain = this.bt() < B.plain, kind = plain && not !== 'plain' ? 'plain' : of(others.filter(k => k !== not)), K = B.kinds[kind]; return { kind, row: of(K.rows), turn: of(K.turns ?? K.rows), bass: K.bass && of(K.bass), ticks: K.ticks ? of(K.ticks) : [] } }
    G.low = make(this.lastBeat); const swap = this.bt() < B.swap, next = make(G.low.kind); G.nextLow = swap ? next : null; this.lastBeat = (G.nextLow ?? G.low).kind
  }
  lowDrum(k, d, gap, bassFree, length, put) { // the low drum and bass of a drive whose beat is not the plain four, in place of the usual ones
    const P = RULES.punch, B = RULES.beats, G = this.groove, L = G.low, last = this.chordTicks >= 32 && this.chordLeft <= 16 && this.turns % B.turn === 0
    const row = last ? L.turn : L.row, c = row[k]; if (gap || d <= 0) return
    if (c !== '.') {
      let since = 1; while (row[mod(k - since, 16)] === '.') since++
      const hard = c === 'X' ? (k === 0 ? 1 : 0.9) : B.light, small = c === 'x' || since <= B.close
      put('perc', { hit: 'kick', vel: hard * d, punch: P.kick, duck: P.dip * d * (small && k !== 0 ? B.dip : 1) }); put('perc', { hit: 'rim', vel: 0.45 * hard * d, punch: P.back, mid: true })
    }
    if (L.ticks.includes(k) && !G.hat.includes(k)) for (const [x, v] of P.ticks[G.tick].slice(0, 2).map((x, i) => [x, i ? 0.35 : 0.45])) put('perc', { hit: Array.isArray(x) ? x[0] : x, ...(Array.isArray(x) && { gain: x[1] }), vel: v * d, after: this.bt() * 0.009 })
    if (bassFree && d > 0.35 && L.bass.includes(k)) {
      const next = L.bass[(L.bass.indexOf(k) + 1) % L.bass.length], fifth = k > 8 && this.chord.includes(mod(this.chord[0] + 7, 12)) && this.bt() < 0.25 ? 7 : 0
      put('bass', { midi: this.root() + fifth, vel: k === 0 ? 0.95 : 0.75, damp: Math.min(P.bass, mod(next - k, 16) * length * 0.95) })
    }
  }
  drive(k, g, d, slam, add, place, length) { // four even beats to the bar; g is how far the drive has come, d how far its drum has
    const P = RULES.punch, G = this.groove, things = this.kit && P.things[this.kit], beat = k % 4, S = this.snare(), T = P.ticks[G.tick]
    const full = Math.max(clamp((g - 0.45) / 0.55, 0, 1), d > g ? 1 : 0) // the backbeat joins late in a build-up, or all at once after a slam
    const hit = (kind, vel, level, punch) => add('perc', { hit: kind, vel, level, step: place, ...(punch && { punch, after: 0 }) })
    const thing = (kind, vel, level, punch) => add('perc', { voice: this.kit, hit: kind, vel, level, step: place, ...(punch && { punch, after: 0 }) })
    if (beat === 0 && d > 0) { add('perc', { usual: true, hit: 'kick', vel: k === 0 ? 1 : 0.9, level: d, after: 0, punch: P.kick, duck: P.dip * d, step: place }); add('perc', { usual: true, hit: 'rim', vel: 0.45, level: d, after: 0, punch: P.back, mid: true, step: place }) } // a hard knock on top, for small speakers
    if (slam) { hit('low', 1, 1, P.back); hit(S[0], 1, 1, P.back) } // back all at once
    if (d > 0 && G.back.includes(k)) { // the backbeat: this drive's own sounds, and one of the piece's everyday things with them
      const v = k % 8 === 4 ? 1 : 0.55; hit(S[0], v, d * full, P.back); hit(S[1], v, d * full); if (things) thing(things.back, 0.8 * v, d * full, P.back)
      for (const [kind, loud, late] of S.slice(2)) add('perc', { hit: kind, vel: v * loud, level: d * full, after: late, flam: true, step: place })
    }
    if (G.swell && k === 10 && d > 0) add('perc', { hit: 'snare', back: true, cut: 2 * length, vel: 0.8, gain: 1.6, level: d * full, after: 0, step: place }) // a drum backwards, ending on beat four
    const tick = (x, vel) => Array.isArray(x) ? add('perc', { hit: x[0], gain: x[1], vel, level: g, step: place }) : hit(x, vel, g)
    if (G.hat.includes(k)) { const v = beat === 2 ? 1 : 0.55; tick(T[0], 0.9 * v); tick(T[1], 0.7 * v); if (things) thing(things.hat, 0.8 * v, g); else tick(T[2], 0.6 * v) } // bright ticks between the beats
    else hit('shakeUp', beat === 0 ? 0.35 : 0.6, g)
    if (k === 7 || (k === 14 && this.r() < 0.5)) hit('box', 0.8, g * full)
  }

  // One small step of music: { time, length, notes: [{ part, midi or hit, vel, at, hold, step }] }
  // Also: take (same number = the very same recording), from and cut (play only that slice), ring (die away sooner)
  // A note of the part 'tape' plays a recorded loop: run (seconds, going round) or from and cut (one piece of it), at this rate, perhaps back(wards)
  next() {
    const start = this.time, notes = [], tapes = [], ends = []; while (start / 60 >= this.waves[1].calm) { this.waves.shift(); this.addWaves(); this.plan() } // the next wave begins at the calmest point
    const e = this.energy(), f = this.floating(), g = this.grounded()
    const lone = this.solo(); if (lone && !lone.parts) this.beginSolo(lone)
    const alone = this.alone(), quiet = this.quiet(), drums = this.drumming(), hush = part => (1 - quiet) * (lone?.parts.includes(part) ? 1 : 1 - alone) * (part === 'perc' ? 1 : part === 'bass' ? 1 - 0.4 * drums : part === 'cello' ? 1 - 0.8 * drums : 1 - drums)
    const length = this.stepLength(), loose = this.loose(); if (start / 60 >= this.spell.to) this.newSpell()
    const N = RULES.cast.heldNotes, stops = (part, o) => RULES.cast.held.includes(part) && !o.ring && !o.cut && !o.hold && !o.damp // an organ or harmonica note sounds until it is stopped: here, just before the instrument's next note
    const until = (steps, j) => { let n = 1; while (n < N.most && !steps[(j + n) % steps.length]) n++; return n } // small steps from this note to the next in a row of them
    const add = (part, o) => { if (this.mute && !o.stutter) return 0; const vel = o.vel * (o.level ?? this.level[part]) * (o.bare ? 1 : hush(part)); const { level, after, bare, len, ...rest } = o; const { late, ...worse } = this.imperfect(part, o, loose, g); if (vel > 0.03) notes.push({ part, ...(this.voice[part] && { voice: this.voice[part] }), step: 0, ...rest, ...(stops(part, o) && { damp: Math.min(len ?? N.plain, N.most) * length * N.share }), ...worse, vel, at: start + (after ?? this.r() * 0.009) + late }); return vel }
    const newChord = this.chordLeft <= 0
    if (newChord) {
      this.nextChord(); this.barStep = 0; this.newAccents(); this.planTouches(f > 0.3 || g > 0.3); this.planEffects(f > 0.3 || g > 0.3, this.thump(g))
      if (this.tick > 0 && !lone && --this.sceneIn <= 0) { this.newScene(); this.sceneIn = this.pick(RULES.scenes) } // on a clock of its own; nobody comes or goes during a solo
      this.turns++; if (this.groove?.nextLow && start / 60 >= this.wave.peak) { this.groove.low = this.groove.nextLow; this.groove.nextLow = null }
      const w = this.wave; this.slam = !!this.gap; if (this.slam && !w.slammed) { w.slammed = true; w.wait = this.int(...RULES.drops.apart) } // a phrase that follows a gap begins with a slam
      this.gap = this.planGap(); if (this.gap && w.slammed) w.wait = this.int(...RULES.drops.apart)
    }
    const gap = this.inGap(), d = gap ? 0 : this.thump(this.grounded()); this.mute = !!gap?.silent // in a gap the drums and bass are gone; in a silent one, everything new
    // each part fades in or out over several seconds
    const aim = { bass: e > 0.28 ? 1 : 0, cello: start > 12 ? 0.7 + 0.3 * e : 0, bowed: start > 20 ? 1 : 0, perc: this.percRest > 0 ? 0 : clamp((e - 0.38) * 2.6, 0, 1) }
    for (const n of this.names) aim[n] = this.on.has(n) ? 1 : 0
    for (const n in aim) this.level[n] += (aim[n] - this.level[n]) * (this.tick === 0 && n === this.opener ? 0.5 : 0.035)
    if (this.percRest > 0) this.percRest--

    const T = RULES.touches
    if (quiet > 0.7) this.newPhrase(length)
    for (const o of this.later.get(this.tick) ?? []) { const q = o.part === 'bass' ? this.deep() : this.reach(o.part, o.voice); add(o.part, { ...o, midi: this.tuned(o.midi, q.low, q.high) }) } // an echo bends to the chord it lands in
    this.later.delete(this.tick)
    const tune = this.playing; this.riffLevel += ((tune ? 1 : 0) - this.riffLevel) * 0.12 // the other patterns step back within a second or so, and come back as gently
    if (tune) { // the riff: it begins again with every phrase
      const R = RULES.riff, at = this.chordTicks - this.chordLeft, L = tune.riff.L, j = at % L, alt = !!tune.alt && (this.chordTicks < 1.5 * L || Math.floor(at / L) % 2 === 1), steps = (alt ? tune.alt : tune.riff).steps, s = steps[j], who = tune.second && j >= L / 2 ? tune.second : tune.carrier, midi = s ? (alt ? tune.altNotes : tune.notes)[who][j] : null
      if (midi !== null && !(tune.way === 'short' && at >= L) && !(who === 'bass' && gap)) add(who, { midi, vel: s.loud * (who === 'bass' ? R.bassLoud : R.loud), level: 1, after: who === 'bass' ? 0 : 0.003, riff: { id: tune.riff.id, i: j, by: tune.by, ...(alt && { alt }) }, len: until(steps, j), ...(who === 'bass' && d > 0.35 && { damp: RULES.punch.bass }), step: j / L })
    }
    for (const name of this.names) {
      const p = this.parts[name], q = this.reach(name), i = this.tick % p.length, s = p.steps[i]
      if (i === 0) { p.count++; if (p.count >= p.changeAt) this.evolve(name); if (this.on.has(name)) this.turn(name) }
      const resting = (p.ph?.play === false && this.on.has(name)) || tune?.carrier === name || tune?.second === name // whoever has the riff plays nothing else
      if (s && s.rank < Math.max((0.65 + 0.35 * e) * (1 - 0.4 * f) * this.fullness() * (1 - (1 - RULES.riff.others) * this.riffLevel), lone?.parts.includes(name) ? alone : 0)) { // alone, it plays its whole pattern
        const midi = this.tuned(s.target + q.up + this.lift, q.low, q.high), loud = s.loud * (0.9 + 0.1 * this.r()) * (1 - (1 - RULES.floating.others) * f) * (1 - (1 - RULES.riff.soft) * this.riffLevel)
        if (resting && loud * this.level[name] * hush(name) > 0.03) this.r() // a rested note still takes its turn at the dice, so resting changes nothing else in the piece
        const vel = resting ? 0 : add(name, { midi, vel: loud, len: until(p.steps, i), step: i / p.length })
        if (this.echo?.part === name && this.r() < T.echoNotes * (1 - 0.8 * f)) {
          const take = ++this.takes
          if (!resting) for (let n = 1, v = vel * T.echoFade; n <= this.echo.times; n++, v *= T.echoFade) {
            const at = this.tick + n * this.echo.gap; if (!this.later.has(at)) this.later.set(at, [])
            this.later.get(at).push({ part: name, voice: this.voice[name], midi, vel: v, level: 1, take, after: 0, ring: 1.6, bright: 0.21 + 0.79 * v, step: (i + n * this.echo.gap) % p.length / p.length })
          }
        }
      }
    }
    if (f > 0) {
      const F = RULES.floating, i = this.tick % this.weave.length, w = this.weave[i]
      if (i === 0 && this.r() < 0.5) { const n = this.pick(this.weave.filter(Boolean)); n.at = clamp(n.at + (this.r() - 0.5) * 0.6, 0, 1) } // a note moves
      if (w) {
        const swell = 0.5 - 0.5 * Math.cos(2 * Math.PI * start / F.swellSeconds), strong = this.accents[this.tick % this.accents.length], q = this.reach(w.part), low = Math.max(q.low, F.range[w.part][0] + q.up), high = Math.min(q.high, F.range[w.part][1] + q.up)
        add(w.part, { midi: this.tuned(low + w.at * (high - low), low, high), vel: (strong ? F.accent : F.soft) * (0.65 + 0.35 * swell) * (0.85 + 0.15 * this.r()),
          level: f, bright: 0.25 + 0.6 * swell + (strong ? 0.15 : 0), ring: strong ? 2 : 1.1, step: i / this.weave.length })
      }
    }
    const chordSecs = this.chordTicks * length, place = this.barStep / this.bar
    if (newChord) {
      const v = []
      if (this.staying) for (const t of [38, 45, 52]) { const m = this.nearest(t, 36, 60, [this.chord[0], mod(this.chord[0] + 7, 12)]); if (!v.includes(m)) v.push(m) } // a drone: home note and fifth
      else for (const t of this.lastCello.length ? this.lastCello : [45, 52, 60]) { const m = this.nearest(t, 41, 67); if (!v.includes(m)) v.push(m) }
      while (v.length < 3 && !this.staying) { const m = this.nearest(this.int(43, 66), 41, 67); if (!v.includes(m)) v.push(m) }
      this.lastCello = v.map(m => m + (this.r() < 0.2 ? this.pick([-3, 3]) : 0))
      const into = (m, q) => { while (m < q.low) m += 12; while (m > q.high) m -= 12; return m }, held = this.reach('cello'), usual = this.reach('cello', this.usual.cello) // moved by octaves into what this instrument can play
      const w = []; for (const m of new Set(v.map(m => into(m, usual)))) { const x = into(m, held); w.push([x, x + 12, x - 12].find(y => y >= held.low && y <= held.high && !w.includes(y)) ?? x) } // an extra instrument plays as many notes as the usual one would, each in an octave of its own where it has one
      const C = this.chop?.part === 'cello' ? this.chop : null, now = C && this.chopped(); if (C) C.midis = C.one ? w.slice(0, 1) : w
      if (!now || C.from > 0) for (const m of w) add('cello', { midi: m, vel: this.staying ? 1 : 0.8, hold: now ? chordSecs * C.from : chordSecs, ...(C && !now && !C.from && { after: 0.004 }), step: place }) // held until the slicing begins
      const q = this.reach('bowed')
      if (this.r() < 0.4) add('bowed', { midi: this.nearest(this.int(70, 86), q.low, q.high), vel: 0.8, hold: chordSecs + 2, step: place })
    }
    if (newChord) {
      const A = RULES.breath
      if (this.breath > 0) this.breath--; else if (this.breathing && start > A.notBefore && this.r() < (this.staying ? A.chanceHome : A.chance)) this.breath = this.int(...A.chords)
      if (this.breath > 0 && this.breathing && f < 0.5 && g < 0.5) { // one long note, or two in turn
        const B = this.reach('breath'), U = this.reach('breath', this.usual.breath), x = this.r(), by = this.pick([-5, -3, 3, 5]), of = q => { const a = this.nearest(q.low + Math.floor(x * (q.high - q.low + 1)), q.low, q.high); return [a, this.nearest(a + by, q.low, q.high)] }
        const [first, near] = of(B), [a, b] = of(U), two = chordSecs > 5 && a !== b && this.r() < 0.5, second = near !== first ? near : [-by, 2 * by, -2 * by].map(d => this.nearest(first + d, B.low, B.high)).find(m => m !== first), hold = Math.min(5, two ? chordSecs / 2 : chordSecs * 0.8) // the dice fall as they would for the usual instrument
        add('breath', { midi: first, vel: A.vel, level: 1, hold, step: place }); if (two && second === undefined) this.imperfect('breath', {}, loose, g); else if (two) add('breath', { midi: second, vel: A.vel * 0.85, level: 1, hold, after: chordSecs / 2, step: (place + this.chordTicks / 2 / this.bar) % 1 })
      }
    }
    if (this.chopped() && this.chordTicks - this.chordLeft >= Math.round(this.chordTicks * this.chop.from)) { // each slice carries on where the recording would have got to
      const C = this.chop, i = this.chordTicks - this.chordLeft - Math.round(this.chordTicks * C.from), loud = C.gate[i % C.gate.length]
      if (loud) C.midis.forEach((m, j) => add(C.part, { voice: C.voice, midi: m, vel: (C.part === 'piano' ? 0.7 : 0.9) * loud, level: C.part === 'cello' ? 0.9 : 0.8, take: C.takes[j] ??= ++this.takes, from: (C.part === 'piano' ? 0 : 0.8) + i * length, cut: length * Math.min(C.slice, this.chordLeft) * (C.slice < 1 ? 1 : 0.9), after: 0, step: place }))
    }
    if (this.stutter && this.chordLeft <= this.stutter.ticks) {
      const S = this.stutter, total = S.ticks * S.cuts, done = (S.ticks - this.chordLeft) * S.cuts
      for (let i = 0; i < S.cuts; i++) { const x = (done + i) / total; add(S.part, { ...S.note, vel: 0.65 * (S.rising ? 0.3 + 0.7 * x : 1 - 0.75 * x), level: 1, take: S.take, stutter: true, from: 0, cut: length / S.cuts * 0.85, after: i * length / S.cuts, step: place }) }
    }
    const k = this.barStep, B = this.beat
    if (drums > 0) for (const l of this.drumLines) {
      const i = this.tick % l.steps.length, s = l.steps[i]
      if (i === 0 && ++l.turn % 4 === 0) { const j = this.int(0, l.steps.length - 1); l.steps[j] = l.steps[j] && this.r() < 0.4 ? null : { kind: this.pick(l.kinds), loud: this.pick([0.28, 0.6, 0.9]) } } // a stroke changes
      if (s) add('perc', { hit: s.kind, vel: s.loud * l.vel * (0.88 + 0.12 * this.r()), level: drums, step: i / l.steps.length })
    }
    if (gap || tune?.carrier === 'bass') { /* nothing: the bass waits with the drum, or it has the riff */ } else if (d > 0.35) { // the bass locks to the drum: exactly on its steps, each note stopped short
      if (this.bassLine.includes(k)) { const fifth = k > 8 && this.chord.includes(mod(this.chord[0] + 7, 12)) && this.r() < 0.25 ? 7 : 0; add('bass', { usual: true, midi: this.root() + fifth, vel: k === 0 ? 0.95 : 0.75, after: 0, damp: RULES.punch.bass, step: place }) }
    } else if (k === 0 || (B.bass[k] && e > 0.45 && f < 0.5)) {
      let root = this.root(), add2 = k === 0 ? 0 : B.bassNote[k]
      if ((add2 === 7 && !this.chord.includes(mod(root + 7, 12))) || root + add2 > this.deep().top) add2 = 0
      add('bass', { midi: root + add2, vel: (k === 0 ? 1 : 0.6) * (1 - 0.3 * f), step: place })
    }
    const hit = (kind, vel) => add('perc', { hit: kind, vel, step: place }), kinds = RULES.kits.kinds[this.kit], thing = (x, vel) => add('perc', { voice: this.kit, hit: kinds[Math.floor(x * kinds.length)], vel, step: place })
    if (!gap) {
      const tapped = kinds && B.kit[this.tick % B.kit.length]; if (tapped && e > RULES.kits.from && f < 0.3 && drums === 0) thing(tapped.which, tapped.loud * (1 - 0.4 * g))
      if (B.low[k] && f < 0.8) hit('low', (k === 0 ? 0.9 : 0.6) * (1 - f) * (1 - g))
      if (this.tick % B.shake === 0) hit(this.tick % (2 * B.shake) === 0 ? 'shakeDown' : 'shakeUp', (this.tick % 4 === 0 ? 0.5 : 0.3) * (1 - f) * (1 - g))
      if (g > 0) this.drive(k, g, d, this.slam && k === 0 && newChord, add, place, length)
      if (f > 0) { // light knocks lean on their own uneven row, so they join the weave rather than lead it
        const j = this.tick % this.knocks.length
        if (this.knocks[j] && kinds && this.r() < RULES.kits.knocks) thing(j / this.knocks.length, (0.65 + 0.35 * this.r()) * f)
        else if (this.knocks[j]) hit(j % 3 === 0 ? 'tap' : j % 3 === 1 ? 'wood' : 'log', (0.65 + 0.35 * this.r()) * f)
        if (this.accents[this.tick % this.accents.length]) hit('shakeDown', 0.85 * f); else if (this.r() < 0.5) hit('shakeUp', 0.5 * f)
      }
      if (e > 0.5 && f < 0.3 && B.oddHits[this.tick % B.odd]) { if (kinds) thing(B.own, 0.35 + 0.25 * this.r()); else hit(B.oddKind, 0.35 + 0.25 * this.r()) }
      if (e > 0.65 && f < 0.3 && g < 0.3 && B.box[k]) hit('box', 0.4 + 0.2 * this.r())
    }

    this.spin(start, length, newChord, g, drums, add, tapes, ends)
    if (start >= this.hop.to) this.newHop()
    for (const n of notes) n.pan = this.place(n, notes)
    const low = d > 0 && !this.mute ? this.groove.low : null
    if (low && low.kind !== 'plain') { // another beat: the plain four and its bass are worked out all the same and then taken away, so every other note falls as it always did
      for (let i = notes.length - 1; i >= 0; i--) if (notes[i].usual) notes.splice(i, 1)
      this.lowDrum(k, d, gap, tune?.carrier !== 'bass', length, (part, { after = 0, ...o }) => { const vel = o.vel * (part === 'bass' ? this.level.bass : 1) * hush(part), pan = o.hit && o.hit !== 'kick' && !o.mid ? clamp(RULES.places.hits[o.hit], -RULES.places.most, RULES.places.most) : 0; if (vel > 0.03) notes.push({ part, ...(this.voice[part] && { voice: this.voice[part] }), step: place, ...o, vel, at: start + after, pan }) })
    }
    if (alone === 0 && quiet === 0) {
      const S = this.burst, at = this.chordTicks - this.chordLeft; if (S && S.from === null) { // waiting for a note of the riff with room after it, or for the backbeat
        const t = S.where === 'riff' && notes.find(n => n.riff && n.part !== 'bass'), left = this.chordLeft - 1; let free = 0
        if (t) { const row = (t.riff.alt ? tune.alt : tune.riff).steps; free = 1; while (free < 8 && !row[(t.riff.i + free) % row.length]) free++ }
        if (t && Math.min(free, left) >= 3) this.aim(S, at + 1, Math.min(free - 1 || 1, left), { part: t.part, voice: t.voice }, t.midi)
        else if (S.where === 'back' && k === 12 && d > 0.5 && !gap && left >= 3) this.aim(S, at + 1, 3, { part: 'perc', hit: this.snare()[0] })
      }
      this.effects(length, place, (part, o, after) => { const { voice, ...rest } = o, vel = o.vel * hush(part); if (vel > 0.03) notes.push({ part, ...(voice && { voice }), ...rest, vel, at: start + after }) })
      if (newChord) { if (this.mute) this.heldNotes = []; else this.slide(notes, start) }
    } else { this.burst = this.cutting = null; this.heldNotes = [] } // nothing to slide from after a silence
    for (const n of notes) delete n.usual
    this.told = { gap, d, low, place, slam: this.slam && newChord } // for the note test
    this.slam = false; this.tick++; this.chordLeft--; this.barStep = (this.barStep + 1) % this.bar; this.time += length
    return { time: start, length, notes, ...(tapes.length && { tapes }), ...(ends.length && { ends }) } // tapes: loops to record now; ends: loops to stop
  }
}
