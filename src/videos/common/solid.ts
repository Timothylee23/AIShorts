// Extruded shape with its front and back faces: ExtrudeGeometry without a bevel only returns the side walls here.
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
export const solid = (s: THREE.Shape, depth: number) => {
  const front = new THREE.ShapeGeometry(s).toNonIndexed(), back = front.clone().rotateY(Math.PI).scale(-1, 1, 1);
  const p = back.attributes.position, swap = new THREE.Vector3(), c = new THREE.Vector3();
  for (let i = 0; i < p.count; i += 3) { swap.fromBufferAttribute(p, i + 1); c.fromBufferAttribute(p, i + 2); p.setXYZ(i + 1, c.x, c.y, c.z); p.setXYZ(i + 2, swap.x, swap.y, swap.z); }
  back.computeVertexNormals();
  const side = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: false }); side.clearGroups();
  return mergeGeometries([side, front.translate(0, 0, depth), back], false);
};
