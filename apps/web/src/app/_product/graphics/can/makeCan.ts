import * as T from 'three';

import labelWhite from '@/app/_product/graphics/label/labelWhite';
import seededRandom from '@/app/_product/graphics/seededRandom';

import makeWrap from './makeWrap';

const vertexShader = `
varying vec3 N,P;
varying vec2 coords;
void main(){
 N=normalMatrix*normal;
 P=position;
 coords=uv;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`;

const fragmentShader = `
varying vec3 N,P;
varying vec2 coords;
uniform sampler2D ink;
uniform float metal;
float band(float x,float width){return exp(-x*x/(width*width));}
void main(){
 vec3 n=normalize(N);
 float h=P.y;
 float x=n.x;
 vec3 refl=reflect(vec3(0.,0.,-1.),n);
 float stripe=.28*band(x+.54,.135)+.12*band(x+.51,.026)+.62*band(x-.8,.11)+.28*band(x-.96,.025);
 vec3 c;
 if(metal>0.){
   float m=.24+.36*n.z+.25*n.y+.24*sin(9.*refl.x+3.*refl.y+P.x*6.)+.19*cos(18.*refl.y+P.z*9.)+.36*stripe;
   m+=.4*band(refl.x-.36,.16)+.42*band(refl.y-.65,.15);
   if(n.y>.92)m=.72+.14*cos(P.x*5.+P.z*3.)+.11*sin(P.z*12.);
   c=vec3(1.,.981,.938)*clamp(m,.16,1.08)*metal;
 }else{
   vec3 paper=texture2D(ink,vec2(coords.x,clamp((h-.055)/2.81,.001,.999))).rgb;
   if(h>2.91||h<.01)paper=vec3(1.);
   paper=mix(paper,vec3(.87,.014,.008),smoothstep(3.105-fwidth(h),3.105+fwidth(h),h)*(1.-smoothstep(3.166-fwidth(h),3.166+fwidth(h),h)));
   float lum=.55+.4*pow(max(0.,n.z),.59)+.08*n.y;
   lum-=.18*band(h+.022,.055)+.09*band(h-3.233,.022);
   c=paper*${labelWhite}*mix(.92,1.,smoothstep(-.83,.07,x))*lum;
   c+=stripe*.18+.13*band(h-2.91,.013)+.13*band(h-3.2,.018);
   c+=.015*(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5);
 }
 gl_FragColor=vec4(c,1.);
}`;

/**
 * Build the body, seams, pull tab and droplets for the can.
 *
 * @param art - The bottle artwork.
 * @param drops - The shared droplet geometry and material.
 * @returns A group with its origin at the centre of the can.
 */
const makeCan = (art: HTMLCanvasElement, drops: T.InstancedMesh) => {
  const can = new T.Group();
  const ink = { value: makeWrap(art) };

  const finish = (metal: number) => {
    return new T.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms: { ink, metal: { value: metal } },
      side: T.DoubleSide
    });
  };

  const aluminium = finish(1);
  const bevel = finish(0.75);

  const add = (
    geo: T.BufferGeometry,
    material: T.Material,
    x = 0,
    y = 0,
    z = 0
  ) => {
    const mesh = new T.Mesh(geo, material);
    mesh.position.set(x, y - 1.6, z);
    can.add(mesh);

    return mesh;
  };

  const lathe = (profile: number[][], material: T.Material) => {
    add(
      new T.LatheGeometry(
        profile.map(([r, y]) => new T.Vector2(r, y)),
        160,
        -Math.PI
      ),
      material
    );
  };

  lathe(
    [
      [0.77, -0.098],
      [0.83, -0.088],
      [0.9, -0.038],
      [0.969, 0.003],
      [0.992, 0.042],
      [1, 0.106],
      [1, 2.85],
      [0.996, 2.894],
      [0.983, 2.93],
      [0.846, 3.141],
      [0.82, 3.185],
      [0.814, 3.237]
    ],
    finish(0)
  );

  lathe(
    [
      [0.1, 0.02],
      [0.64, -0.03],
      [0.72, -0.119],
      [0.748, -0.142],
      [0.781, -0.14],
      [0.802, -0.12],
      [0.825, -0.088]
    ],
    bevel
  );

  lathe(
    [
      [0.815, 3.216],
      [0.827, 3.244],
      [0.831, 3.268],
      [0.828, 3.298],
      [0.819, 3.311],
      [0.8, 3.319],
      [0.785, 3.315],
      [0.772, 3.294],
      [0.745, 3.218],
      [0.724, 3.201],
      [0.705, 3.204],
      [0.685, 3.22],
      [0.663, 3.238],
      [0, 3.238]
    ],
    aluminium
  );

  const rim = (r: number, y: number, t: number, mat: T.Material) => {
    const ring = add(new T.TorusGeometry(r, t, 10, 120), mat, 0, y);
    ring.rotation.x = Math.PI / 2;

    return ring;
  };

  rim(0.813, 3.239, 0.007, bevel);
  rim(0.7, 3.21, 0.009, bevel);
  rim(0.28, 3.24, 0.009, finish(0.46)).position.z = 0.294;
  const outline = new T.Shape();
  outline.absellipse(0, 0, 0.196, 0.366, 0, Math.PI * 2, false, 0);

  for (const [a, b, y] of [
    [0.135, 0.132, 0.148],
    [0.117, 0.067, -0.17]
  ]) {
    const hole = new T.Path();
    hole.absellipse(0, y, a, b, 0, Math.PI * 2, true, 0);
    outline.holes.push(hole);
  }

  const tab = add(
    new T.ExtrudeGeometry(outline, {
      depth: 0.014,
      bevelSize: 0.012,
      bevelThickness: 0.008,
      bevelSegments: 3,
      curveSegments: 32
    }),
    aluminium,
    0,
    3.254,
    -0.147
  );

  tab.rotation.set(-1.64, 0, 0);
  add(
    new T.CylinderGeometry(0.065, 0.073, 0.046, 48),
    aluminium,
    0,
    3.269,
    -0.084
  );

  const beads = new T.InstancedMesh(drops.geometry, drops.material, 725);
  const bead = new T.Object3D();
  const rand = seededRandom(365);
  for (let i = 0; i < beads.count; i++) {
    const angle = rand() * Math.PI * 2;
    const radius = 0.005 + 0.035 * rand() ** 5;
    bead.position.set(Math.sin(angle), 0.11 + rand() * 2.72, Math.cos(angle));
    bead.rotation.y = angle;
    bead.scale.set(radius, radius * (1 + rand() ** 3 * 0.9), radius * 0.69);
    bead.updateMatrix();
    beads.setMatrixAt(i, bead.matrix);
  }

  beads.position.y = -1.6;
  can.add(beads);

  return can;
};

export default makeCan;
