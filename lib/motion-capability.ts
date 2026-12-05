export type MotionEnvironment = {
  reducedMotion: boolean;
  finePointer: boolean;
  width: number;
  webgl: boolean;
};

/** Enhancements never gate the portfolio's content or navigation. */
export function getMotionCapability(environment?: MotionEnvironment) {
  if (!environment || environment.reducedMotion) {
    return { spatial: false, tilt: false, webgl: false };
  }
  return {
    spatial: true,
    tilt: environment.finePointer,
    webgl:
      environment.webgl && environment.finePointer && environment.width >= 1024,
  };
}
