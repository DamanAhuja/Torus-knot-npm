import { Scene, Mesh, TorusKnotGeometry, MeshNormalMaterial } from 'three';
export function makeScene(){ const s = new Scene(); const k = new Mesh(new TorusKnotGeometry(.7,.25,128,16), new MeshNormalMaterial()); s.add(k); return [s,k]; }
