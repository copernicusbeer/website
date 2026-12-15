import * as T from 'three';

/**
 * Release shared buffers, materials and textures once when the page unmounts.
 *
 * @param scene - The scene to clear.
 * @param renderer - The WebGL renderer for this page.
 * @returns Nothing.
 */
const disposeScene = (scene: T.Scene, renderer: T.WebGLRenderer) => {
  const resources = new Set<
    T.BufferGeometry | T.Material | T.Texture | T.InstancedMesh
  >();

  scene.traverse((node) => {
    if (!(node instanceof T.Mesh)) return;

    if (node instanceof T.InstancedMesh) resources.add(node);

    resources.add(node.geometry);
    const materials: T.Material[] = Array.isArray(node.material)
      ? node.material
      : [node.material];

    for (const material of materials) {
      resources.add(material);

      if (!(material instanceof T.ShaderMaterial)) continue;

      for (const uniform of Object.values(material.uniforms)) {
        if (uniform.value instanceof T.Texture) resources.add(uniform.value);
      }
    }
  });

  for (const resource of resources) resource.dispose();

  scene.clear();
  renderer.dispose();
};

export default disposeScene;
