import SceneMotion from './SceneMotion';

interface Props {
  spin: string;
}

const Scene = ({ spin }: Props) => (
  <>
    <SceneMotion />
    <div id="sky" aria-hidden="true">
      <div id="night" />
      <div id="eclipse" />
      <div id="brew" className="absolute top-0 left-0 w-full" />
      <svg className="track far" viewBox="-500 -500 1000 1000">
        <path d="M-430 0A430 124 0 0 1 430 0" />
      </svg>
    </div>
    <svg
      className="track rear"
      aria-hidden="true"
      viewBox="-500 -500 1000 1000"
    />
    <svg
      className="track near"
      aria-hidden="true"
      viewBox="-500 -500 1000 1000"
    >
      <path d="M-430 0A430 124 0 0 0 430 0" />
      <circle id="planet" r="10" />
    </svg>
    <div
      id="spin"
      tabIndex={0}
      role="slider"
      aria-label={spin}
      aria-valuemin={-180}
      aria-valuemax={180}
      aria-valuenow={0}
    />
  </>
);

export default Scene;
