---
title: JF-17 Thunder Grading Parameters
nextjs:
  metadata:
    title: JF-17 Thunder Grading Parameters
    description: RSO recovery grading parameters, pattern profiles, and touchdown criteria for the JF-17 Thunder.
---

{% callout title="Shallower 2.5° Glidepath & Flared Profile" type="note" %}
The JF-17 Thunder is configured with a shallower **`2.5°`** final glidepath, a **flared** landing touchdown profile (`flared_landing: true`), **`90.0°`** max turn bank, and a **`−40 fpm`** float sink rate limit. Straight-in approaches are **not allowed**.
{% /callout %}

## Supported Airframes

- `JF-17` — Deka Ironwork Simulations JF-17 Thunder (`JF17.json`)

## Key Parameters & Tolerances

| Parameter | Value | Description |
| :--- | :--- | :--- |
| **Straight-In Allowed** | `false` | Full overhead pattern required (`NO-PAT` if skipped). |
| **Pattern Altitude Range** | `1,000 – 2,500 ft` | Nominal `2,500 ft` AGL corridor (`±300 ft` tolerance). |
| **Downwind Alt Max Std / Spread** | `75 ft` / `250 ft` | Stability limits along downwind. |
| **Downwind Spacing** | `0.7 – 2.0 NM` | Standard pattern lateral corridor. |
| **Max Bank Angle / G** | `90.0°` / `3.5 G` | Full tactical break bank limit. |
| **Final Glidepath Angle** | **`2.5°`** | Shallower nominal glideslope (`±80 ft` mean / `50 ft` RMS). |
| **Final Lineup Mean / RMS** | `15.0 m` / `30.0 m` | Lateral deviation from extended centerline. |
| **Target Approach Speed** | *Dynamic* | Evaluated on speed consistency (`σ ≤ 15.0 kt`). |
| **Hard Touchdown Limit** | `−800 ft/min` | Triggers `HRL` (−0.8 pts). |
| **Float Touchdown Limit** | **`> −40 ft/min`** | Penalized (`FLT`, −0.2 pts) when landing `LONG` / `DEEP`. |
| **Touchdown Zone Target** | `3.0% – 25.0%` | Deep waveoff past `40.0%`. |
| **Touchdown Lineup Tolerance** | `15.0 m` | Lateral centerline offset limit. |

## Complete Configuration (`JF17.json`)

```json
{
  "aircraft_type": "JF-17",
  "display_name": "JF-17 Thunder",
  "flared_landing": true,
  "allow_straight_in": false,
  "pattern_alt_ft": 2500.0,
  "pattern_alt_min_ft": 1000.0,
  "pattern_alt_max_ft": 2500.0,
  "downwind_alt_tol_ft": 300.0,
  "downwind_alt_max_std_ft": 75.0,
  "downwind_alt_max_spread_ft": 250.0,
  "upwind_alt_max_std_ft": 80.0,
  "upwind_alt_max_spread_ft": 250.0,
  "crosswind_alt_max_spread_ft": 500.0,
  "base_alt_balloon_tol_ft": 150.0,
  "final_glidepath_rms_tol_ft": 50.0,
  "downwind_spacing_min_nm": 0.7,
  "downwind_spacing_max_nm": 2.0,
  "max_turn_bank_deg": 90.0,
  "max_turn_g": 3.5,
  "final_glidepath_deg": 2.5,
  "final_glidepath_tol_ft": 80.0,
  "threshold_crossing_height_ft": 50.0,
  "final_lineup_mean_tol_m": 15.0,
  "final_lineup_rms_tol_m": 30.0,
  "final_speed_target_kts": null,
  "final_speed_max_std_kts": 15.0,
  "touchdown_centerline_tol_m": 15.0,
  "sink_rate_hard_fpm": -800.0,
  "sink_rate_float_fpm": -40.0,
  "tdz_min_pct": 3.0,
  "tdz_target_max_pct": 25.0,
  "tdz_long_max_pct": 40.0,
  "score_weights": {
    "downwind_max_pts": 1.0,
    "turn_max_pts": 1.0,
    "final_max_pts": 1.5,
    "touchdown_max_pts": 1.5
  }
}
```
