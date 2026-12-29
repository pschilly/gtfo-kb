---
title: Default / Baseline Airframe Profile
nextjs:
  metadata:
    title: Default / Baseline Airframe Profile
    description: The baseline RSO and LSO recovery grading parameters applied to standard aircraft without dedicated custom profiles.
---

{% callout title="Universal Fallback Profile" type="note" %}
The `default.json` profile is automatically applied whenever an aircraft connects without a dedicated airframe profile.
{% /callout %}

## Profile Summary

The **Default Baseline** profile uses standard traffic pattern altitudes (`1,000–2,500 ft`, nominal `1,500 ft`), a `3.0°` final glideslope, a flared landing touchdown model, a `140 kt` target approach speed, and forbids straight-in approaches.

## Pattern Parameters & Tolerances (RSO)

| Parameter | Value | Description |
| :--- | :--- | :--- |
| **Straight-In Allowed** | `false` | Full overhead pattern required (`NO-PAT` if skipped). |
| **Pattern Altitude** | `1,000 – 2,500 ft` | Nominal `1,500 ft` AGL corridor. |
| **Downwind Alt Tolerance** | `±300 ft` | Allowable deviation on the latter half of downwind. |
| **Downwind Alt Max Std / Spread** | `75 ft` / `250 ft` | Stability limits along downwind. |
| **Upwind Alt Max Std / Spread** | `80 ft` / `250 ft` | Stability limits along upwind. |
| **Crosswind Alt Spread** | `500 ft` | Maximum altitude variation through crosswind. |
| **Base Balloon Tolerance** | `150 ft` | Maximum climb permitted during base turn. |
| **Downwind Spacing** | `0.7 – 2.0 NM` | Acceptable lateral displacement from runway. |
| **Max Turn Bank / G** | `60.0°` / `3.5 G` | Exceeding triggers `OB(T)` (−0.6) / High G (−0.4). |

## Final Approach & Touchdown (RSO)

| Parameter | Value | Description |
| :--- | :--- | :--- |
| **Final Glidepath Angle** | `3.0°` | Standard three-degree glideslope (`±80 ft` mean / `50 ft` RMS). |
| **Threshold Crossing Height** | `50 ft` | Target height crossing the threshold. |
| **Final Lineup Mean / RMS** | `15.0 m` / `30.0 m` | Lateral deviation from extended centerline. |
| **Final Speed Target / Std Dev** | `140.0 kt` / `≤ 15.0 kt` | Target approach speed and stability limit. |
| **Landing Flare Mode** | `flared_landing: true` | Float only penalized on `LONG` / `DEEP`; balloon `> +150 fpm`. |
| **Sink Rate Target / Float / Hard** | `−700` / `−100` / `−800 fpm` | Hard landing `HRL` is **−0.8 pts**. |
| **Touchdown Centerline Tol.** | `15.0 m` | Offset `> 15 m` triggers `OF(TD)` (−0.5 pts). |
| **TDZ Range** | `3.0% – 25.0%` | Target box (`> 40.0%` deep waveoff, capped at `1.0`). |

## Carrier Fallback Parameters (LSO)

| Parameter | Value |
| :--- | :--- |
| **Initial Alt / Speed** | `800 ft` / `350 kt` |
| **Break / Downwind Alt** | `600 ft` / `600 ft` |
| **90° / 45° Turn Alt** | `450 ft` / `360 ft` |
| **Groove Time Window** | `15.0 – 18.0 s` |
| **Tailhook Aft Offset** | `5.5 m` |

## Complete Configuration (`default.json`)

```json
{
  "aircraft_type": "default",
  "display_name": "Standard Aircraft",
  "flared_landing": true,
  "allow_straight_in": false,
  "pattern_alt_ft": 1500.0,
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
  "max_turn_bank_deg": 60.0,
  "max_turn_g": 3.5,
  "final_glidepath_deg": 3.0,
  "final_glidepath_tol_ft": 80.0,
  "threshold_crossing_height_ft": 50.0,
  "final_lineup_mean_tol_m": 15.0,
  "final_lineup_rms_tol_m": 30.0,
  "final_speed_target_kts": 140.0,
  "final_speed_max_std_kts": 15.0,
  "touchdown_centerline_tol_m": 15.0,
  "sink_rate_hard_fpm": -800.0,
  "sink_rate_float_fpm": -100.0,
  "sink_rate_target_fpm": -700.0,
  "tdz_min_pct": 3.0,
  "tdz_target_max_pct": 25.0,
  "tdz_long_max_pct": 40.0,
  "score_weights": {
    "downwind_max_pts": 1.0,
    "turn_max_pts": 1.0,
    "final_max_pts": 1.5,
    "touchdown_max_pts": 1.5
  },
  "tailhook_aft_m": 5.5,
  "initial_alt_ft": 800.0,
  "initial_speed_kts": 350.0,
  "break_alt_ft": 600.0,
  "downwind_alt_ft": 600.0,
  "turn_90_alt_ft": 450.0,
  "turn_45_alt_ft": 360.0,
  "groove_time_min_s": 15.0,
  "groove_time_max_s": 18.0
}
```
