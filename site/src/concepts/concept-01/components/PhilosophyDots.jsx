export default function PhilosophyDots() {
  return (
    <div className="c01-philosophy-dots" aria-hidden="true">
      {Array.from({ length: 8 }, (_, index) => <span key={index} />)}
    </div>
  );
}
