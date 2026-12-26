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

## Português do Brasil: Validar STLs Estanques (2-Manifold) antes do Fatiador ou CNC

Conversores simples fecham a base do relevo com apenas 2 triângulos grandes, gerando centenas de **T-junctions (arestas abertas)**, buracos ou faces invertidas que disparam o aviso *Fix Model / Non-Manifold* no **Bambu Studio**, **UltiMaker Cura**, **PrusaSlicer**, **Estlcam** e **Vectric Aspire**.

Execute `node check-stl.mjs seu-modelo.stl` para auditar localmente qualquer arquivo STL binário (`openEdges === 0`, `nonManifoldEdges === 0`, `orientationMismatches === 0` e `dimensionsMm`).

### Ferramentas Gratuitas no Navegador com 0 Arestas Abertas (100% Local · 0 Upload)
- **[Transformar Imagem em STL Grátis (PNG/JPG para STL 2-Manifold)](https://aidepthmap.com/pt-BR/depth-map-to-stl?utm_source=github.com)**
- **[Litofania 3D Online Grátis (Base Z = 0, Prévia LED 2700K–6500K)](https://aidepthmap.com/pt-BR/lithophane-maker?utm_source=github.com)**
- **[Verificador PNG 16-Bit Real (IHDR + IDAT) e Conversor Anti-Banding](https://aidepthmap.com/pt-BR/16-bit-depth-map-generator?utm_source=github.com)**
- **[Transformar Imagem em 3D e Baixo-Relevo IA até 4K](https://aidepthmap.com/pt-BR/3d-relief-generator?utm_source=github.com)**
