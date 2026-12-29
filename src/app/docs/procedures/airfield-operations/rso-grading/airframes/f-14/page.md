---
title: F-14 Tomcat Grading Parameters
nextjs:
  metadata:
    title: F-14 Tomcat Grading Parameters
    description: RSO and LSO recovery grading parameters, pattern profiles, and touchdown criteria for the F-14A, F-14B, and F-14BU Tomcat.
---

{% callout title="Carrier Landing Gear Profile" type="note" %}
The F-14 Tomcat is configured with carrier-style **no-flare** touchdown evaluation (`flared_landing: false`). Fly on-speed directly down the glideslope (`3.0°` airfield / `3.5°` carrier) without floating. Straight-in approaches are **not allowed**.
{% /callout %}

## Supported Airframes

- `F-14A-135-GR` — Target final speed **`134.0 kt`**
- `F-14B` — Target final speed **`132.0 kt`**
- `F-14BU` — Target final speed **`132.0 kt`**

## Key Parameters & Tolerances

| Parameter | RSO (Airfield) | LSO (Carrier) |
| :--- | :--- | :--- |
| **Straight-In Allowed** | `false` (`NO-PAT`) | `false` (`WO(NP)` = `0.0`) |
| **Pattern Altitude** | `1,000 – 2,500 ft` (nom `1,500 ft`) | Initial `800 ft`, Break `800 ft`, DW `550 ft` |
| **Turn Altitudes** | — | 90°: `450 ft` / 45°: `360 ft` |
| **Initial Speed** | — | `350 kt` |
| **Downwind Spacing** | `1.1 – 1.8 NM` | — |
| **Groove Time Window** | — | `15.0 – 18.0 s` |
| **Max Bank / G** | `90.0°` / `3.0 G` | `90.0°` / `3.0 G` |
| **Final Glidepath** | `3.0°` (`±80 ft` mean / `50 ft` RMS) | Deck datum (`3.5°` CVN) |
| **Final Lineup Mean / RMS** | `15.0 m` / `25.0 m` | Segment avg `±2.5 m` (drastic `±6.0 m`) |
| **Target Approach Speed** | `134 kt` (F-14A) / `132 kt` (F-14B/BU) | Same |
| **Sink Rate Target / Float / Hard** | `−720` / `−150` / `−1,250 fpm` | `−720` / `−150` / `−1,250 fpm` |
| **Touchdown Centerline Tol.** | `15.0 m` | `6.0 m` |
| **Tailhook Aft Offset** | — | `9.5 m` |

## Complete Configuration (`F-14B.json`)

```json
{
  "aircraft_type": "F-14B",
  "display_name": "F-14B Tomcat",
  "flared_landing": false,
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
  "downwind_spacing_min_nm": 1.1,
  "downwind_spacing_max_nm": 1.8,
  "max_turn_bank_deg": 90.0,
  "max_turn_g": 3.0,
  "final_glidepath_deg": 3.0,
  "final_glidepath_tol_ft": 80.0,
  "threshold_crossing_height_ft": 50.0,
  "final_lineup_mean_tol_m": 15.0,
  "final_lineup_rms_tol_m": 25.0,
  "final_speed_target_kts": 132.0,
  "final_speed_max_std_kts": 15.0,
  "touchdown_centerline_tol_m": 15.0,
  "sink_rate_hard_fpm": -1250.0,
  "sink_rate_float_fpm": -150.0,
  "tdz_min_pct": 3.0,
  "tdz_target_max_pct": 25.0,
  "tdz_long_max_pct": 40.0,
  "score_weights": {
    "downwind_max_pts": 1.0,
    "turn_max_pts": 1.0,
    "final_max_pts": 1.5,
    "touchdown_max_pts": 1.5
  },
  "tailhook_aft_m": 9.5,
  "initial_alt_ft": 800.0,
  "initial_speed_kts": 350.0,
  "break_alt_ft": 800.0,
  "downwind_alt_ft": 550.0,
  "turn_90_alt_ft": 450.0,
  "turn_45_alt_ft": 360.0,
  "groove_time_min_s": 15.0,
  "groove_time_max_s": 18.0,
  "sink_rate_target_fpm": -720.0
}
```
