const mark = [
  '11100111',
  '11100111',
  '11000011',
  '00000000',
  '00000000',
  '11000011',
  '11100111',
  '11100111',
];

const moduleSize = 14;
const modules = mark.flatMap((row, y) => [...row].flatMap((cell, x) => {
  if (cell !== '1') return [];
  const family = (y >= 4 ? 2 : 0) + (x >= 4 ? 1 : 0);
  return [{ x, y, family }];
}));

// Each column begins with a tile from the mark. One empty column separates buildings.
const towers = [
  { heights: [2, 3, 3], start: 0 },
  { heights: [6, 6, 5], start: 2 },
  { heights: [5, 9, 9, 7], start: 1 },
  { heights: [4, 4], start: 4 },
  { heights: [10, 13, 13, 13, 10], start: 3 },
  { heights: [4, 5, 5], start: 1 },
  { heights: [4, 7, 11, 11, 8], start: 5 },
  { heights: [6, 6, 4], start: 3 },
  { heights: [3, 3, 2, 2], start: 6 },
];
const skylineHeight = Math.max(...towers.flatMap(tower => tower.heights));
const skylineWidth = (modules.length + towers.length - 1) * moduleSize;
const skylineLeft = 400 - skylineWidth / 2;
const baseline = 195 + 5 * moduleSize;
const foundations = [];
const skyline = towers.map(({ heights, start }, index) => {
  const left = skylineLeft + (foundations.length + index) * moduleSize;
  heights.forEach((_, column) => foundations.push(left + column * moduleSize));
  // A single outline has no shared edges to leave hairline gaps at fractional zoom.
  const ground = baseline + moduleSize;
  const roof = heights.map(height => `V${ground - height * moduleSize}h${moduleSize}`).join('');
  return { left, start, path: `M${left} ${ground}${roof}V${ground}Z` };
});

// Keep left and right halves on their respective sides during reassembly.
const byColumn = [...modules].sort((a, b) => a.x - b.x || a.y - b.y);
const skylineTargets = new Map(byColumn.map((tile, index) => [tile, foundations[index]]));

function AnimationGraphic() {
  return (
    <svg className="about-constellation" viewBox="0 0 800 390" aria-hidden="true">
      <path className="about-constellation__assembled" transform="translate(344 139)" d="M0 0H42V28H28V42H0Z M112 0V42H84V28H70V0Z M112 112H70V84H84V70H112Z M0 112V70H28V84H42V112Z" />
      <g className="about-constellation__skyline" fill="currentColor"
        style={{ '--floor-height': `${moduleSize}px`, '--tower-height': `${skylineHeight * moduleSize}px`, '--levels': skylineHeight - 1 }}>
        {skyline.map(({ left, path, start }) => (
          <path key={left} d={path} style={{ '--start': start }} />
        ))}
      </g>
      {modules.map(module => {
        const { x, y, family } = module;
        const fieldX = (family % 2 === 0 ? 100 : 616) + (x % 5) * 42;
        const fieldY = (family >= 2 ? 227 : 83) + (y % 5) * 40;
        const cornerOffsetX = family % 2 === 0 ? -48 : 48;
        const cornerOffsetY = family < 2 ? -28 : 28;
        return (
          <rect
            key={`${x}-${y}`}
            className="about-constellation__module"
            width={moduleSize} height={moduleSize}
            style={{
              '--logo-x': `${400 + (x - 4) * moduleSize}px`,
              '--logo-y': `${195 + (y - 4) * moduleSize}px`,
              '--field-x': `${fieldX - moduleSize / 2}px`,
              '--field-y': `${fieldY - moduleSize / 2}px`,
              '--skyline-x': `${skylineTargets.get(module)}px`,
              '--skyline-y': `${baseline}px`,
              '--repack-x': `${400 + (x - 4) * moduleSize + cornerOffsetX}px`,
              '--repack-y': `${195 + (y - 4) * moduleSize + cornerOffsetY}px`,
            }}
          />
        );
      })}
    </svg>
  );
}

export default function AboutHero() {
  return (
    <section aria-labelledby="about-heading" className="about-hero bg-white">
      <div className="container-site">
        <div className="about-hero__intro">
          <p className="c01-eyebrow">About Siola</p>
          <h1 id="about-heading" className="type-hero">Construction software,<br /> built in Riyadh.</h1>
          <p className="type-lead text-graphite">On site, progress is easy to see. We want the decisions behind it to be just as clear for the people doing the work.</p>
        </div>
        <div className="about-hero__stage">
          <div className="about-hero__art">
            <AnimationGraphic />
            <div className="about-principles" role="group" aria-label="Simple. Human. Solid.">
              <span aria-hidden="true">Simple</span>
              <span aria-hidden="true">Human</span>
              <span aria-hidden="true">Solid</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
