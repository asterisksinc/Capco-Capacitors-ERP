# CAPCO Submersible Panel Capacitor — Refined Model

## Refinement
- Replaced the earlier terminal frame/rim approximations with two individually modeled stamped-metal blade terminals.
- Each blade has clipped upper corners and a genuine through-hole.
- Added a tin-plated steel PBR appearance (metallic, controlled roughness).
- Preserved the existing white cylindrical housing, cap, terminal insulating bases, curved CAPCO label and embedded texture.

## Terminal construction and uncertainty
The supplied photograph visibly shows two flat metal blade terminals with circular holes and separate white insulating bases. The revised geometry represents those visible features as solid sheet-metal tabs with actual openings. Blade width, thickness, exposed height and hole diameter are proportional estimates from the single photograph, not verified manufacturer dimensions. The precise alloy, plating, tab standard and hole size are not legible in the reference and are not asserted as specifications.

## Submersible capacitor context
Manufacturer literature for submersible-pump capacitors commonly describes metallized polypropylene film, plastic/polypropylene cases and dry polyurethane resin encapsulation. Terminal options vary by series and include wire-with-sleeve and Faston variants; this model follows the two blade terminals visible in the supplied CAPCO photograph rather than assuming a universal submersible terminal design.

## Files
- `CAPCO_Submersible_Panel_Capacitor_Refined.glb`: self-contained glTF 2.0 model with embedded textures.
- `CAPCO_Submersible_Label.png`: extracted label artwork from the supplied reference.

## Validation
Exported and independently re-imported with trimesh. The two terminal blade meshes and GLB scene structure were verified. Browser rendering and exact manufacturer dimensions have not been independently verified.
