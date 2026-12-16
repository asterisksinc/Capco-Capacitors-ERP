CAPCO 3D LAB — SUBMERSIBLE PANEL CAPACITOR

FILES
- index.html: white-background interactive Three.js viewer
- CAPCO_Submersible_Panel_Capacitor_Refined.glb: self-contained 3D model and embedded textures
- CAPCO_Submersible_Label.png: source label artwork (reference copy)

LOCAL TESTING (macOS)
1. Keep index.html and the GLB in the same folder.
2. Open Terminal in this folder.
3. Run: python3 -m http.server 8000
4. Visit: http://localhost:8000/
5. Keep the terminal process running while testing.

INTERACTION
- Idle: subtle automatic 360-degree rotation.
- Mouse drag / one-finger touch: rotate the product; idle rotation pauses during interaction.
- On release: rotation smoothly resumes after a short 1.1-second pause.
- Mouse wheel / pinch: zoom.
- Reset view: restore the initial camera target.
- Auto-rotate button: enable or disable idle rotation.

IMPORTANT
The white background and interaction are viewer behaviour, not features stored inside GLB. The GLB remains background-independent and can be reused in other viewers. The viewer imports Three.js modules from jsDelivr, so internet access is required when loading the page.

The model is based on a single product photograph. Dimensions and hidden construction are estimates. The GLB has been checked for valid glTF 2.0 structure and embedded image data; actual browser/device rendering must still be tested in the deployment environment.
