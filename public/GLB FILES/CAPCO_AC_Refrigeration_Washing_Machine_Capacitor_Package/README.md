# CAPCO 3D Lab — A.C / Refrigeration / Washing Machine Capacitor

## Files
- `CAPCO_AC_Refrigeration_Washing_Machine_Capacitor.glb` — self-contained GLB 2.0 model.
- `CAPCO_AC_Capacitor_Label_Texture.jpg` — source-derived label texture used in the model (also embedded in GLB).
- `index.html` — optional white-background Three.js viewer with auto-rotation and interaction pause/resume.

## Model notes
- Approximate proportions reconstructed from a single reference photograph; no manufacturer dimensions were supplied.
- Aluminium cylindrical can and rolled top rim.
- Two separate black terminal insulator clusters.
- Four stamped flat blade terminals total (two per cluster), each modeled with a punched through-hole.
- Silver metallic terminal finish.
- Label texture is cropped from the supplied product photograph. It preserves the visible CAPCO marking and printed text; it is not a separately supplied flat label artwork.

## Research context
TDK/EPCOS motor-run capacitor documentation describes metallized polypropylene film construction, aluminium cans/plastic tops, resin filling, and double/quadruple Faston terminal options on certain dual motor-capacitor series. The photographed two-cluster/four-blade arrangement is consistent with this general terminal family, but the exact electrical configuration and internal construction of this CAPCO SKU are not confirmed by the photograph alone.

## Run viewer locally
From this folder:
```bash
python3 -m http.server 8000
```
Open `http://localhost:8000/`. Keep the GLB and `index.html` in the same folder. Internet access is required for the Three.js CDN imports.

## Validation
The exported GLB was independently re-imported with 17 geometry objects and bounds checked. Browser rendering and device interaction have not been tested in this environment.
