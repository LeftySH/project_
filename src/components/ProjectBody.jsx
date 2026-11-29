import AsciiSpin from './AsciiSpin.jsx';
import ScrollArea from './ScrollArea.jsx';

const Cmd = ({ children }) => (
  <p className="pj__cmd">
    <span className="pj__ps">$</span> {children}
  </p>
);

// строка вида "tools ...... Figma" с выравниванием по 13 символам
const metaLine = ([key, value]) => `${key} ${'.'.repeat(Math.max(2, 11 - key.length))} ${value}`;

// Страница проекта в стиле терминала: обложка, описание, экраны, заметки, ASCII-арт.
export default function ProjectBody({ project: p }) {
  return (
    <ScrollArea key={p.id}>
      <article className="pj">
        <img className="pj__cover" src={p.cover} alt={`${p.heading} — cover`} draggable="false" />

        <div className="pj__text">
          <Cmd>cd ~/projects/{p.dir}</Cmd>

          <div className="pj__box">
            <span className="pj__rule" aria-hidden="true">
              {'═'.repeat(60)}
            </span>
            <strong className="pj__title">{p.heading}</strong>
            <span className="pj__rule" aria-hidden="true">
              {'═'.repeat(60)}
            </span>
          </div>

          <pre className="pj__meta">{p.meta.map(metaLine).join('\n')}</pre>

          <Cmd>cat idea.txt</Cmd>
          <div className="pj__idea">
            {p.idea.map((t) => (
              <p key={t}>{t}</p>
            ))}
          </div>

          <Cmd>ls -l screens/</Cmd>
          <img className="pj__screens" src={p.screens} alt={`${p.id} screens`} draggable="false" />

          <Cmd>tail -n 3 notes.log</Cmd>
          <div className="pj__notes">
            {p.notes.map((t) => (
              <p key={t}>{t}</p>
            ))}
          </div>
        </div>

        <AsciiSpin lines={p.ascii} />
      </article>
    </ScrollArea>
  );
}
