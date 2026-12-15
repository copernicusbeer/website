export default interface BottleFrame {
  viewport?: { w: number; h: number };
  canPose: {
    x: number;
    y: number;
    height: number;
    angle: number;
    tilt: number;
  };
  size: number;
  offset: number;
  lift: number;
  tilt: number;
  turn: number;
  open: number;
  night: number;
  focus: number;
  frameProgress?: number;
  tile: readonly [number, number];
  overflow: number;
  warm: number;
  lightAngle: number;
}
