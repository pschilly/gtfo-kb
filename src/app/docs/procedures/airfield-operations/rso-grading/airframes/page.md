---
title: Airframe Grading Parameters
nextjs:
  metadata:
    title: Airframe Grading Parameters
    description: Complete airframe-specific RSO and LSO grading tolerances, pattern altitudes, break/turn altitudes, groove times, approach speeds, sink rates, and straight-in rules from gtfo-atc.
---

{% callout title="Synced to Live gtfo-atc Profiles" type="note" %}
Both the **RSO** (`rso.py`) and **LSO** (`lso.py`) daemons load airframe profiles directly from `gtfo-atc/aircraft_params/*.json`. The tables below reflect every currently configured profile in the live grader.
{% /callout %}

## Overview

Different airframes have distinct wing loadings, landing gear limits, and recovery profiles. Heavy-duty carrier gear (`flared_landing: false`) expects a firm, on-speed arrival with no flare, while flared land-based aircraft (`flared_landing: true`) cushion sink rate over the threshold.

{% quick-links %}
  {% quick-link title="Default / Baseline Profile" description="Universal fallback (140 kt, 1,000–2,500 ft, 60° bank, flared)." href="/docs/procedures/airfield-operations/rso-grading/airframes/default" icon="charter" /%}
  {% quick-link title="F-14 Tomcat Series" description="Carrier gear, 1.1–1.8 NM spacing, 90° bank, 132–134 kt, -1,250 fpm hard limit." href="/docs/procedures/airfield-operations/rso-grading/airframes/f-14" icon="lightbulb" /%}
  {% quick-link title="F-16C Viper" description="Flared touchdown, 75° max bank, 145 kt approach, -50 fpm float limit." href="/docs/procedures/airfield-operations/rso-grading/airframes/f-16" icon="lightbulb" /%}
  {% quick-link title="F/A-18C Hornet" description="Carrier gear, 1.0–1.8 NM spacing, 90° bank, 136 kt, -1,200 fpm hard limit." href="/docs/procedures/airfield-operations/rso-grading/airframes/fa-18" icon="lightbulb" /%}
  {% quick-link title="JF-17 Thunder" description="Flared touchdown, 2.5° glidepath, 90° max bank, -40 fpm float limit." href="/docs/procedures/airfield-operations/rso-grading/airframes/jf-17" icon="lightbulb" /%}
{% /quick-links %}

---

## RSO Airfield Parameters Master Matrix

All 14 JSON profiles currently loaded by `gtfo-atc/rso.py`:

| Aircraft Profile | Straight-In | Flared | Pattern Alt (ft) | Spacing (NM) | Max Bank / G | Glidepath | Lineup RMS | Final Target Spd | Sink Rate (Float / Hard fpm) |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **Default** (`default.json`) | No | Yes | 1,000–2,500 (nom 1,500) | 0.7–2.0 | 60° / 3.5 G | 3.0° | 30 m | 140 kt | −100 / −800 |
| **A-4E-C Skyhawk** | No | No | 1,000–2,500 (nom 1,500) | 0.9–1.5 | 45° / 3.0 G | 3.0° | 25 m | 125 kt | −150 / −1,100 |
| **AV-8B Harrier II** | No | No | 1,000–2,500 (nom 1,500) | 0.9–1.5 | 45° / 3.0 G | 3.0° | 25 m | 120 kt | −100 / −900 |
| **C-130J-30** | **Yes** | No | 1,000–2,500 (nom 1,500) | 0.7–2.0 | 60° / 2.0 G | 3.0° | 30 m | 145 kt | −100 / −500 |
| **F-100D Super Sabre** | No | Yes | 1,000–2,500 (nom 1,500) | 0.7–2.0 | 60° / 3.5 G | 3.0° | 30 m | 140 kt | −100 / −800 |
| **F-104G Starfighter** | No | Yes | 1,000–2,500 (nom 1,500) | 0.7–2.0 | 60° / 3.5 G | 3.0° | 30 m | 140 kt | −100 / −800 |
| **F-14A-135-GR** | No | No | 1,000–2,500 (nom 1,500) | 1.1–1.8 | 90° / 3.0 G | 3.0° | 25 m | 134 kt | −150 / −1,250 |
| **F-14B / F-14BU** | No | No | 1,000–2,500 (nom 1,500) | 1.1–1.8 | 90° / 3.0 G | 3.0° | 25 m | 132 kt | −150 / −1,250 |
| **F-16C Viper** | No | Yes | 1,000–2,500 (nom 2,500) | 0.7–2.0 | 75° / 3.5 G | 3.0° | 30 m | 145 kt | −50 / −800 |
| **F4U-1D Corsair** | No | Yes | 800–1,500 (nom 1,000) | 0.8–1.4 | 45° / 3.0 G | 3.0° | 25 m | 95 kt | −100 / −1,000 |
| **F/A-18C Hornet** | No | No | 1,000–2,500 (nom 1,500) | 1.0–1.8 | 90° / 3.0 G | 3.0° | 25 m | 136 kt | −150 / −1,200 |
| **JF-17 Thunder** | No | Yes | 1,000–2,500 (nom 2,500) | 0.7–2.0 | 90° / 3.5 G | **2.5°** | 30 m | *Dynamic (σ ≤ 15 kt)* | −40 / −800 |
| **Su-33 Flanker-D** | No | No | 1,000–2,500 (nom 1,500) | 1.0–1.8 | 45° / 3.0 G | 3.0° | 25 m | 130 kt | −150 / −1,200 |

### Shared RSO Tolerances (unless noted above)

- **Downwind Alt Tolerance**: `±300 ft` (`±250 ft` on **F4U-1D**)
- **Downwind Alt Max Std Dev**: `75 ft` (`150 ft` on **F-100D** & **F-104G**)
- **Downwind Alt Max Spread**: `250 ft`
- **Upwind Alt Max Std Dev**: `80 ft` (`150 ft` on **F-100D** & **F-104G**)
- **Upwind Alt Max Spread**: `250 ft`
- **Crosswind Alt Max Spread**: `500 ft`
- **Base Balloon Tolerance**: `150 ft`
- **Threshold Crossing Height (TCH)**: `50 ft`
- **Glidepath Tolerance / RMS**: `±80 ft` mean / `50 ft` RMS
- **Final Lineup Mean Tolerance**: `±15.0 m`
- **Final Speed Max Std Dev**: `15.0 kts`
- **Touchdown Centerline Tolerance**: `±15.0 m`
- **TDZ Range**: `3.0% – 25.0%` target (`> 40.0%` deep / waveoff)

---

## LSO Carrier Parameters Reference

Profiles in `gtfo-atc/aircraft_params/` that define carrier recovery targets (`lso.py`). **Straight-in approaches are never permitted on carriers** (`WO(NP)` = `0.0 pts`).

| Aircraft Profile | Initial Alt / Spd | Break Alt | Downwind Alt | 90° / 45° Turn Alt | Groove Time | Target Sink Rate | Tailhook Aft |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **Default** | 800 ft / 350 kt | 600 ft | 600 ft | 450 ft / 360 ft | 15–18 s | −700 fpm | 5.5 m |
| **F/A-18C Hornet** | 800 ft / 350 kt | 800 ft | 550 ft | 450 ft / 360 ft | 15–18 s | −700 fpm | 5.2 m |
| **F-14A-135-GR** | 800 ft / 350 kt | 800 ft | 550 ft | 450 ft / 360 ft | 15–18 s | −720 fpm | 9.5 m |
| **F-14B / F-14BU** | 800 ft / 350 kt | 800 ft | 550 ft | 450 ft / 360 ft | 15–18 s | −720 fpm | 9.5 m |
| **A-4E-C Skyhawk** | 800 ft / 300 kt | 600 ft | 600 ft | 450 ft / 360 ft | 15–18 s | −650 fpm | *default* |
| **AV-8B Harrier II** | 800 ft / 300 kt | 600 ft | 600 ft | 450 ft / 360 ft | 15–18 s | −600 fpm | *default* |
| **Su-33 Flanker-D** | 800 ft / 350 kt | 600 ft | 600 ft | 450 ft / 360 ft | 15–18 s | −700 fpm | *default* |
| **F4U-1D Corsair** | 800 ft / 200 kt | 600 ft | 600 ft | 400 ft / 300 ft | **12–18 s** | −500 fpm | *default* |

*(All carrier altitudes are above deck elevation. `F-100D` and `F-104G` also inherit the default carrier fields in JSON but are land-based fighters.)*

---

## Core Grading Differences Explained

### 1. Flared vs. Non-Flared Recovery (`flared_landing`)

- **Non-Flared (`flared_landing: false`)**: Used by naval airframes (`F-14`, `F/A-18C`, `A-4E-C`, `AV-8B`, `Su-33`) and **`C-130J-30`**.
  - **Float (`FLT`, −0.2 pts)**: Always triggers when sink rate is shallower than `sink_rate_float_fpm` (`−100` to `−150 fpm`).
  - **Hard Landing (`HRL`, −0.8 pts)**: Triggers when sink rate is steeper than `sink_rate_hard_fpm` (`−500 fpm` on `C-130J-30`, `−900 fpm` on `AV-8B`, `−1,100 fpm` on `A-4E-C`, `−1,200 fpm` on `F/A-18C`/`Su-33`, `−1,250 fpm` on `F-14`).
- **Flared (`flared_landing: true`)**: Used by `F-16C`, `JF-17`, `F-100D`, `F-104G`, `F4U-1D`, and `default`.
  - **Float (`FLT`, −0.2 pts)**: Only triggers if the aircraft lands **`LONG`** or **`DEEP`** (`> 25%` of runway) with a flat sink rate shallower than `sink_rate_float_fpm`.
  - **Balloon (`BLN`, −0.2 pts)**: Triggers if flare climbs `> +150 fpm` right before touchdown.
  - **Hard Landing (`HRL`, −0.8 pts)**: Triggers steeper than `−800 fpm` (`−1,000 fpm` on `F4U-1D`).

### 2. Straight-In Authorization (`allow_straight_in`)

- **`C-130J-30` (`true`)**: Straight-in approaches are tagged **`[STR]`** and Final + Touchdown are re-weighted to the full `5.0` scale.
- **All other airframes (`false`)**: Straight-in approaches on RSO are tagged **`NO-PAT`** (forfeiting the `2.0` Downwind + Turn points). On LSO carrier passes, straight-ins are forced **`WO` (`0.0 pts`, `WO(NP)`)**.

### 3. Special Airframe Allowances

- **`F-100D` & `F-104G`**: Relaxed downwind/upwind altitude standard deviation limit (`150 ft` vs `75/80 ft`).
- **`JF-17`**: Shallower **`2.5°`** final glidepath, **`90°`** max turn bank, and **`−40 fpm`** float threshold.
- **`F4U-1D`**: Lower pattern altitude corridor (`800 – 1,500 ft`), `±250 ft` downwind tolerance, `95 kt` target speed, `400/300 ft` carrier turn altitudes, and `12–18 s` groove time window.

---

## RSO Scoring System Weight Distribution

Across all airframes, RSO distributes the `5.0` maximum points across four phases:

| Phase | Max Points | Monitored Parameters |
| :--- | :---: | :--- |
| **Downwind & Pattern Legs** | **1.0 pt** | Altitude corridor, stability (std dev & spread), lateral spacing. |
| **Turn Dynamics** | **1.0 pt** | Bank angle limit (`45°–90°`), G load (`≤ 2.0–3.5 G`), crosswind spread, base ballooning. |
| **Final Approach** | **1.5 pts** | Glideslope (`3.0°` / `2.5°`), centerline lineup, wander, speed stability, TCH (`50 ft`). |
| **Touchdown** | **1.5 pts** | TDZ longitudinal position (`3%–25%`), centerline offset (`≤ 15 m`), sink rate, bounces. |
| **Total Possible** | **5.0 pts** | Mapped to `_OK_`, `OK`, `(OK)`, `--`, `WO`, `C`. |
