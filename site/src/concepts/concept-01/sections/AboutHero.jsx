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

const skylineColumns = [2, 2, 0, 0, 3, 4, 3, 0, 0, 2, 2, 0, 0, 5, 4, 0, 0, 1, 2, 2];
const citySkyline = skylineColumns.flatMap((height, x) => Array.from({ length: height }, (_, level) => ({
  x: x - skylineColumns.length / 2,
  y: 2 - level,
}))).sort((a, b) => a.x - b.x || a.y - b.y);

// Keep the tiles on their own side of the city when they return to the mark.
const leftDistrict = citySkyline.slice(0, 16).sort((a, b) => a.y - b.y || a.x - b.x);
const rightDistrict = citySkyline.slice(16).sort((a, b) => a.y - b.y || a.x - b.x);
const skylineGroups = [leftDistrict.slice(0, 8), rightDistrict.slice(0, 8), leftDistrict.slice(8), rightDistrict.slice(8)];
const skylineTargets = new Map();
for (const [family, group] of skylineGroups.entries()) {
  modules.filter(module => module.family === family).forEach((module, index) => skylineTargets.set(module, group[index]));
}

function AnimationGraphic() {
  return (
    <svg className="about-constellation" viewBox="0 0 800 390" aria-hidden="true">
      <path className="about-constellation__assembled" transform="translate(344 139)" d="M0 0H42V28H28V42H0Z M112 0V42H84V28H70V0Z M112 112H70V84H84V70H112Z M0 112V70H28V84H42V112Z" />
      {modules.map(module => {
        const { x, y, family } = module;
        const fieldX = (family % 2 === 0 ? 100 : 616) + (x % 5) * 42;
        const fieldY = (family >= 2 ? 227 : 83) + (y % 5) * 40;
        const building = skylineTargets.get(module);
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
              '--skyline-x': `${400 + building.x * moduleSize}px`,
              '--skyline-y': `${195 + building.y * moduleSize}px`,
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
