import { describe, expect, it } from 'vitest';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { CITY, type Pose } from '../../../shared/city.ts';
import { toLat, toLon, toX, toZ } from '../../../shared/geo.ts';
import { tilesCity, tilesDir } from '../../../server/src/core/load.ts';
import type { Tour } from '../../../web/src/live/tours.ts';
import bake from '../bake.json';
import guide from '../tours.json';

const tours: Tour[] = guide.tours;
const views = new Map(CITY.places);
function inside(lat: number, lon: number) {
  const b = CITY.bounds;
  expect(lat).toBeGreaterThan(b.south);
  expect(lat).toBeLessThan(b.north);
  expect(lon).toBeGreaterThan(b.west);
  expect(lon).toBeLessThan(b.east);
}

describe('Хабаровск', () => {
  it('uses the regional extract and Vladivostok time', () => {
    expect(CITY.id).toBe('khabarovsk');
    expect(CITY.units).toBe('metric');
    expect(new Intl.DateTimeFormat('en-GB', { timeZone: CITY.tz, hour: '2-digit', minute: '2-digit' })
      .format(new Date('2026-01-01T00:00Z'))).toBe('10:00');
    expect(new URL(bake.osm).pathname).toMatch(/\/far-eastern-fed-district-latest\.osm\.pbf$/);
  });

  it('keeps desktop, mobile, river and city viewpoints inside the map', () => {
    expect(views.size).toBe(CITY.places!.length);
    const poses: Partial<Pose>[] = [CITY.view.open, CITY.view.openPhone!, ...views.values()];
    for (const p of poses) {
      inside(toLat(p.z!), toLon(p.x!));
      expect(p.dist).toBeGreaterThanOrEqual(220);
      expect(p.tilt).toBeGreaterThanOrEqual(12);
      expect(p.tilt).toBeLessThanOrEqual(89);
    }
    const bridge = views.get('Хабаровский мост')!;
    expect(toLat(bridge.z!)).toBeCloseTo(48.53630, 4);
    expect(toLon(bridge.x!)).toBeCloseTo(135.00091, 4);
    // Keep the bridge deck in the detailed terrain on the lowest graphics tier.
    expect(bridge.dist).toBeLessThan(3300);
    const [south, west, north, east] = CITY.sea!;
    for (const [, x, z] of CITY.labels!.water!) {
      expect(toLon(x)).toBeGreaterThan(west);
      expect(toLon(x)).toBeLessThan(east);
      expect(toLat(z)).toBeGreaterThan(south);
      expect(toLat(z)).toBeLessThan(north);
    }
  });

  it('includes both ends of both runways at Khabarovsk Novy', () => {
    const airport = CITY.airport!;
    expect(airport.icao).toBe('UHHH');
    const pairs = airport.runways!;
    expect(pairs.map(r => [r[0], r[3]])).toEqual([['05L','23R'], ['05R','23L']]);
    pairs.forEach(([, lat1, lon1, , lat2, lon2], i) => {
      inside(lat1, lon1);
      inside(lat2, lon2);
      const length = Math.hypot(toX(lon2) - toX(lon1), toZ(lat2) - toZ(lat1));
      expect(Math.abs(length - [3500, 4000][i])).toBeLessThan(45);
    });
  });

  it('flies to the same point from the tour and from saved views', () => {
    const stops = tours.find(t => t.id === 'amur')!.stops;
    expect(new Set(stops.map(s => s.n)).size).toBe(10);
    for (const s of stops) {
      expect(views.get(s.n)).toMatchObject({ x: s.x, z: s.z });
      expect(new URL(s.u!).protocol).toBe('https:');
      expect(s.t.length).toBeGreaterThan(0);
    }
  });

  it.skipIf(tilesCity() !== CITY.id)('installs the current tour and city tiles together', () => {
    const out = tilesDir();
    expect(existsSync(join(out, 'b/0_0.bin.gz'))).toBe(true);
    expect(JSON.parse(readFileSync(join(out, 'tours/tours.json'), 'utf8'))).toEqual(guide);
  });
});
