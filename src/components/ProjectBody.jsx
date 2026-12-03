import AsciiSpin from './AsciiSpin.jsx';
import { SHOW_ASCII } from '../data.js';
import ScrollArea from './ScrollArea.jsx';

const Cmd = ({ children }) => <p className="pj__cmd">$ {children}</p>;

// строка вида "tools ...... Figma" с выравниванием по 13 символам; [DONE] — зелёным
const MetaLine = ({ k, v }) => (
  <div>
    {k} {'.'.repeat(Math.max(2, 11 - k.length))} {v === '[DONE]' ? <span className="pj__done">[DONE]</span> : v}
  </div>
);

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
              {'═'.repeat(400)}
            </span>
            <strong className="pj__title">{p.heading}</strong>
            <span className="pj__rule" aria-hidden="true">
              {'═'.repeat(400)}
            </span>
          </div>

          <div className="pj__meta">
            {p.meta.map(([k, v]) => (
              <MetaLine key={k} k={k} v={v} />
            ))}
          </div>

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

        {SHOW_ASCII && p.ascii.length > 0 && <AsciiSpin lines={p.ascii} />}
      </article>
    </ScrollArea>
  );
}
