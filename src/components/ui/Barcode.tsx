const widths = '3121132211312213112231121321131221132113';

const bars: { x: number; width: number }[] = [];
let x = 10;
for (const w of widths) {
  if (x > 305) break;
  bars.push({ x, width: Number(w) * 2.4 });
  x += Number(w) * 2.4 + 4.2;
}

export function Barcode() {
  return (
    <svg viewBox="0 0 320 150" id="bars">
      {bars.map(bar => <rect key={bar.x} x={bar.x.toFixed(1)} y="8" width={bar.width.toFixed(1)} height="134" />)}
    </svg>
  );
}
