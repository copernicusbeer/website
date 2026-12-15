import * as T from 'three';

import lathe from './lathe';
import material from './material';

/**
 * Shape the fluted edge of the crown cap.
 *
 * @param blue - Use the blue cap for the alcohol-free bottle.
 * @returns The cap and its liner.
 */
const crown = (blue: boolean) => {
  const mesh = lathe(
    [
      [0, 0.452],
      [0.012, 0.479],
      [0.037, 0.475],
      [0.118, 0.454],
      [0.17, 0.449],
      [0.196, 0.437],
      [0.207, 0.414],
      [0.207, 0.385],
      [0.199, 0.37],
      [0.199, 0.001]
    ],
    336
  );

  const pos = mesh.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i),
      z = pos.getZ(i),
      h = pos.getY(i);

    const f =
      1 +
      0.088 *
        Math.cos(21 * Math.atan2(x, z)) *
        Math.max(0, 1 - h / 0.17) ** 1.4;

    pos.setXYZ(
      i,
      x * f,
      h + 0.012 * Math.sin(21 * Math.atan2(x, z)) * Math.max(0, 1 - h / 0.08),
      z * f
    );
  }

  mesh.computeVertexNormals();
  const cap = new T.Mesh(
    mesh,
    material(`void main(){
 vec3 n=normalize(N);
 float v=dot(n,normalize(vec3(-.44,.65,.63)));
 vec3 c=mix(${blue ? 'vec3(.015,.125,.23),vec3(.2,.72,.92)' : 'vec3(.29,.012,.003),vec3(1.,.077,.018)'},smoothstep(-.4,.72,v));
 c+=.5*pow(max(0.,dot(n,normalize(vec3(-.4,.3,.86)))),24.)+.35*gauss(n.y-.42,.08);
 c+=.14*gauss(P.y-.17,.015);
 gl_FragColor=vec4(c,1.);
 }`)
  );

  const liner = new T.Mesh(
    new T.CylinderGeometry(0.442, 0.442, 0.03, 80),
    new T.MeshBasicMaterial({ color: 0xe9c9a8 })
  );

  liner.position.y = 0.117;
  cap.add(liner);

  return cap;
};

export default crown;
