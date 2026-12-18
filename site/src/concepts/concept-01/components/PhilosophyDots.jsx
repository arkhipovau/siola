const colors = ['--color-night', '--c01-indigo', '--c01-palm', '--c01-marigold', '--c01-tomato'];

export default function PhilosophyDots() {
  return (
    <div className="c01-philosophy-dots" aria-hidden="true">
      {colors.map(color => (
        <span key={color} style={{ backgroundColor: `var(${color})` }} />
      ))}
    </div>
  );
}
