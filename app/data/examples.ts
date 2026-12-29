// Small, deterministic illustrations of the published changes, without network or storage.
export const query = 'tag=web&tag=api&q=';
export const parameterNames = ['page', 'q', 'tag'] as const;

export const bytes = Uint8Array.of(0x0f, 0x1a, 0x2b, 0x3c, 0x4d, 0x5e, 0x6f, 0x70);
export const ranges = [
  [2, 6],
  [0, 2],
  [0, 8],
] as const;

export function exampleBytes(index: number) {
  const [start, end] = ranges[index];
  const view = bytes.subarray(start, end);
  return view.slice();
}

const meal = { productId: 'P01', date: '2026-03-19', mealType: 'lunch' };
export const requests = [
  JSON.stringify({ ...meal, mealType: 'brunch' }),
  JSON.stringify({ ...meal, productId: '' }),
  '{"productId":',
  JSON.stringify(meal),
];

// The four fixed samples exercise only the body checks in the Go handler.
export function acceptsSample(index: number) {
  try {
    const { productId, date, mealType } = JSON.parse(requests[index]);
    return Boolean(
      productId && date && ['breakfast', 'lunch', 'dinner', 'snack'].includes(mealType)
    );
  } catch {
    return false;
  }
}
