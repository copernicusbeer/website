import * as T from 'three';

const vertexShader = `
varying vec3 N,P;
varying vec2 tex;
void main(){
  N=normalMatrix*normal;
  P=position;
  tex=uv;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`;

const light = `
varying vec3 N,P;
varying vec2 tex;
float gauss(float x,float w){return exp(-x*x/(w*w));}
float noise(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
`;

/**
 * Use the same lighting coordinates for the cap, label and bottle.
 *
 * @param fragment - The surface shader.
 * @param uniforms - The shader inputs.
 * @returns A material for one surface.
 */
const material = (
  fragment: string,
  uniforms: Record<string, T.IUniform<unknown>> = {}
) => {
  return new T.ShaderMaterial({
    vertexShader,
    fragmentShader: light + fragment,
    uniforms
  });
};

export default material;
