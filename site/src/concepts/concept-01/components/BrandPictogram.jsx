export const brandGridSize = 8;
export const brandGeometry = { cellSize: 45, scale: 85 };

// The two outer columns give vertical pictograms a common 6 × 8 silhouette.
export const brandPatterns = {
  licensed: [
    '00011000',
    '00100100',
    '01000010',
    '01111110',
    '00100100',
    '00100100',
    '00100100',
    '01111110',
  ],
  compliance: [
    '01111000',
    '01001100',
    '01001010',
    '01001110',
    '01000010',
    '01000010',
    '01000010',
    '01111110',
  ],
  identity: [
    '00011000',
    '00100100',
    '00100100',
    '00011000',
    '00111100',
    '01000010',
    '01000010',
    '01111110',
  ],
  audit: [
    '01011110',
    '01000000',
    '01000000',
    '01011110',
    '01000000',
    '01000000',
    '01011110',
    '00000000',
  ],
  site: [
    '00011110',
    '00010010',
    '01110110',
    '01010010',
    '01010110',
    '01010010',
    '01010010',
    '01111110',
  ],
  record: [
    '00111111',
    '00100001',
    '11111101',
    '10000101',
    '10000101',
    '10000111',
    '10000100',
    '11111100',
  ],
  time: [
    '01111110',
    '01000010',
    '00100100',
    '00011000',
    '00011000',
    '00100100',
    '01000010',
    '01111110',
  ],
  lock: [
    '00111100',
    '01000010',
    '01000010',
    '01111110',
    '01000010',
    '01011010',
    '01000010',
    '01111110',
  ],
  verificationWide: [
    '111111111111',
    '100000000001',
    '100000001001',
    '100100010001',
    '100010100001',
    '100001000001',
    '100000000001',
    '111111111111',
  ],
  licensedShield: [
    '01111110',
    '01000010',
    '01000110',
    '01101010',
    '01010010',
    '01000010',
    '00100100',
    '00011000',
  ],
  licensedPartner: [
    '00000000',
    '11100111',
    '10100101',
    '11111111',
    '10100101',
    '11100111',
    '00000000',
    '00000000',
  ],
  auditEvents: [
    '00110000',
    '00110110',
    '00010000',
    '00110000',
    '00110110',
    '00010000',
    '00110000',
    '00110110',
  ],
  auditDraft: [
    '01011110',
    '01000000',
    '01011110',
    '01000000',
    '01000000',
    '01000000',
    '01000000',
    '01011110',
  ],
  siteCrane: [
    '00111110',
    '00100100',
    '00100100',
    '00100000',
    '00101110',
    '00101010',
    '00101010',
    '11111111',
  ],
  siteBlocks: [
    '00001111',
    '00001001',
    '00001001',
    '00001111',
    '11111111',
    '10011001',
    '10011001',
    '11111111',
  ],
  recordDraft: [
    '00111110',
    '00100010',
    '11101010',
    '10100010',
    '10111110',
    '10001000',
    '10001000',
    '11111000',
  ],
  recordNetwork: [
    '11110000',
    '10010000',
    '10010000',
    '11111100',
    '00111111',
    '00001001',
    '00001001',
    '00001111',
  ],
};

export default function BrandPictogram({
  name,
  className,
  animated = false,
  pattern = brandPatterns[name],
  cellSize = brandGeometry.cellSize / 20,
  scale = brandGeometry.scale / 100,
}) {
  const columns = pattern[0].length;
  const rows = pattern.length;
  const viewWidth = 5 * columns;
  const viewHeight = 5 * rows;
  const step = 5 * scale;
  const size = cellSize * scale;
  const shiftX = (viewWidth - step * columns) / 2 + (step - size) / 2;
  const shiftY = (viewHeight - step * rows) / 2 + (step - size) / 2;

  function cellMotion(x, y) {
    if (!animated) return {};
    const interior = x > 0 && x < columns - 1 && y > 0 && y < rows - 1;
    const delay = {
      licensed: (7 - y) * 65,
      compliance: (x + y) * 46,
      identity: y * 86,
      audit: y * 120 + x * 65,
      verificationWide: (x - 3) * 105,
    }[name] ?? (x + y) * 28;
    return { 'data-interior': interior ? '' : undefined, style: { '--cell-delay': delay + 'ms' } };
  }

  return (
    <svg className={className} viewBox={`0 0 ${viewWidth} ${viewHeight}`} fill="currentColor" aria-hidden="true"
      data-glyph={name} data-draw={animated ? '' : undefined}>
      {pattern.flatMap((row, y) =>
        [...row].map((cell, x) => cell === '1' && (
          <rect key={`${x}-${y}`} x={x * step + shiftX} y={y * step + shiftY}
            width={size} height={size} {...cellMotion(x, y)} />
        ))
      )}
    </svg>
  );
}
