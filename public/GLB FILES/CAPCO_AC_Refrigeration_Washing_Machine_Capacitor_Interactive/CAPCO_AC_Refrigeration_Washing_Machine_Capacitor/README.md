# CAPCO — A.C / Refrigeration / Washing Machine Capacitor

## Package contents
- `CAPCO_AC_Refrigeration_Washing_Machine_Capacitor.glb` — self-contained glTF 2.0 model with embedded materials/textures.
- `index.html` — responsive Three.js product viewer.
- `CAPCO_AC_Capacitor_Label_Texture.jpg` — source label texture used by the model.

## Viewer behaviour
- Pure white viewer background (the background is not baked into the GLB).
- Subtle automatic rotation while idle.
- Pointer/touch drag controls orbit the camera around the product; automatic rotation stops during active interaction.
- After release, automatic rotation smoothly accelerates back in after a short pause.
- Mouse-wheel and pinch zoom; reset-view and auto-rotation toggle.
- Responsive resizing and reduced rendering activity while the browser tab is hidden.

## Run locally
Keep `index.html` and the `.glb` in the same directory. From that directory run:

```bash
python3 -m http.server 8000
```

Open `http://localhost:8000/`.

Do not open `index.html` directly with a `file://` URL. ES modules and model loading require an HTTP/HTTPS origin.

## Deploy
Upload `index.html` and the `.glb` to the same HTTPS directory or configure the GLB URL in `index.html`. The hosting server should serve `.glb` as `model/gltf-binary` and permit the page origin to fetch it (CORS when hosted on a different origin).

## Notes
The GLB is background-independent. The white background and interaction behaviour are supplied by the HTML viewer. The viewer imports Three.js 0.160.0 modules from jsDelivr, so the browser needs network access to that CDN unless those modules are self-hosted.
