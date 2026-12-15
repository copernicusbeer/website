import * as T from 'three';

import radius from './radius';
import seededRandom from './seededRandom';

/**
 * Place water droplets along the surface of the glass.
 *
 * @returns The droplets and the function that moves them.
 */
const condensation = () => {
  const random = seededRandom(2982);
  const water = new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    vertexShader: `
 varying vec3 n;
 varying float y;
 void main(){
 n=normalMatrix*mat3(instanceMatrix)*normal;
 vec4 point=instanceMatrix*vec4(position,1.);
 y=point.y;
 gl_Position=projectionMatrix*modelViewMatrix*point;
 }`,
    fragmentShader: `
 varying vec3 n; varying float y;
 void main(){
 vec3 N=normalize(n);
 float hilite=pow(max(0.,dot(N,normalize(vec3(-.45,.68,.62)))),30.);
 float caustic=pow(max(0.,dot(N,normalize(vec3(.2,-.81,.55)))),7.);
 float rim=pow(1.-max(0.,N.z),3.);
 float a=.22+.4*rim+.28*max(0.,N.y)+hilite+caustic;
 if(y<3.56&&y>.656)a*=.32;
 gl_FragColor=vec4(vec3(.065,.022,.005)+vec3(.68,.55,.37)*caustic+hilite*.78+rim*.085,min(1.,a));
 }`
  });

  const geometry = new T.SphereGeometry(1, 9, 6);
  const drops = new T.InstancedMesh(geometry, water, 1610);
  const obj = new T.Object3D();
  let i = 0;
  while (i < drops.count) {
    const y = 0.18 + random() * 6.89,
      theta = random() * Math.PI * 2;

    if (
      y < 3.56 &&
      y > 0.656 &&
      Math.abs(theta - Math.PI) < 3.01 &&
      random() < 0.82
    )
      continue;

    const density =
      0.65 +
      0.23 * Math.sin(theta * 8 + y * 4) +
      0.12 * Math.cos(y * 7 - theta * 2);

    if (random() > density) continue;

    const size = 0.006 + (y > 3.56 && y < 4.65 ? 0.029 : 0.056) * random() ** 4;
    const r = radius(y) + size * 0.1 + (y > 0.656 && y < 3.56 ? 0.007 : 0);
    obj.position.set(r * Math.sin(theta), y, r * Math.cos(theta));
    obj.rotation.set(
      -Math.atan((radius(y + 0.005) - radius(y - 0.005)) * 100),
      theta,
      0,
      'YXZ'
    );

    obj.scale.set(
      size,
      size * (1 + random() ** 4 * (size > 0.031 ? 1.95 : 0.48)),
      size * 0.74
    );

    obj.updateMatrix();
    drops.setMatrixAt(i++, obj.matrix);
  }

  const moving = new T.InstancedMesh(drops.geometry, water, 7);
  drops.add(moving);

  const slide = (turn: number) => {
    for (let j = 0; j < moving.count; j++) {
      const a = j * 2.4;
      const y = 6.85 - (j % 3) * 0.51 + turn * (0.065 + 0.009 * j);
      const r = radius(y) + 0.007;
      obj.position.set(r * Math.sin(a), y, r * Math.cos(a));
      obj.rotation.set(
        -Math.atan((radius(y + 0.005) - radius(y - 0.005)) * 100),
        a,
        0,
        'YXZ'
      );

      obj.scale.set(0.045, 0.085 + 0.025 * Math.cos(turn + j), 0.038);
      obj.updateMatrix();
      moving.setMatrixAt(j, obj.matrix);
    }

    moving.instanceMatrix.needsUpdate = true;
  };

  return { drops, slide };
};

export default condensation;
