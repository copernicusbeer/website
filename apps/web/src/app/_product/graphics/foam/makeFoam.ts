import * as T from 'three';
import { MarchingCubes } from 'three/addons/objects/MarchingCubes.js';

import foamFlow from './foamFlow';

const shader = {
  side: T.DoubleSide,

  vertexShader: `
 varying vec3 vNormalView,vPosition;
 void main(){
  vNormalView=normalize(normalMatrix*normal);
  vPosition=position*vec3(1.24,2.77,1.24)-vec3(0.,1.61,0.);
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 }`,
  fragmentShader: `
 varying vec3 vNormalView,vPosition;
 uniform float time;
 float hash(vec2 p){
   vec3 q=fract(vec3(p.xyx)*.1031);
   q+=dot(q,q.yzx+33.33);
   return fract((q.x+q.y)*q.z);
 }
 float bubbles(vec2 uv){
   vec2 cell=floor(uv);
   vec2 d=fract(uv)-.5+.32*(vec2(hash(cell),hash(cell+7.))-.5);
   float r=.12+.245*hash(cell+3.);
   float border=length(d)-r;
   float aa=clamp(fwidth(border),.02,.35);
   return (1.-smoothstep(-aa,aa,border))*(.32-d.y*1.6)+.28*(1.-smoothstep(0.,aa,abs(border)));
 }
 void main(){
   vec3 n=normalize(vNormalView);
   if(n.z<0.)n=-n;
   float light=dot(n,normalize(vec3(-.43,.72,.56)));
   float head=smoothstep(-2.8,.12,vPosition.y);
   float shade=clamp(.35+.32*light+.27*head+.12*n.z,.05,1.);
   vec3 c=mix(vec3(.63,.35,.105),vec3(1.,.995,.935),shade);
   vec2 uv=vPosition.xy+.14*vPosition.zy;
   uv.y+=.36*log(1.+time)*smoothstep(.0,.6,-vPosition.y);
   uv.x+=.018*sin(uv.y*13.+time);
   float textureDetail=.135*bubbles(uv*12.)+.09*bubbles(uv*33.)+.04*(hash(floor(uv*115.))-.5);
   c+=.023-textureDetail+.045*pow(max(0.,light),9.);
   gl_FragColor=vec4(c,1.);
 }`
};

/**
 * Form the foam surface from particles and guide the runoff along the glass.
 *
 * @param pivot - The bottle transform.
 * @param glassRadius - The outer radius at a depth below the lip.
 * @param resolution - Number of samples along each axis of the foam volume.
 * @returns An update function that takes elapsed time in seconds.
 */
const makeFoam = (
  pivot: T.Group,
  glassRadius: (depth: number) => number,
  resolution: number
) => {
  const material = new T.ShaderMaterial({
    ...shader,
    uniforms: { time: { value: 0 } }
  });

  const group = new T.Group();
  group.position.y = 3.79;
  pivot.add(group);
  const foam = new MarchingCubes(resolution, material, false, false, 24000);
  foam.isolation = 30;
  foam.scale.set(1.24, 2.77, 1.24);
  foam.position.y = -1.61;
  foam.frustumCulled = false;
  group.add(foam);
  const pearls = new T.InstancedMesh(
    new T.SphereGeometry(1, 8, 7),
    new T.MeshBasicMaterial({ color: 0xfff3d9 }),
    19
  );

  pearls.frustumCulled = false;
  group.add(pearls);
  const bead = new T.Object3D();
  const flow = foamFlow();
  let previous = 0;
  const clamp = (x: number) => Math.min(1, Math.max(0, x));

  const smooth = (x: number) => {
    const t = clamp(x);

    return t * t * (3 - 2 * t);
  };

  const deposit = (x: number, y: number, z: number, r: number) => {
    if (r < 0.012) return;

    foam.addBall(
      0.5 + x / 2.48,
      0.5 + (y + 1.61) / 5.54,
      0.5 + z / 2.48,
      72 * (r / 2.48) ** 2,
      35
    );
  };

  return (time: number) => {
    group.visible = time > 0;

    if (time === previous) return;

    previous = time;

    if (!group.visible) return;

    material.uniforms.time.value = time;
    foam.reset();
    const progress = clamp(1.12 * (1 - Math.exp(-time * 0.49)));
    const particles = flow(progress);
    const drain = smooth((time - 1.2) / 10);
    let n = 0;
    for (let i = 0; i < particles.length; i += 4) {
      let x = particles[i],
        y = particles[i + 1],
        z = particles[i + 2];

      const angle = Math.atan2(x, z);
      const outside = Math.hypot(x, z) > 0.32;
      const depth = outside ? Math.max(0, -y) : 0;
      const contact = smooth(depth / 0.42);
      const channel = angle < 0.22 ? -0.55 : 1.04;
      const focus = Math.exp(-((angle - channel) ** 2) / 0.23);
      let r = particles[i + 3] * 0.86;

      if (depth > 0) {
        const d = Math.min(3.96, depth * (0.83 + focus * 0.36 + drain * 0.4));
        const a =
          angle + (channel - angle) * contact * (0.53 + 0.28 * drain) * focus;

        const radial =
          glassRadius(d) + 0.022 + Math.max(0, Math.hypot(x, z) - 0.48) * 0.55;

        const blend = smooth(depth / 0.14);
        x += (Math.sin(a) * radial - x) * blend;
        z += (Math.cos(a) * radial - z) * blend;
        y = -d;
        r *= 1 - contact * (0.64 - 0.6 * focus);
        r *= 1 - smooth((time - 2) / (5 + focus * 8)) * 0.89;
      } else {
        const recede = smooth((time - 3) / 12);
        const edge = smooth((Math.hypot(x, z) - 0.2) / 0.4);
        const ripple =
          Math.sin(6 * x + time * 1.6) * Math.cos(5 * z - time * 0.9);

        y =
          y * (0.76 - 0.42 * drain) +
          (0.04 * ripple - 0.09 * edge) * progress -
          0.125 * recede;

        x *= 1 - 0.37 * recede;
        z *= 1 - 0.37 * recede;
        r *= 1 - 0.32 * recede;
      }

      deposit(x, y, z, r);
    }

    const run = (
      angle: number,
      delay: number,
      length: number,
      speed: number,
      width: number
    ) => {
      const t = time - delay;

      if (t <= 0) return;

      const tip = length * (1 - Math.exp(-t * speed));
      const tail = length * smooth((t - 3.9) / (8.7 + angle));
      const thin = smooth((t - 2.4) / 6);
      for (let d = tip; d > tail; d -= 0.039) {
        const a =
          angle +
          0.077 * Math.sin(3.65 * d + angle) +
          0.014 * Math.sin(9 * d - t);

        const front = Math.exp(-((tip - d) ** 2) / 0.009);
        const pulse = 0.5 + 0.5 * Math.cos(5 * d - 2.7 * t);
        const wobble =
          0.84 +
          0.12 * Math.sin(10 * d + angle) +
          0.09 * Math.sin(17 * d + angle * 2);

        const r =
          width *
          ((0.74 + 0.28 * pulse) * wobble * (1 - 0.65 * thin) +
            (0.31 + 0.32 * thin) * front) *
          smooth((d - tail) / 0.22);

        const radial = glassRadius(d) + r * 0.26;
        deposit(Math.sin(a) * radial, -d, Math.cos(a) * radial, r);
      }
    };

    run(-0.53, 1.19, 3.98, 0.3, 0.108);
    run(1.04, 1.64, 2.4, 0.23, 0.076);
    run(-1.36, 2.45, 1.13, 0.42, 0.061);

    for (const [a, start, from, to] of [
      [-0.58, 6.4, 3.12, 4.01],
      [1.02, 8.35, 1.92, 3.49],
      [-1.42, 10.6, 1.04, 2.95]
    ]) {
      const t = clamp((time - start) / 4.95);

      if (!t || t === 1) continue;

      const d = from + (to - from) * t * t;
      const r = 0.052 * smooth(t * 6) * smooth((1 - t) * 5);
      const radial = glassRadius(d) + r * 0.45;
      for (let j = 0; j < 5; j++) {
        const depth = d - j * 0.026;
        const distance = radial + glassRadius(depth) - glassRadius(d);
        deposit(
          Math.sin(a) * distance,
          -depth,
          Math.cos(a) * distance,
          r * (1 - 0.15 * j)
        );
      }
    }

    for (let i = 0; i < 19; i++) {
      const t = time - 0.1 - 0.012 * (i % 13);

      if (t <= 0 || t > 1.05) continue;

      const a = i * 2.4;
      const dist = 0.18 + t * (0.58 + 1.03 * Math.abs(Math.sin(i * 42)));
      const height =
        0.18 + t * (1.55 + 1.53 * Math.abs(Math.sin(i * 71.1)) - 4.6 * t);

      bead.position.set(Math.sin(a) * dist, height, Math.cos(a) * dist);
      const r =
        (0.009 + 0.021 * Math.sin(16 * i) ** 4) *
        Math.sin((Math.PI * t) / 1.05);

      bead.scale.set(r, r * (1 + 1.2 * t), r);
      bead.updateMatrix();
      pearls.setMatrixAt(n++, bead.matrix);
    }

    pearls.count = n;
    pearls.instanceMatrix.needsUpdate = true;
    foam.update();
  };
};

export default makeFoam;
