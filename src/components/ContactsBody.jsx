import { useEffect, useRef } from 'react';
import ScrollArea from './ScrollArea.jsx';
import { BEHANCE_URL, EMAIL, TELEGRAM_URL } from '../data.js';
import telegram from '../assets/contacts/telegram.mp4';
import behance from '../assets/contacts/behance.mp4';
import mail from '../assets/contacts/mail.mp4';

// Блоки контактов — анимированные ролики 251×77 (макет в 2x: 502×154).
// Если ссылка пустая, блок остаётся заглушкой и ничего не открывает.
const BLOCKS = [
  { id: 'telegram', label: 'Telegram', video: telegram, href: TELEGRAM_URL },
  { id: 'behance', label: 'Behance', video: behance, href: BEHANCE_URL },
  { id: 'mail', label: 'Mail', video: mail, href: `mailto:${EMAIL}` },
];

function Block({ label, video, href }) {
  const ref = useRef(null);

  // при «уменьшить анимацию» показываем устоявшийся кадр без движения
  useEffect(() => {
    const v = ref.current;
    if (!v || !window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    v.pause();
    const still = () => {
      v.currentTime = 7;
    };
    if (v.readyState >= 1) still();
    else v.addEventListener('loadedmetadata', still, { once: true });
  }, []);

  const external = href.startsWith('http');
  return (
    <a
      className="cblock"
      href={href || '#'}
      onClick={href ? undefined : (e) => e.preventDefault()}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      aria-label={label}
    >
      <video
        ref={ref}
        src={video}
        width="251"
        height="77"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        disablePictureInPicture
        controlsList="nodownload noplaybackrate noremoteplayback"
        aria-hidden="true"
      />
    </a>
  );
}

export default function ContactsBody() {
  return (
    <ScrollArea>
      <div className="contacts">
        {BLOCKS.map((b) => (
          <Block key={b.id} label={b.label} video={b.video} href={b.href} />
        ))}
      </div>
    </ScrollArea>
  );
}
