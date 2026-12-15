import * as T from 'three';

/**
 * Wrap the printed label around the bottle with a gap at the seam.
 *
 * @param printMaterial - The label material.
 * @returns The label and paper edges.
 */
const sleeve = (printMaterial: T.ShaderMaterial) => {
  const start = (46 * Math.PI) / 1152;
  const geometry = new T.LatheGeometry(
    [
      new T.Vector2(0.988, 0.656),
      new T.Vector2(0.997, 0.656),
      new T.Vector2(0.997, 3.56),
      new T.Vector2(0.988, 3.56)
    ],
    192,
    start,
    2 * Math.PI - 2 * start
  );

  const mesh = new T.Mesh(geometry, printMaterial);
  const edgeMaterial = new T.MeshBasicMaterial({
    color: 0xb39c77,
    side: T.DoubleSide
  });

  for (const a of [-start, start]) {
    const edge = new T.Mesh(new T.PlaneGeometry(0.008, 2.904), edgeMaterial);
    edge.position.set(0.993 * Math.sin(a), 2.108, 0.993 * Math.cos(a));
    edge.rotation.y = a + Math.PI / 2;
    mesh.add(edge);
  }

  return mesh;
};

export default sleeve;
