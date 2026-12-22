# stl-watertight-validator

Zero-dependency Node.js CLI to verify whether any binary `.STL` file is **truly watertight (2-Manifold)**: `0 open edges`, `0 non-manifold edges`, and `0 orientation mismatches` — catching silent bottom-cap T-junctions before slicing in **Bambu Studio**, **UltiMaker Cura**, **PrusaSlicer**, **Estlcam**, or **Vectric Aspire/VCarve**.

## Quick Start

```bash
node check-stl.mjs ./your-relief.stl
```

### Example Output
```json
{
  "file": "./your-relief.stl",
  "triangles": 98550,
  "dimensionsMm": { "x": 120, "y": 120, "z": 10 },
  "openEdges": 0,
  "nonManifoldEdges": 0,
  "orientationMismatches": 0,
  "watertight2Manifold": true
}
```

## Deutsch: Wasserdichte 2-Manifold-STLs vor dem 3D-Druck & CNC-Fräsen prüfen

Viele Online-Konverter schließen die Bodenplatte einer Höhenkarte nur mit 2 großen Dreiecken – dadurch entstehen hunderte **T-Junctions (offene Kanten)** und Fehlermeldungen (*Non-Manifold Edges*) in **Bambu Studio**, **UltiMaker Cura**, **PrusaSlicer**, **Estlcam** oder **Vectric**.

Mit `node check-stl.mjs datei.stl` prüfen Sie jede Binär-STL in Sekunden lokal auf:
- **Offene Kanten (`openEdges === 0`)**
- **Nicht-mannigfaltige Kanten (`nonManifoldEdges === 0`)**
- **Wicklungsfehler (`orientationMismatches === 0`)**
- **Exakte Millimeter-Abmessungen (`dimensionsMm`)**

### Kostenlose Browser-Tools mit garantiert 0 offenen Kanten (100 % lokal, DSGVO-freundlich)
- **[Bild in STL umwandeln kostenlos (Deutsch)](https://aidepthmap.com/de/depth-map-to-stl?utm_source=github.com)** · [English](https://aidepthmap.com/depth-map-to-stl?utm_source=github.com)
- **[Kostenloser 3D Lithophan-Generator (Deutsch)](https://aidepthmap.com/de/lithophane-maker?utm_source=github.com)** · [English](https://aidepthmap.com/lithophane-maker?utm_source=github.com)
- **[Lithophan Slicer-Einstellungen: Bambu Studio, Cura & PrusaSlicer](https://aidepthmap.com/de/blog/lithophane-slicer-settings-bambu-cura-prusa?utm_source=github.com)**
- **[CNC 3D-Relief fräsen: Vectric Aspire, VCarve & Estlcam](https://aidepthmap.com/de/blog/cnc-bas-relief-depth-map-guide?utm_source=github.com)**

## License
MIT
