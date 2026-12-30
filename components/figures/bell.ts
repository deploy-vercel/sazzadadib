// components/figures/bell.ts

/** A normal curve as an SVG path in a 100 × 40 box, with its baseline at the bottom. */
export function bellPath(spread = 17, height = 38): string {
  const points: string[] = [];
  for (let x = 0; x <= 100; x += 4) {
    const y = 40 - height * Math.exp(-((x - 50) ** 2) / (2 * spread ** 2));
    points.push(`${x} ${y.toFixed(2)}`);
  }
  return `M${points.join('L')}`;
}
