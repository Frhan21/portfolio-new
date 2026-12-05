import { describe, expect, it } from 'vitest';
import { getMotionCapability } from './motion-capability';

describe('public portfolio enhancement policy', () => {
  it('uses a safe static default before browser capabilities are known', () => {
    expect(getMotionCapability()).toEqual({
      spatial: false,
      tilt: false,
      webgl: false,
    });
  });
  it('keeps touch devices content-first without tilt or WebGL', () => {
    expect(
      getMotionCapability({
        reducedMotion: false,
        finePointer: false,
        width: 1200,
        webgl: true,
      })
    ).toEqual({ spatial: true, tilt: false, webgl: false });
  });
  it('only enables WebGL on supported desktop layouts', () => {
    expect(
      getMotionCapability({
        reducedMotion: false,
        finePointer: true,
        width: 1440,
        webgl: true,
      }).webgl
    ).toBe(true);
    expect(
      getMotionCapability({
        reducedMotion: false,
        finePointer: true,
        width: 800,
        webgl: true,
      }).webgl
    ).toBe(false);
    expect(
      getMotionCapability({
        reducedMotion: false,
        finePointer: true,
        width: 1440,
        webgl: false,
      }).webgl
    ).toBe(false);
  });
  it('keeps reduced-motion content static even on a capable desktop', () => {
    expect(
      getMotionCapability({
        reducedMotion: true,
        finePointer: true,
        width: 1440,
        webgl: true,
      })
    ).toEqual({ spatial: false, tilt: false, webgl: false });
  });
});
