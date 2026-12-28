import { distanceM } from '@/utils/distance';

test('the same point is 0 metres', () => {
  expect(distanceM(8.4542, 124.6319, 8.4542, 124.6319)).toBe(0);
});

test('0.001 degree of latitude is about 111 metres', () => {
  const metres = distanceM(8.4542, 124.6319, 8.4552, 124.6319);
  expect(metres).toBeGreaterThan(110);
  expect(metres).toBeLessThan(112);
});
