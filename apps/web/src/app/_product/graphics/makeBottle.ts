import * as T from 'three';

import makeCan from '@/app/_product/graphics/can/makeCan';
import makeFoam from '@/app/_product/graphics/foam/makeFoam';
import labelWhite from '@/app/_product/graphics/label/labelWhite';
import makeArtwork from '@/app/_product/graphics/label/makeArtwork';
import type BottleFrame from '@/app/_product/types/BottleFrame';

import bottleProfile from './bottleProfile';
import condensation from './condensation';
import crown from './crown';
import disposeScene from './disposeScene';
import lathe from './lathe';
import material from './material';
import radius from './radius';
import sleeve from './sleeve';

/**
 * Create an independent product scene for one canvas.
 *
 * @param canvas - The canvas that displays the products.
 * @param refresh - Request a frame after the print assets load.
 * @param beer - Select the glass, cap and label.
 * @param onError - Show the fallback if the artwork fails to load.
 * @returns A frame renderer with a method that releases its resources.
 */
const makeBottle = (
  canvas: HTMLCanvasElement,
  refresh: () => void,
  beer: 'ipa' | 'zero' | 'special' = 'ipa',
  onError?: () => void
) => {
  const zero = beer === 'zero';

  const body = material(
    `
uniform float night, warm, lightAngle;
void main(){
 float h=P.y;
 vec3 n=normalize(N);
 float x=n.x+lightAngle*n.z, z=max(n.z,0.);
 float dust=noise(gl_FragCoord.xy)-.5;
 float wave=sin(23.*h+sin(h*6.)+x*18.)*.004+sin(62.*h+30.*x)*.0015;
 x+=wave;
 float edge=pow(z,1.8);
 float through=gauss(h-5.8,1.03)*.63+gauss(h-3.29,.8)*.37+.135;
 through*=smoothstep(.06,.43,h)*(1.-.78*gauss(h-4.38,.42))*(1.-.68*smoothstep(7.04,7.11,h));
 through+=.24*gauss(h-7.18,.023)+.24*gauss(h-.2,.045);
 float t=through*edge*(.92+.19*x)+.12*gauss(abs(x)-.85,.055);
 vec3 c=vec3(.046,.025,.023)+${beer === 'ipa' ? 'vec3(.225,.053,.011)' : 'vec3(.47,.13,.024)'}*t+vec3(.024,.033,.012)*pow(t,3.);
 float studio=.24*gauss(x+.61,.19)+.72*gauss(x+.69,.05)+.53*gauss(x+.51,.021)+.12*gauss(x-.45,.22)+.27*gauss(x-.77,.065)+.62*gauss(x-.94,.016);
 studio*=.38+.54*gauss(h-5.8,1.4)+.32*gauss(h-2.,1.4);
 studio+=.64*gauss(n.y-.43,.085)*gauss(x+.42,.36)+.24*gauss(n.y-.41,.12)*gauss(x-.62,.32);
 studio+=.34*pow(1.-z,5.)+.16*gauss(h-7.228,.012)+.23*gauss(h-.32,.009);
 vec3 tint=mix(vec3(.74,.875,1.),vec3(1.,.725,.46),warm);
 float strip=.31*gauss(x+.74,.041)+.42*gauss(x+.59,.026)+.19*gauss(x-.71,.13);
 float window=smoothstep(.15,.55,h)*(1.-smoothstep(6.91,7.16,h));
 float copper=warm*(.34*gauss(x+.54,.17)+.18*gauss(x-.76,.098));
 c+=vec3(.82,.33,.09)*copper;
 c=mix(c,tint,min(studio*(.79-.32*night)+strip*window,.98));
 c*=mix(vec3(1.),vec3(.69,.78,.96),night);
 c*=.47+.53*smoothstep(.04,.48,h);
 c+=vec3(.61,.26,.04)*night*pow(1.-z,2.);
 c+=vec3(.17,.032,.001)*warm*gauss(x-.55,.28);
 c+=vec3(1.,.51,.125)*night*gauss(abs(x)-.874,.068)*gauss(h-4.45,1.85);
 c+=dust*.038;
 if(h>7.12 && length(P.xz)<.318) c*=.17;
 gl_FragColor=vec4(c,1.);
}`,
    { night: { value: 0 }, warm: { value: 0 }, lightAngle: { value: 0 } }
  );

  const printMaterial = material(
    `
uniform sampler2D labelMap;
uniform float night,focus,contact,frameProgress;
uniform vec2 tile;
void main(){
 vec3 n=normalize(N);
 float h=P.y;
 float z=max(n.z,0.);
 vec2 uv=vec2(tex.x,(h-.656)/2.904);
 vec3 ink=texture2D(labelMap,uv).rgb;
 vec2 px=vec2(uv.x*2212.,(1.-uv.y)*1170.);
 float fibre=noise(floor(px*2.))-.5;
 float value=.49+.51*pow(z,.52)-.105*n.x;
 vec3 paper=ink*${labelWhite}*value+fibre*.05;
 paper*=mix(vec3(1.),vec3(.96,.905,.83),night);

 vec2 d=abs(px-tile);
 float square=max(d.x,d.y);
 if (focus>0. && square<137.) {
   vec2 scaled=(px-tile)*(1.+.13*focus);
   paper=max(abs(scaled.x),abs(scaled.y))<116.?texture2D(labelMap,vec2((tile.x+scaled.x)/2212.,1.-(tile.y+scaled.y)/1170.)).rgb:vec3(1.);
 }
 float outline=smoothstep(111.,115.,square)*(1.-smoothstep(134.,137.,square));
 float segment=min(d.x,d.y);
 float corner=smoothstep(69.-80.*frameProgress,76.-80.*frameProgress,segment);
 paper=mix(paper,vec3(.949,.251,.192),outline*focus*mix(.32,1.,corner));
 paper*=1.-.38*contact*smoothstep(.22,.82,n.x);
 paper+=.04*gauss(n.x+.58,.14);
 gl_FragColor=vec4(paper,1.);
}`,
    {
      labelMap: { value: null },
      night: body.uniforms.night,

      contact: { value: 0 },
      focus: { value: 0 },
      frameProgress: { value: 1 },
      tile: { value: new T.Vector2() }
    }
  );

  const mobile = matchMedia(
    '(pointer: coarse) and (max-width: 1024px)'
  ).matches;
  const renderer = new T.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true
  });

  const scene = new T.Scene(),
    camera = new T.OrthographicCamera(-1, 1, 1, -1, 0.1, 2000);

  camera.position.z = 1000;
  const pivot = new T.Group(),
    glass = new T.Mesh(lathe(bottleProfile), body),
    cap = crown(zero);

  let disposed = false;
  let can: T.Group | undefined;

  const loadArtwork = async () => {
    if (beer === 'ipa') return makeArtwork();

    const label = new Image();
    label.src = `/images/${beer}-label.webp`;
    await label.decode();
    return label;
  };

  void loadArtwork()
    .then((art) => {
      if (disposed) return;

      const map = new T.CanvasTexture(art);
      map.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
      printMaterial.uniforms.labelMap.value = map;
      glass.add(sleeve(printMaterial));
      if (art instanceof HTMLCanvasElement) {
        can = makeCan(art, drops);
        scene.add(can);
      }
      refresh();
    })
    .catch((error: unknown) => {
      if (disposed) return;

      console.error('Could not load the bottle artwork.', error);
      onError?.();
    });

  glass.position.y = -3.8;
  const { drops, slide } = condensation();
  glass.add(drops);

  pivot.add(glass, cap);
  scene.add(pivot);
  const foam = makeFoam(
    pivot,
    (depth) => radius(7.59 - depth),
    mobile ? 54 : 74
  );
  let width = 0,
    height = 0;

  const draw = ({
    viewport,
    canPose,
    size,
    offset,
    lift,
    tilt,
    turn,
    open,
    night,
    focus,
    frameProgress = 1,
    tile,
    overflow,
    warm,
    lightAngle
  }: BottleFrame) => {
    if (disposed) return;

    body.uniforms.night.value = night;
    body.uniforms.warm.value = warm;
    body.uniforms.lightAngle.value = lightAngle;
    printMaterial.uniforms.focus.value = focus;
    printMaterial.uniforms.frameProgress.value = frameProgress;
    printMaterial.uniforms.contact.value = Math.min(
      1,
      (canPose.height / size) * 1.94
    );

    printMaterial.uniforms.tile.value.set(...tile);

    const w = viewport?.w ?? canvas.clientWidth;
    const h = viewport?.h ?? canvas.clientHeight;
    if (width !== w || height !== h) {
      width = w;
      height = h;
      const ratio = Math.min(
        2,
        Math.max(viewport && !mobile ? 1.5 : 1, devicePixelRatio)
      );
      if (renderer.getPixelRatio() !== ratio) renderer.setPixelRatio(ratio);
      renderer.setSize(width, height, false);
      Object.assign(camera, {
        left: -width / 2,
        right: width / 2,
        top: height / 2,
        bottom: -height / 2
      });

      camera.updateProjectionMatrix();
    }

    pivot.position.set(offset, lift, 0);
    pivot.scale.setScalar(size / 7.65);
    pivot.scale.x *= 0.921;
    pivot.scale.z *= 0.921;
    pivot.rotation.set(0.048 + 0.038 * open, 0, tilt, 'ZXY');
    glass.rotation.y = turn;
    slide(turn);
    foam(overflow);
    const flight = Math.min(1, open / 0.78);
    const bounce = Math.sin(Math.PI * Math.max(0, (open - 0.78) / 0.22));
    cap.position.set(
      -2.44 * flight + 0.72 * Math.max(0, (open - 0.78) / 0.22),
      3.63 + 6.46 * flight - 13.85 * flight * flight + 0.42 * bounce,
      1.32 * Math.sin(flight * Math.PI * 0.71)
    );

    cap.rotation.set(
      Math.PI * 2 * flight + 0.47 * bounce,
      turn * (1 - flight),
      Math.PI * 2 * flight - 0.28 * bounce
    );

    if (can) {
      can.visible = canPose.height > 1;
      can.position.set(canPose.x, canPose.y, size * 0.3);
      can.rotation.set(0.19, canPose.angle, canPose.tilt, 'ZXY');
      can.scale.setScalar(canPose.height / 3.46);
    }

    renderer.render(scene, camera);
  };

  draw.dispose = () => {
    if (disposed) return;

    disposed = true;
    disposeScene(scene, renderer);
  };

  return draw;
};

export default makeBottle;
