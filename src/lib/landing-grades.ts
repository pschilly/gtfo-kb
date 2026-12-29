export type GradeMode = 'rso' | 'lso'

export type GradeTone =
  | 'excellent'
  | 'good'
  | 'fair'
  | 'poor'
  | 'waveoff'
  | 'cut'

export interface GradeResult {
  /** Display symbol as it appears on the board (e.g. "(OK)", "_OK_", "--", "WO") */
  symbol: string
  /** Human-readable grade name */
  name: string
  /** Canonical score for the grade */
  score: number
  /** Score band the grade maps to */
  scoreRange: string
  /** Visual tone used by the UI */
  tone: GradeTone
  /** What the grade means */
  remarks: string[]
  /** Optional actionable tip */
  tip?: string
}

export interface CalloutDecoding {
  /** The callout tokens found in the pasted text (e.g. "LO(DW)" or "_LULX_") */
  calls: string[]
  /** Per-call explanations in input order, or null for unknown tokens */
  explanations: Array<string | null>
}

export interface ParsedGrade {
  /** The overall grade, when a grade symbol or score was present */
  grade?: GradeResult
  /** The numeric score extracted from the pasted text, if any */
  parsedScore: number | null
  /** Decoded ATC/LSO callout shorthand, if any was found */
  calls?: CalloutDecoding
}

/* ------------------------------------------------------------------ */
/* RSO (Runway Safety Officer) — airfield overhead pattern grading    */
/* ------------------------------------------------------------------ */

export const RSO_GRADES: Record<string, GradeResult> = {
  OK_: {
    symbol: '_OK_',
    name: 'Underlined OK — Perfect Pass',
    score: 5.0,
    scoreRange: '4.5 – 5.0',
    tone: 'excellent',
    remarks: [
      'Perfect / exemplary pass.',
      'Ideal pattern spacing and altitude, a stabilized glidepath (3.0° standard / 2.5° JF-17), crisp centerline tracking, and an on-target touchdown in the TDZ.',
    ],
    tip: 'Keep flying exactly like this.',
  },
  OK: {
    symbol: 'OK',
    name: 'OK — Above-Average Pass',
    score: 4.0,
    scoreRange: '3.5 – 4.4',
    tone: 'good',
    remarks: [
      'Above-average pass.',
      'Minor deviations with prompt, smooth corrections. Safe and stabilized throughout.',
    ],
    tip: 'Look at the callouts — any (DW)/(F)/(TD) style calls tell you exactly which parameter drifted.',
  },
  '(OK)': {
    symbol: '(OK)',
    name: 'Fair — Average Pass',
    score: 3.0,
    scoreRange: '2.5 – 3.4',
    tone: 'fair',
    remarks: [
      'Average pass.',
      'Moderate deviations (slightly wide downwind, slight glidepath error, minor lineup offset) safely managed to touchdown.',
    ],
    tip: 'Pick one callout and tighten it up on your next pattern.',
  },
  '--': {
    symbol: '--',
    name: 'No Grade — Below Average Pass',
    score: 2.0,
    scoreRange: '1.5 – 2.4',
    tone: 'poor',
    remarks: [
      'Below-average pass.',
      'Significant deviations from standard parameters (excessive wander, flat approach, landing long, or unapproved straight-in), but you landed safely.',
    ],
    tip: 'Study the radar scope panel before your next pass — it shows exactly where the line wandered.',
  },
  WO: {
    symbol: 'WO',
    name: 'Waveoff — Unsafe Pass',
    score: 1.0,
    scoreRange: '0.5 – 1.4',
    tone: 'waveoff',
    remarks: [
      'Unsafe pass / waveoff.',
      'Gross deviations inside the safety window — floating deep past the TDZ limit, severe wander, or dangerously high/low — but you landed anyway.',
      'A real ATC would have waved you off.',
    ],
    tip: 'Before your next pass, check the touchdown classification (LONG / DEEP / SHORT) and the sink rate on your card.',
  },
  C: {
    symbol: 'C',
    name: 'Cut Pass — Gross Safety Violation',
    score: 0.0,
    scoreRange: '0.0 – 0.4',
    tone: 'cut',
    remarks: [
      'Gross safety violation / cut pass.',
      'Landed short of the threshold (undershoot / in the dirt), a severe hard landing, or loss of control.',
    ],
    tip: 'Stop, read the whole card, and check your glidepath and approach speed. Short landings are capped at 0.5 max.',
  },
}

const RSO_BANDS: Array<{ min: number; grade: GradeResult }> = [
  { min: 4.5, grade: RSO_GRADES.OK_ },
  { min: 3.5, grade: RSO_GRADES.OK },
  { min: 2.5, grade: RSO_GRADES['(OK)'] },
  { min: 1.5, grade: RSO_GRADES['--'] },
  { min: 0.5, grade: RSO_GRADES.WO },
  { min: 0, grade: RSO_GRADES.C },
]

const RSO_TOKENS: Array<{ re: RegExp; grade: GradeResult }> = [
  { re: /\bWO\b/, grade: RSO_GRADES.WO },
  { re: /\bCUT\b/, grade: RSO_GRADES.C },
  { re: /(^|[\s\[:,])C(?=[\s\],]|$)/, grade: RSO_GRADES.C },
  { re: /_ok_/i, grade: RSO_GRADES.OK_ },
  { re: /\(ok\)/i, grade: RSO_GRADES['(OK)'] },
  { re: /\bOK\b/, grade: RSO_GRADES.OK },
  { re: /--/, grade: RSO_GRADES['--'] },
]

/* ------------------------------------------------------------------ */
/* LSO (Landing Signal Officer) — carrier recovery grading            */
/* ------------------------------------------------------------------ */

export const LSO_GRADES: Record<string, GradeResult> = {
  OK_: {
    symbol: '_OK_',
    name: 'Underlined OK — Perfect / Exemplary Pass',
    score: 5.0,
    scoreRange: '4.0 – 5.0',
    tone: 'excellent',
    remarks: [
      'Okay, underlined — an exemplary carrier pass.',
      'Target 3-wire (or clean 2-wire with minimal errors), on-speed, on-glideslope, and lined up through the groove with no major deviations.',
      'A 1-wire or 4-wire catch can never receive _OK_.',
    ],
    tip: 'Whatever you did, do not change a thing.',
  },
  OK: {
    symbol: 'OK',
    name: 'OK Pass',
    score: 3.5,
    scoreRange: '3.0 – 3.9',
    tone: 'good',
    remarks: [
      'A solid, safe carrier pass.',
      'Only minor deviations in groove timing, glideslope, lineup, downwind altitude, or bank angle.',
      'A 1-wire or 4-wire catch can never receive OK.',
    ],
    tip: 'Check the shorthand calls to smooth out the one or two small errors before you trap.',
  },
  '(OK)': {
    symbol: '(OK)',
    name: 'Fair Pass',
    score: 2.5,
    scoreRange: '2.0 – 2.9',
    tone: 'fair',
    remarks: [
      'A fair pass — safe trap with moderate deviations.',
      'Also the maximum grade allowed for a 4-wire catch (capped at 2.5 max).',
    ],
    tip: 'Tighten up your groove timing (15–18 s), lineup, and glideslope control in close.',
  },
  '--': {
    symbol: '--',
    name: 'No Grade',
    score: 1.5,
    scoreRange: '1.0 – 1.9',
    tone: 'poor',
    remarks: [
      'No grade.',
      'Significant deviations in groove tracking, timing, downwind, or touchdown.',
      'Also the maximum grade allowed for a clean 1-wire catch (capped at 2.0 max).',
    ],
    tip: 'Review your groove time (Tgroove) and segmented calls (X, IM, IC, AR) to see where the pass came apart.',
  },
  '(C)': {
    symbol: '(C)',
    name: 'Cut (Fair Cut)',
    score: 0.7,
    scoreRange: '0.5 – 0.9',
    tone: 'cut',
    remarks: [
      'Cut pass.',
      'Severe cumulative deductions or a 1-wire catch combined with unsafe deviations (danger, hard landing, float, lineup, overbank, downwind, or LIG).',
    ],
    tip: 'Respect the ramp. If you are low in close or at the ramp, take it around.',
  },
  CUT: {
    symbol: 'CUT',
    name: 'Cut Pass',
    score: 0.0,
    scoreRange: '≤ 1.0 (1-wire override)',
    tone: 'cut',
    remarks: [
      'Cut pass — dangerous 1-wire catch with major deviations (score ≤ 1.0).',
    ],
    tip: 'Do not settle for a low pass at the ramp. Power up and go around if the ball drops.',
  },
  BOLTER: {
    symbol: 'BOLTER',
    name: 'Bolter',
    score: 1.0,
    scoreRange: '1.0 (fixed override)',
    tone: 'waveoff',
    remarks: [
      'A bolter.',
      'Touched down past the 4th arresting wire without catching a wire or stopping on deck.',
      'Always graded BOLTER with a fixed score of 1.0.',
    ],
    tip: 'Check your glideslope at IC/AR and avoid floating flat over the wires.',
  },
  WO: {
    symbol: 'WO',
    name: 'Wave-Off',
    score: 0.0,
    scoreRange: '0.0 – 0.4 (or WO(NP))',
    tone: 'waveoff',
    remarks: [
      'Wave-off pass.',
      'Either scored below 0.5 points, or no CASE I overhead pattern was tracked (straight-in / missing BREAK, DOWNWIND, or ABEAM → WO(NP), 0.0 pts).',
    ],
    tip: 'Make sure you fly a complete overhead pattern (break, downwind/abeam, base turn, groove) unless you are performing a logged go-around.',
  },
}

const LSO_BANDS: Array<{ min: number; grade: GradeResult }> = [
  { min: 4.0, grade: LSO_GRADES.OK_ },
  { min: 3.0, grade: LSO_GRADES.OK },
  { min: 2.0, grade: LSO_GRADES['(OK)'] },
  { min: 1.0, grade: LSO_GRADES['--'] },
  { min: 0.5, grade: LSO_GRADES['(C)'] },
  { min: 0, grade: LSO_GRADES.WO },
]

const LSO_TOKENS: Array<{ re: RegExp; grade: GradeResult }> = [
  { re: /\bBOLTER\b/i, grade: LSO_GRADES.BOLTER },
  { re: /_ok_/i, grade: LSO_GRADES.OK_ },
  { re: /\(ok\)/i, grade: LSO_GRADES['(OK)'] },
  { re: /\(C\)/i, grade: LSO_GRADES['(C)'] },
  { re: /\bCUT\b/i, grade: LSO_GRADES.CUT },
  { re: /\bWO\b/i, grade: LSO_GRADES.WO },
  { re: /\bOK\b/, grade: LSO_GRADES.OK },
  { re: /(^|[\s\[:,])B(?=[\s\],]|$)/, grade: LSO_GRADES.BOLTER },
  { re: /--/, grade: LSO_GRADES['--'] },
]

/* ------------------------------------------------------------------ */
/* Callout shorthand dictionaries (decoded from pasted text)          */
/* ------------------------------------------------------------------ */

/** RSO callout codes matching gtfo-atc/rso.py exactly. */
export const RSO_CALLOUTS: Record<string, string> = {
  '[STR]':
    'Straight-in authorized — airframe permits straight-in approaches (score re-weighted to 5.0 from Final + Touchdown).',
  'NO-PAT':
    'No pattern flown — straight-in approach is NOT authorized for this airframe (-2.0 pts from missing Downwind + Turn components).',
  'H(DW)':
    'High on downwind — latter-half mean altitude more than 300 ft above target pattern altitude ceiling (-0.5 pts).',
  'LO(DW)':
    'Low on downwind — latter-half mean altitude more than 300 ft below target pattern altitude floor (-0.5 pts).',
  'NER(ALT DW)':
    'Unstable downwind altitude — altitude std dev > 75 ft (150 ft on F-100D/F-104G) or spread > 250 ft along downwind (-0.4 pts).',
  'NER(ALT UW)':
    'Unstable upwind altitude — altitude std dev > 80 ft (150 ft on F-100D/F-104G) or spread > 250 ft on upwind entry (-0.3 pts).',
  'W(DW)':
    'Wide downwind — median lateral spacing wider than airframe max (default 2.0 NM; 1.4–1.8 NM on naval/prop) (-0.3 pts).',
  'TIGHT(DW)':
    'Tight downwind — median lateral spacing tighter than airframe min (default 0.7 NM; 0.8–1.1 NM on naval/prop) (-0.3 pts).',
  'LUL(F)':
    'Lineup left on final — mean cross-track offset more than 15 m left of the extended centerline (-0.5 pts).',
  'LUR(F)':
    'Lineup right on final — mean cross-track offset more than 15 m right of the extended centerline (-0.5 pts).',
  'H(F)':
    'High on final — mean altitude more than 80 ft above the airframe glidepath (3.0° standard / 2.5° JF-17) (-0.6 pts).',
  'LO(F)':
    'Low on final — mean altitude more than 80 ft below the airframe glidepath (3.0° standard / 2.5° JF-17) (-0.7 pts).',
  'NER(GP)':
    'Glidepath wander — RMS glidepath error exceeded 50 ft on final approach (-0.4 pts).',
  'NER(SPD)':
    'Unstable airspeed — more than 15 kts airspeed standard deviation on final (-0.4 pts).',
  'LS':
    'Landed short — touched down ahead of threshold (x < 0 m). Touchdown score 0.0; total pass score capped at 0.5.',
  'EARLY_TDZ':
    'Early touchdown — touched down immediately at threshold (0–3% of runway length) (-0.2 pts).',
  'IN_TDZ':
    'On target (TDZ) — touchdown inside the optimal target box (3–25% of runway length; 0 penalty).',
  'LL':
    'Landed long — touchdown between 25% and 40% down the runway (-0.6 pts).',
  'DLL':
    'Deep landing — touchdown past 40% down the runway; triggers waveoff (touchdown score 0.0; total score capped at 1.0).',
  'OF(TD)':
    'Off centerline at touchdown — more than 15 m left or right of the runway centerline (-0.5 pts).',
  FLT:
    'Float / flat touchdown — sink rate shallower than airframe float limit (always on non-flared gear; on flared only if LONG/DEEP) (-0.2 pts).',
  BLN:
    'Ballooned flare — flare induced climb rate > +150 ft/min right before touchdown (flared aircraft only) (-0.2 pts).',
  HRL:
    'Hard landing — sink rate steeper than airframe hard limit (-800 fpm default, -1,200 fpm F/A-18/Su-33, -1,250 fpm F-14, -500 fpm C-130J) (-0.8 pts).',
  BNC:
    'Bounced landing — 2 discrete touchdowns detected before rollout (-0.5 pts; total score capped at 3.9).',
  'OB(T)':
    'Overbanked turn — bank angle exceeded airframe max turn bank limit (45°–90°) (-0.6 pts).',
  'NER(ALT CW)':
    'Crosswind alt variation — altitude spread in break/crosswind turn exceeded 500 ft (-0.3 pts).',
  'BLN(B)':
    'Base turn balloon — climbed > 150 ft during base turn instead of descending (-0.3 pts).',
  // Standalone forms (when pasted without a phase modifier)
  H: 'High — above the target pattern altitude or the standard glidepath.',
  LO: 'Low — below the target pattern altitude or the standard glidepath.',
  LUL: 'Lineup left — drifting left of the extended runway centerline.',
  LUR: 'Lineup right — drifting right of the extended runway centerline.',
  W: 'Wide — downwind spacing wider than the airframe maximum.',
  TIGHT: 'Tight — downwind spacing tighter than the airframe minimum.',
  OF: 'Off centerline — more than 15 m left or right of the centerline at touchdown.',
}

/** Lookup map indexing RSO callouts with and without spaces for robust matching. */
const NORMALIZED_RSO_CALLOUTS: Record<string, string> = (() => {
  const norm: Record<string, string> = {}
  for (const [key, explanation] of Object.entries(RSO_CALLOUTS)) {
    norm[key] = explanation
    norm[key.trim()] = explanation
    norm[key.replace(/\s+/g, '')] = explanation
    norm[key.trim().replace(/\s+/g, ' ')] = explanation
  }
  return norm
})()

/** Matches any known RSO callout (phase-modified, Nx BNC, or standalone), longest first. */
const RSO_CALL_RE = (() => {
  const escaped = Object.keys(RSO_CALLOUTS)
    .sort((a, b) => b.length - a.length)
    .map((key) =>
      key
        .replace(/\[/g, '\\[')
        .replace(/\]/g, '\\]')
        .replace(/\(/g, '\\s*\\(')
        .replace(/\)/g, '\\s*\\)')
    )
  return new RegExp(
    `(?:\\d+x\\s+BNC|(?<![A-Z\\[])(?:${escaped.join('|')})(?![A-Z0-9\\]]))`,
    'g'
  )
})()

/** Exact GTFO LSO event/modifier callouts matching gtfo-atc/lso.py. */
const LSO_EXACT_CALLOUTS: Record<string, string> = {
  _1WIRE_:
    '1-Wire — dangerously close to the ramp (-1.5 pts; caps grade at --, (C), or CUT).',
  '2WIRE': '2-Wire — slightly short of target wire #3 (-0.2 pts).',
  '3WIRE': '3-Wire — target arresting wire trap (0 penalty).',
  '4WIRE': '4-Wire — long in the wires (-0.3 pts; caps grade at (OK) / 2.5 max).',
  HKU: 'Hook Up — touch-and-go / hook-up pass (no wire penalty).',
  'T&G': 'Touch-and-Go — non-arrested touch-and-go pass.',
  BOLTER:
    'Bolter — touched down past wire #4 without arresting (score fixed at 1.0).',
  'WO(NP)':
    'No Overhead Pattern Tracked — missing BREAK, DOWNWIND, or ABEAM leg (straight-in / wave-off, 0.0 pts).',
  XLIG:
    'Dangerously Long in the Groove — groove time > 30.0 s (cumulative -1.1 pts with LIG; wave-off warranted).',
  LIG: 'Long in the Groove — groove time exceeded airframe max (default 18.0 s) (-0.3 pts; extra -0.3 if > 25 s).',
  SIG: 'Short in the Groove — groove time below airframe min (default 15.0 s; 12.0 s F4U-1D) (-0.3 pts).',
  'H(DW)':
    'High on downwind/abeam — mean altitude more than 150 ft above target downwind altitude (-0.3 pts).',
  'LO(DW)':
    'Low on downwind/abeam — mean altitude more than 150 ft below target downwind altitude (-0.3 pts).',
  'OB(T)':
    'Overbanking in turn — max bank angle in BREAK or BASE exceeded airframe max_turn_bank_deg (-0.3 pts).',
  'HRD(TD)':
    'Hard landing — touchdown sink rate steeper than airframe sink_rate_hard_fpm (-0.5 pts).',
  FLT: 'Floating / shallow touchdown — sink rate shallower than airframe sink_rate_float_fpm when not hook-up (-0.2 pts).',
  'LUL(TD)':
    'Lineup left at touchdown — more than 6.0 m left of deck centerline (-0.3 pts).',
  'LUR(TD)':
    'Lineup right at touchdown — more than 6.0 m right of deck centerline (-0.3 pts).',
}

/** LSO segmented groove callouts matching gtfo-atc/lso.py (X, IM, IC, AR). */
const LSO_DEVIATIONS: Record<
  string,
  { normal: string; underlined: string }
> = {
  LUL: {
    normal: 'Lineup left (avg > 2.5 m left; -0.2 pts)',
    underlined: 'Drastic lineup left (avg > 6.0 m left; -0.4 pts)',
  },
  LUR: {
    normal: 'Lineup right (avg > 2.5 m right; -0.2 pts)',
    underlined: 'Drastic lineup right (avg > 6.0 m right; -0.4 pts)',
  },
  H: {
    normal: 'High on glideslope (avg > +25 ft; -0.2 pts)',
    underlined: 'Very high on glideslope (avg > +50 ft; -0.4 pts)',
  },
  LO: {
    normal: 'Low on glideslope (avg < -20 ft; -0.2 pts)',
    underlined: 'Very low on glideslope (avg < -40 ft; -0.5 pts)',
  },
  F: {
    normal: 'Fast for the approach',
    underlined: 'A lot fast for the approach',
  },
  SLO: {
    normal: 'Slow for the approach',
    underlined: 'A lot slow for the approach',
  },
  OS: {
    normal: 'Overshoot at start of groove (X)',
    underlined: 'Large overshoot at start of groove (X)',
  },
  DL: { normal: 'Drifting left', underlined: 'Drifting left' },
  DR: { normal: 'Drifting right', underlined: 'Drifting right' },
  AA: {
    normal: 'Angled approach — not square to the deck',
    underlined: 'Angled approach — not square to the deck',
  },
}

const LSO_STEP_LABELS: Record<string, string> = {
  X: 'at the start (X: −2,000 m to −1,000 m, from wings-level)',
  IM: 'in the middle (IM: −1,000 m to −500 m)',
  IC: 'in close (IC: −500 m to −150 m)',
  AR: 'at the ramp (AR: −150 m to 0 m)',
  IW: 'in the wires (IW)',
}

const LSO_EXACT_RE = (() => {
  const escaped = Object.keys(LSO_EXACT_CALLOUTS)
    .sort((a, b) => b.length - a.length)
    .map((key) =>
      key
        .replace(/\(/g, '\\(')
        .replace(/\)/g, '\\)')
        .replace(/&/g, '\\&')
    )
  return new RegExp(`(?<![A-Z0-9_])(?:${escaped.join('|')})(?![A-Z0-9])`, 'g')
})()

/* ------------------------------------------------------------------ */
/* Parsing                                                            */
/* ------------------------------------------------------------------ */

function extractScore(text: string): number | null {
  // "2.4 / 5.0", "2.4/5", "[2.4 / 5.0]", "2.4 of 5"
  const withMax = text.match(/(\d+(?:\.\d+)?)\s*(?:\/|of)\s*5(?:\.0)?/i)
  if (withMax) return parseFloat(withMax[1])
  // Bare score like "2.4" or "2"
  const bare = text.match(/^(\d+(?:\.\d+)?)$/)
  if (bare) return parseFloat(bare[1])
  // CSV-style rows: "Name,Pass,2.3,3.0,--,..." → first plausible 0–5 number
  const numbers = [...text.matchAll(/(\d+(?:\.\d+)?)/g)].map((m) =>
    parseFloat(m[1])
  )
  const plausible = numbers.find((n) => n >= 0 && n <= 5)
  return plausible ?? null
}

/** Decode RSO debrief callouts like "LO(DW) LUL(F) H(F) OF(TD) FLT BNC". */
export function decodeRsoCalls(text: string): CalloutDecoding | null {
  const matches = [...text.matchAll(RSO_CALL_RE)].map((m) => m[0])
  if (matches.length === 0) return null
  const explanations = matches.map((call) => {
    const raw = call.trim()
    if (/^\d+x\s+BNC$/.test(raw)) {
      const count = raw.split('x')[0]
      return `Multiple bounced touchdowns (${count} touchdowns detected before rollout; -0.8 pts, total score capped at 3.2).`
    }
    const singleSpace = raw.replace(/\s+/g, ' ')
    const noSpace = raw.replace(/\s+/g, '')
    return (
      NORMALIZED_RSO_CALLOUTS[raw] ??
      NORMALIZED_RSO_CALLOUTS[singleSpace] ??
      NORMALIZED_RSO_CALLOUTS[noSpace] ??
      RSO_CALLOUTS[raw] ??
      null
    )
  })
  if (explanations.every((e) => e === null)) return null
  return { calls: matches, explanations }
}

/**
 * Decode GTFO LSO shorthand calls matching gtfo-atc/lso.py
 * (e.g. "(OK) 3WIRE _LOX_ LURIM LIG OB(T) HRD(TD)").
 */
export function decodeLsoCalls(text: string): CalloutDecoding | null {
  const found: Array<{ index: number; call: string; explanation: string }> = []
  const usedRanges: Array<[number, number]> = []

  const overlaps = (start: number, end: number) =>
    usedRanges.some(([s, e]) => start < e && end > s)

  // 1. Exact GTFO LSO tokens (wires, timing, downwind, turn, touchdown, WO(NP))
  for (const m of text.matchAll(LSO_EXACT_RE)) {
    const token = m[0]
    const idx = m.index ?? 0
    const end = idx + token.length
    if (overlaps(idx, end)) continue
    found.push({
      index: idx,
      call: token,
      explanation: LSO_EXACT_CALLOUTS[token],
    })
    usedRanges.push([idx, end])
  }

  // 2. GTFO LSO segmented groove calls: e.g. _LULX_, LURIM, _HIC_, LOAR, HX, LOX
  const segRe =
    /(?<![A-Z0-9])(_)?(LUL|LUR|LO|H)(IM|IC|AR|X)(_)?(?![A-Z0-9])/g
  for (const m of text.matchAll(segRe)) {
    const [full, u1, code, seg, u2] = m
    const idx = m.index ?? 0
    const end = idx + full.length
    if (overlaps(idx, end)) continue
    const underlined = Boolean(u1) && Boolean(u2)
    const dev = LSO_DEVIATIONS[code]
    if (!dev) continue
    const desc = underlined ? dev.underlined : dev.normal
    found.push({
      index: idx,
      call: full,
      explanation: `${desc} ${LSO_STEP_LABELS[seg] ?? ''}`.trim(),
    })
    usedRanges.push([idx, end])
  }

  // 3. Fallback for legacy colon-prefixed AIRBOSS calls: e.g. IM:(LUL) IC:H AR:_LO_
  const stepRe = /\b(X|IM|IC|AR|IW)\s*:\s*(_)?\(?([A-Z]+)\)?(_)?/g
  for (const m of text.matchAll(stepRe)) {
    const [full, step, u1, code, u2] = m
    const idx = m.index ?? 0
    const end = idx + full.length
    if (overlaps(idx, end)) continue
    const dev = LSO_DEVIATIONS[code]
    if (!dev) continue
    const underlined = Boolean(u1) && Boolean(u2)
    const desc = underlined ? dev.underlined : dev.normal
    found.push({
      index: idx,
      call: full.trim(),
      explanation: `${desc} ${LSO_STEP_LABELS[step] ?? ''}`.trim(),
    })
    usedRanges.push([idx, end])
  }

  if (found.length === 0) return null
  found.sort((a, b) => a.index - b.index)
  return {
    calls: found.map((f) => f.call),
    explanations: found.map((f) => f.explanation),
  }
}

function byScore(
  bands: Array<{ min: number; grade: GradeResult }>,
  score: number
): GradeResult | null {
  const band = bands.find((b) => score >= b.min)
  return band ? band.grade : null
}

export function parseGrade(input: string, mode: GradeMode): ParsedGrade | null {
  const text = input.trim()
  if (!text) return null

  const tokens = mode === 'rso' ? RSO_TOKENS : LSO_TOKENS
  const bands = mode === 'rso' ? RSO_BANDS : LSO_BANDS

  for (const token of tokens) {
    if (token.re.test(text)) {
      const calls =
        (mode === 'rso' ? decodeRsoCalls(text) : decodeLsoCalls(text)) ??
        undefined
      return { grade: token.grade, parsedScore: extractScore(text), calls }
    }
  }

  const score = extractScore(text)
  if (score !== null) {
    const grade = byScore(bands, score)
    if (grade) {
      const calls =
        (mode === 'rso' ? decodeRsoCalls(text) : decodeLsoCalls(text)) ??
        undefined
      return { grade, parsedScore: score, calls }
    }
  }

  // No grade symbol or score — but the paste may still be a list of callouts.
  const calls = mode === 'rso' ? decodeRsoCalls(text) : decodeLsoCalls(text)
  if (calls) return { grade: undefined, parsedScore: score, calls }

  return null
}

/** Sample inputs offered as one-click chips in the tool */
export const GRADE_SAMPLES: Record<
  GradeMode,
  Array<{ label: string; value: string }>
> = {
  rso: [
    { label: 'Perfect', value: '_OK_ [5.0 / 5.0]' },
    { label: 'OK', value: 'OK [4.2 / 5.0]' },
    { label: 'Fair', value: '(OK) [2.9 / 5.0]' },
    { label: 'No Grade', value: '-- [2.4 / 5.0]' },
    { label: 'Waveoff', value: 'WO [1.1 / 5.0]' },
    { label: 'Cut', value: 'C [0.3 / 5.0]' },
    { label: 'Calls', value: '(OK) NER(ALT DW) H(F) FLT BNC BLN(B)' },
  ],
  lso: [
    { label: 'Perfect', value: '_OK_ 3WIRE [5.0 / 5.0]' },
    { label: 'OK', value: 'OK 3WIRE LURIM [3.8 / 5.0]' },
    { label: 'Fair', value: '(OK) 4WIRE LIG [2.5 / 5.0]' },
    { label: 'No Grade', value: '-- _1WIRE_ _LOIC_ [1.5 / 5.0]' },
    { label: 'Bolter', value: 'BOLTER [1.0 / 5.0]' },
    { label: 'Cut', value: '(C) _1WIRE_ HRD(TD) [0.7 / 5.0]' },
    { label: 'Calls', value: '(OK) 2WIRE _LULX_ HIC LOAR LIG HRD(TD)' },
  ],
}
