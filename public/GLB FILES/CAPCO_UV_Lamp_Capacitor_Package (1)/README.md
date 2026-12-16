# CAPCO 3D LAB — UV Lamp Capacitor

## Included
- `CAPCO_UV_Lamp_Capacitor.glb` — self-contained textured 3D model.
- `index.html` — interactive browser viewer with drag rotation, zoom, and subtle auto-rotation.
- `CAPCO_UV_Lamp_Capacitor_Preview.png` — rendered preview.
- `front_label.png`, `top_label.png` — label artwork crops from the supplied reference image.

## Dimensional research
CAPCO's official UV Lamp Capacitor product page specifies an aluminium / box-type container, ratings as per specification, dry/oil (AL) encapsulation, 2/3/4/5 terminals, up to 4000 VAC, and 50/60 Hz. It does not publish a fixed enclosure size; customization is listed as per specification.

Comparable UV capacitor dimensional tables from SVELL list several configurations, including 145 × 100 × 180 mm, 200 × 100 × 180 mm, 260 × 120 × 170 mm, and 280 × 130 × 180 mm. These are other manufacturer's examples and are not CAPCO-specific dimensions.

## Dimensions used in this reconstruction
**Estimated overall envelope (including mounting ears): 280 mm wide × 130 mm deep × 300 mm high.**
- Main enclosure width: approximately 222 mm.
- Overall width includes projecting mounting ears.
- Depth and height are proportional estimates from the supplied front photograph.
- These are visualization dimensions only, not verified CAPCO manufacturing dimensions.

## Reconstruction
The reference depicts a pale cream/yellow rectangular electrical enclosure with a two-level folded-metal housing, upper vent perforations, side mounting ears, lower mounting tabs, front louvers, a front CAPCO rating label and a top manufacturer label.

The model contains separately named geometry for the enclosure, lid, mounting ears, screw details, vents/louvers, and printed label planes. The visible front and top label artwork is taken from the supplied photograph.

## Assumptions and limitations
- No manufacturer dimensioned drawing or product-specific model number was supplied.
- Rear wiring, internal electrical components, hidden fasteners, and exact enclosure construction are not visible and have not been invented.
- Small label text is limited by source image resolution.
- This is an exterior visual reconstruction, not a manufacturing CAD drawing or certified electrical design.

## Interactive viewer
Keep `index.html` and `CAPCO_UV_Lamp_Capacitor.glb` in the same folder and serve them over HTTPS or localhost. The viewer uses Google's `<model-viewer>` web component from a CDN. Drag to orbit, scroll/pinch to zoom; auto-rotation pauses during user interaction and resumes afterward.
