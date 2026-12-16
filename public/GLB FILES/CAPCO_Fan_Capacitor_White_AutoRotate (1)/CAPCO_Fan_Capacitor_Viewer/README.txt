CAPCO FAN CAPACITOR — INTERACTIVE 3D VIEWER

FILES
- index.html: white-background Three.js viewer with smooth drag controls and auto-rotation enabled by default.
- product.glb: CAPCO fan capacitor model with CAPCO / CAPACITORS / Estd. in 1994 branding.

LOCAL TEST
1. Keep index.html and product.glb in the same folder.
2. Open Terminal in this folder.
3. Run: python3 -m http.server 8000
4. Open: http://localhost:8000/
5. Keep the Terminal window open while testing.

INTERACTION
- Drag: rotate the model with eased damping.
- Wheel / pinch: zoom.
- Auto-rotate starts enabled.
- After manual interaction, auto-rotation resumes after about 2.2 seconds.
- Use the Auto-rotate button to turn it off/on.
- Reset view restores the fitted camera position.

The viewer uses Three.js modules from jsDelivr, so an internet connection is required for the first load. The GLB is loaded locally from ./product.glb.
