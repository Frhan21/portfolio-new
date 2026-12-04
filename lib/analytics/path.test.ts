import { describe, expect, it } from 'vitest';

import { extractProjectSlug, isTrackablePath, normalizePath } from './path';

describe('normalizePath', () => {
  it('membuang query, hash, dan trailing slash', () => {
    expect(normalizePath('/projects/a?x=1')).toBe('/projects/a');
    expect(normalizePath('/projects/a/#section')).toBe('/projects/a');
    expect(normalizePath('/projects/a/')).toBe('/projects/a');
    expect(normalizePath('/')).toBe('/');
  });

  it('menolak input bukan path', () => {
    expect(normalizePath('https://evil.com/x')).toBeNull();
    expect(normalizePath('')).toBeNull();
    expect(normalizePath(undefined)).toBeNull();
    expect(normalizePath(42)).toBeNull();
  });
});

describe('isTrackablePath', () => {
  it('mengecualikan halaman internal', () => {
    expect(isTrackablePath('/dashboard')).toBe(false);
    expect(isTrackablePath('/dashboard/projects')).toBe(false);
    expect(isTrackablePath('/login')).toBe(false);
    expect(isTrackablePath('/register')).toBe(false);
    expect(isTrackablePath('/api/v1/track')).toBe(false);
  });

  it('menerima halaman publik', () => {
    expect(isTrackablePath('/')).toBe(true);
    expect(isTrackablePath('/projects')).toBe(true);
    expect(isTrackablePath('/projects/my-slug')).toBe(true);
    expect(isTrackablePath('/dashboardx')).toBe(true);
  });
});

describe('extractProjectSlug', () => {
  it('mengambil slug dari detail project', () => {
    expect(extractProjectSlug('/projects/kasir-pos')).toBe('kasir-pos');
    expect(extractProjectSlug('/projects/hirelens%3A-ai')).toBe('hirelens:-ai');
  });

  it('menolak path selain detail project', () => {
    expect(extractProjectSlug('/projects')).toBeNull();
    expect(extractProjectSlug('/projects/a/b')).toBeNull();
    expect(extractProjectSlug('/blog/a')).toBeNull();
    expect(extractProjectSlug('/')).toBeNull();
  });
});
