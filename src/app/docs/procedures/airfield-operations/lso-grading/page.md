---
title: Reading LSO Grading
nextjs:
  metadata:
    title: Reading LSO Grading
    description: A guide to understanding GTFO LSO carrier recovery grades — groove segments, deviation shorthand, wire catch rules, groove timing, and aircraft parameters.
---

{% grade_lookup mode="lso" /%}

{% callout title="Matches Live GTFO LSO Daemon" type="note" %}
This page reflects the exact scoring rules, groove windows, deviation thresholds, and aircraft parameters enforced by the GTFO **LSO (`lso.py`)** carrier monitoring daemon.
{% /callout %}

## Overview

The **LSO (Landing Signal Officer)** daemon autonomously monitors carrier landing patterns and arrested recoveries / touch-and-goes across supported decks (`Nimitz CVN-70..75 / Stennis`, `Forrestal CV-59`, `LHA Tarawa / America`, `Kuznetsov`, `Essex`, and `Invincible`).

For every pass it generates a **3-tier debrief scorecard** containing:

1. **LSO Scorecard Header** — overall letter grade, numerical score out of `5.0`, wire caught / pass type, NATOPS-style shorthand, wind over deck (WOD), groove time, and approach diagnostics.
2. **Overhead Pattern Diagram** — top-down plot of your flight path relative to the angled deck and Final Bearing (FB).
3. **Glideslope & Lineup Profile** — vertical descent against the deck's optical glideslope (standard `3.5°` on angled-deck carriers, `3.0°` on LHAs).

Every pass **starts at `5.0` points**. Penalties are subtracted for wire position, groove timing, segmented glideslope/lineup deviations, downwind altitude, turn overbank, and touchdown parameters.

---

## Groove Evaluation Segments

The LSO evaluates your stabilized approach inside the **groove window**, which begins when the aircraft rolls **wings-level (`|bank| ≤ 10°` for 2 consecutive samples)** on the contiguous final approach (capped at **`2,500 m`** astern of wire `#3`, where `rx` = negative astern, `0` = target wire):

| Segment | Distance from Wire #3 (`rx`) | Name | What Is Graded |
| :---: | :---: | :--- | :--- |
| `X` | `−2,000 m` to `−1,000 m` *(from wings-level rollout)* | **At the Start** | Initial groove capture: average lineup (`ry`) and glideslope error. |
| `IM` | `−1,000 m` to `−500 m` | **In the Middle** | Mid-groove stability: average lineup and glideslope error. |
| `IC` | `−500 m` to `−150 m` | **In Close** | Close approach: average lineup and glideslope error. |
| `AR` | `−150 m` to `0 m` | **At the Ramp** | Final segment over the ramp to wire #3. |

---

## Shorthand Decoder

The LSO attaches each segment tag (`X`, `IM`, `IC`, `AR`) directly to the deviation code. **Plain text** indicates a moderate error; **underscores (`_..._`)** indicate a major/drastic error.

### Example Shorthand

` (OK) 2WIRE _LULX_ HIC LOAR LIG HRD(TD) `

* `(OK)` — Fair pass grade
* `2WIRE` — Caught the 2-wire (slightly short)
* `_LULX_` — Drastic lineup left at the start (`X`)
* `HIC` — High on glideslope in close (`IC`)
* `LOAR` — Low on glideslope at the ramp (`AR`)
* `LIG` — Long in the groove (`> groove_time_max_s`)
* `HRD(TD)` — Hard landing sink rate

### A. Segmented Groove Calls (`X`, `IM`, `IC`, `AR`)

| Code Pattern | Meaning | Condition (Segment Average) | Deduction |
| :---: | :--- | :--- | :---: |
| `LUL<SEG>` | Lineup Left | `ry < −2.5 m` left of deck centerline | **−0.2 pts** |
| `_LUL<SEG>_` | Drastic Lineup Left | `ry < −6.0 m` left of deck centerline | **−0.4 pts** |
| `LUR<SEG>` | Lineup Right | `ry > +2.5 m` right of deck centerline | **−0.2 pts** |
| `_LUR<SEG>_` | Drastic Lineup Right | `ry > +6.0 m` right of deck centerline | **−0.4 pts** |
| `H<SEG>` | High on Glideslope | Mean altitude `> +25.0 ft` above ideal slope | **−0.2 pts** |
| `_H<SEG>_` | Very High on Glideslope | Mean altitude `> +50.0 ft` above ideal slope | **−0.4 pts** |
| `LO<SEG>` | Low on Glideslope | Mean altitude `< −20.0 ft` below ideal slope | **−0.2 pts** |
| `_LO<SEG>_` | Very Low on Glideslope | Mean altitude `< −40.0 ft` below ideal slope | **−0.5 pts** |

*(Replace `<SEG>` with `X`, `IM`, `IC`, or `AR` — e.g. `LURIM`, `_LOIC_`, `HAR`.)*

### B. Wire Catch & Pass Type Calls

On wire-equipped carriers (`num_wires > 0`, non-LHA), hook position is kinematically projected onto the deck relative to target **wire #3** (`rx = 0`):

| Call | Pass Type | Hook Position vs. Wire #3 | Deduction & Grade Rule |
| :---: | :--- | :--- | :--- |
| `_1WIRE_` | **1-Wire Trap** | `≤ −18.3 m` (short, near ramp) | **−1.5 pts.** Can **never** earn `_OK_`, `OK`, or `(OK)`. Max `--` (capped at `2.0`), or `(C)` / `CUT` if unsafe deviations exist. |
| `2WIRE` | **2-Wire Trap** | `−18.3 m` to `−6.1 m` | **−0.2 pts.** Slightly short of target. |
| `3WIRE` | **3-Wire Trap** | `−6.1 m` to `+6.1 m` | **0.0 pts.** Target arresting wire trap. |
| `4WIRE` | **4-Wire Trap** | `> +6.1 m` (long in wires) | **−0.3 pts.** Can **never** earn `_OK_` or `OK`. Max `(OK)` (capped at `2.5`). |
| `HKU` | **Hook Up / T&G** | Hook up or touch-and-go | **0.0 pts.** No wire penalty. |
| `T&G` | **Touch-and-Go** | LHA or non-arrested T&G | **0.0 pts.** |
| `BOLTER` | **Bolter** | Past wire #4 without arresting | Fixed grade **`BOLTER`** with score **`1.0`**. |

### C. Groove Timing Calls

Groove time is measured from the first sustained **wings-level** entry (`|bank| ≤ 10°` for 2 consecutive samples) on the contiguous final approach (capped at `2,500 m` astern of wire #3) through touchdown. Brief mid-groove lineup corrections do not reset the timer.

| Call | Condition | Deduction |
| :---: | :--- | :---: |
| `SIG` | Groove time `< groove_time_min_s` (typically `15.0 s`; `12.0 s` F4U-1D) | **−0.3 pts** |
| *(None)* | Inside optimal window (`15.0 – 18.0 s`; `12.0 – 18.0 s` F4U-1D) | **0.0 pts** |
| `LIG` | Groove time `> groove_time_max_s` (`18.0 s`) | **−0.3 pts** |
| *(Extra)* | Very long in groove (`> 25.0 s`) | **−0.3 pts** *(cumulative −0.6)* |
| `XLIG` | Dangerously long in groove (`> 30.0 s`) — wave-off warranted | **−0.5 pts** *(cumulative −1.1)* |

### D. Pattern, Turn & Touchdown Calls

| Call | Condition | Deduction |
| :---: | :--- | :---: |
| `WO(NP)` | **No Overhead Pattern Tracked** — missing `BREAK`, `DOWNWIND`, or `ABEAM` leg (straight-in) | **Forced `WO` (`0.0 pts`)** |
| `H(DW)` / `LO(DW)` | Mean downwind/abeam altitude `> ±150 ft` from airframe `downwind_alt_ft` | **−0.3 pts** |
| `OB(T)` | Max bank angle in `BREAK` or `BASE` turn `> max_turn_bank_deg` | **−0.3 pts** |
| `HRD(TD)` | Touchdown sink rate steeper than airframe `sink_rate_hard_fpm` | **−0.5 pts** |
| `FLT` | Touchdown sink rate shallower than airframe `sink_rate_float_fpm` (when not hook-up) | **−0.2 pts** |
| `LUL(TD)` / `LUR(TD)` | Touchdown lateral offset `> 6.0 m` from deck centerline | **−0.3 pts** |

---

## The Grade Scale

After applying deductions, the final score is clamped to `0.0 – 5.0` and mapped to a letter grade. Special overrides (`WO(NP)`, `BOLTER`, `1WIRE`, `4WIRE`) are applied before the normal brackets.

| Grade | Symbol | Score Range | Meaning & Override Rules |
| :--- | :---: | :---: | :--- |
| **Underlined OK** | `_OK_` | **4.0 – 5.0** | **Exemplary pass.** Clean 3-wire (or minimal-error 2-wire) with tight groove control. Blocked on 1-wire and 4-wire. |
| **OK** | `OK` | **3.0 – 3.9** | **Good, safe pass.** Minor deviations only. Blocked on 1-wire and 4-wire. |
| **Fair** | `(OK)` | **2.0 – 2.9** | **Fair pass.** Moderate deviations, or max grade for a **4-wire** catch (capped at `2.5`). |
| **No Grade** | `--` | **1.0 – 1.9** | **Below average.** Significant deviations, or max grade for a clean **1-wire** catch (capped at `2.0`). |
| **Fair Cut** | `(C)` | **0.5 – 0.9** | **Cut pass.** Severe deductions or a **1-wire** catch paired with unsafe deviations. |
| **Cut** | `CUT` | **≤ 1.0** | **Dangerous 1-wire cut.** 1-wire catch with major deviations and score `≤ 1.0`. |
| **Bolter** | `BOLTER` | **1.0 (fixed)** | **Bolter.** Touched down past wire #4 without arresting. |
| **Wave-Off** | `WO` | **0.0 – 0.4** | **Wave-off.** Score `< 0.5`, or **straight-in / no overhead pattern tracked** (`WO(NP)`, forced `0.0`). |

{% callout title="Straight-Ins Are Not Permitted on Carriers" type="warning" %}
If you do not fly a CASE I overhead pattern containing at least one `BREAK`, `DOWNWIND`, or `ABEAM` leg, the LSO automatically grades the pass **`WO` (`0.0 pts`)** with shorthand **`WO(NP)`**.
{% /callout %}

---

## Carrier Aircraft Reference Parameters

All carrier-capable profiles in `gtfo-atc/aircraft_params/` specify the following target pattern and recovery parameters:

| Aircraft | Straight-In | Initial Alt / Spd | Break Alt | Downwind Alt | 90° / 45° Turn Alt | Groove Time | Target Spd | Sink Rate Target / Float / Hard | Max Bank / G |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **F/A-18C Hornet** | No | 800 ft / 350 kt | 800 ft | 550 ft | 450 ft / 360 ft | 15–18 s | 136 kt | −700 / −150 / −1,200 fpm | 90° / 3.0 G |
| **F-14A-135-GR** | No | 800 ft / 350 kt | 800 ft | 550 ft | 450 ft / 360 ft | 15–18 s | 134 kt | −720 / −150 / −1,250 fpm | 90° / 3.0 G |
| **F-14B / F-14BU** | No | 800 ft / 350 kt | 800 ft | 550 ft | 450 ft / 360 ft | 15–18 s | 132 kt | −720 / −150 / −1,250 fpm | 90° / 3.0 G |
| **A-4E-C Skyhawk** | No | 800 ft / 300 kt | 600 ft | 600 ft | 450 ft / 360 ft | 15–18 s | 125 kt | −650 / −150 / −1,100 fpm | 45° / 3.0 G |
| **AV-8B Harrier II** | No | 800 ft / 300 kt | 600 ft | 600 ft | 450 ft / 360 ft | 15–18 s | 120 kt | −600 / −100 / −900 fpm | 45° / 3.0 G |
| **Su-33 Flanker-D** | No | 800 ft / 350 kt | 600 ft | 600 ft | 450 ft / 360 ft | 15–18 s | 130 kt | −700 / −150 / −1,200 fpm | 45° / 3.0 G |
| **F4U-1D Corsair** | No | 800 ft / 200 kt | 600 ft | 600 ft | 400 ft / 300 ft | 12–18 s | 95 kt | −500 / −100 / −1,000 fpm | 45° / 3.0 G |

*(Note: Altitudes are above deck elevation. Tailhook-to-CG aft offset used for wire grading is `9.5 m` for F-14 variants, `5.2 m` for F/A-18C, and `5.5 m` default.)*

---

## How to Get a Perfect 5.0 `_OK_`

1. **Fly a complete overhead pattern** — never fly a straight-in (triggers `WO(NP)` = `0.0`).
2. **Hold downwind altitude within `±150 ft`** of your airframe's `downwind_alt_ft` (typically `550–600 ft` above deck).
3. **Keep break and base bank angles** at or below your airframe's `max_turn_bank_deg` (`90°` for F-14/F/A-18, `45°` for A-4E/AV-8B/Su-33/F4U-1D).
4. **Hit the groove window** — time your 180° turn so you roll wings-level (`|bank| ≤ 10°`) with **`15–18 seconds`** to touchdown (`12–18 s` for F4U-1D). At typical DCS Case I closing speeds (~100–110 kts over deck), that is usually around **`0.45–0.55 NM` (`~850–1,000 m`)** astern rather than rolling out early at `0.75–0.9 NM`.
5. **Stay on lineup & glideslope** in every segment (`X`, `IM`, `IC`, `AR`): keep average lateral offset within **`±2.5 m`** and altitude error between **`−20 ft` and `+25 ft`**.
6. **Catch the 3-wire** (`±6.1 m` of wire #3) with a firm, controlled no-flare sink rate between `sink_rate_float_fpm` and `sink_rate_hard_fpm`, within **`±6.0 m`** of deck centerline.

For land-based airfield pattern grading, see [Reading RSO Grading](/docs/procedures/airfield-operations/rso-grading) and [Airframe Grading Parameters](/docs/procedures/airfield-operations/rso-grading/airframes).
