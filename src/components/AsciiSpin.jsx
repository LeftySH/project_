// ASCII-арт, который вращается вокруг вертикальной оси ровно по центру окна.
export default function AsciiSpin({ lines }) {
  // самая длинная строка занимает около 250px, как в макете
  const widest = Math.max(...lines.map((l) => l.length));
  const size = Math.min(11, Math.max(6, 250 / (widest * 0.6)));
  return (
    <div className="ascii" aria-hidden="true">
      <pre className="ascii__art" style={{ fontSize: `${size}px`, lineHeight: `${size * 1.375}px` }}>
        {lines.join('\n')}
      </pre>
    </div>
  );
}
