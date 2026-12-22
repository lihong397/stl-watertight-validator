#!/usr/bin/env node
// Zero-dependency Binary STL 2-Manifold Watertightness Validator
// Checks open boundary edges, non-manifold edges, T-junctions & bounding box.
// MIT License — Maintained by Depthva (https://aidepthmap.com/depth-map-to-stl?utm_source=github.com)

import { readFileSync } from 'node:fs';

const filePath = process.argv[2];
if (!filePath) {
  console.error('Usage: node check-stl.mjs <model.stl>');
  process.exit(1);
}

const buf = readFileSync(filePath);
if (buf.byteLength < 84) {
  console.error('Error: File too small to be a valid binary STL.');
  process.exit(1);
}

const view = new DataView(buf.buffer, buf.byteOffset, buf.byteLength);
const triCount = view.getUint32(80, true);
const expectedBytes = 84 + triCount * 50;
if (buf.byteLength !== expectedBytes) {
  console.error(`Error: Byte length mismatch (got ${buf.byteLength}, expected ${expectedBytes}). ASCII STL is not supported.`);
  process.exit(1);
}

const undirected = new Map();
const directed = new Map();
let minX = Infinity, minY = Infinity, minZ = Infinity;
let maxX = -Infinity, maxY = -Infinity, maxZ = -Infinity;

const vKey = (x, y, z) => `${Math.round(x * 1e4)},${Math.round(y * 1e4)},${Math.round(z * 1e4)}`;

for (let i = 0; i < triCount; i++) {
  const off = 84 + i * 50 + 12;
  const pts = [];
  for (let k = 0; k < 3; k++) {
    const x = view.getFloat32(off + k * 12, true);
    const y = view.getFloat32(off + k * 12 + 4, true);
    const z = view.getFloat32(off + k * 12 + 8, true);
    if (x < minX) minX = x; if (x > maxX) maxX = x;
    if (y < minY) minY = y; if (y > maxY) maxY = y;
    if (z < minZ) minZ = z; if (z > maxZ) maxZ = z;
    pts.push(vKey(x, y, z));
  }
  for (const [a, b] of [[pts[0], pts[1]], [pts[1], pts[2]], [pts[2], pts[0]]]) {
    const und = a < b ? `${a}|${b}` : `${b}|${a}`;
    undirected.set(und, (undirected.get(und) || 0) + 1);
    const dir = `${a}->${b}`;
    directed.set(dir, (directed.get(dir) || 0) + 1);
  }
}

let openEdges = 0;
let nonManifoldEdges = 0;
let orientationMismatches = 0;

for (const count of undirected.values()) {
  if (count === 1) openEdges++;
  else if (count > 2) nonManifoldEdges++;
}
for (const [edge, count] of directed.entries()) {
  const [a, b] = edge.split('->');
  if (count > 1 || (directed.get(`${b}->${a}`) || 0) !== count) orientationMismatches++;
}

const isWatertight = openEdges === 0 && nonManifoldEdges === 0 && orientationMismatches === 0;
console.log(JSON.stringify({
  file: filePath,
  triangles: triCount,
  dimensionsMm: {
    x: Number((maxX - minX).toFixed(2)),
    y: Number((maxY - minY).toFixed(2)),
    z: Number((maxZ - minZ).toFixed(2)),
  },
  openEdges,
  nonManifoldEdges,
  orientationMismatches,
  watertight2Manifold: isWatertight,
}, null, 2));
process.exit(isWatertight ? 0 : 2);
