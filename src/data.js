import disk from './assets/covers/disk.webp';
import shelf from './assets/covers/shelf.webp';
import lite from './assets/covers/lite.webp';
import inmypocket from './assets/covers/inmypocket.webp';
import ctd from './assets/covers/ctd.webp';
import disk3 from './assets/screens/disk.webp';
import shelf3 from './assets/screens/shelf.webp';
import lite3 from './assets/screens/lite.webp';
import inmypocket3 from './assets/screens/inmypocket.webp';
import ctd3 from './assets/screens/ctd.webp';
import { ASCII } from './ascii.js';

// Дата рождения для живого счётчика возраста (Новосибирск, UTC+7)
export const BIRTH_DATE = new Date('2008-04-14T00:00:00+07:00');

export const EMAIL = 'leftyshplay1987@gmail.com';

// Заглушка: пока пусто, ссылка ничего не открывает. Впиши сюда адрес, когда будет.
export const TELEGRAM_URL = '';

// То же для Behance: пока заглушка.
export const BEHANCE_URL = '';

// ASCII-арты временно скрыты (поставь true, чтобы вернуть)
export const SHOW_ASCII = false;

const meta = (year) => [
  ['type', 'personal project'],
  ['role', 'UI/UX design'],
  ['tools', 'Figma'],
  ['year', String(year)],
  ['status', '[DONE]'],
];

// Порядок как в списке макета: сверху вниз 04, 03, 02, 01.
// url — ссылка на Figma проекта (в новом макете кнопки GO TO PROJECT нет, поле оставлено).
export const projects = [
  {
    id: 'shelf',
    file: '05_SHELF.txt',
    year: 2026,
    tag: 'UI/UX',
    cover: shelf,
    screens: shelf3,
    dir: 'shelf',
    heading: 'SHELF — a mobile app for future purchases',
    meta: meta(2026),
    idea: [
      "I wanted a place for things I'm planning to buy, and I wanted it to look like a real shelf instead of a boring wishlist.",
      'The main element is the shelf itself. Every item sits on it as a visual card, so you can see your future purchases at a glance and open any of them for details.',
    ],
    notes: ['> We ended up with an app that makes wishlists feel tangible.', '> Next: More detailed shelf settings'],
    ascii: ASCII.shelf,
    url: 'https://www.figma.com/design/tvGz44oqfGTa7KjY7KDfcl/Shelf',
  },
  {
    id: 'disk',
    file: '04_DISK.txt',
    year: 2026,
    tag: 'UI/UX',
    cover: disk,
    screens: disk3,
    dir: 'disk',
    heading: 'DISK — a mobile music player',
    meta: meta(2026),
    idea: [
      'I like the strict, dark presentation of Spotify and the soft, large covers of Apple Music. I decided to combine them in one player and make it my own. The main element is a disk. On the main page, it serves as the trademark and the cover of the endless playlist “My DISK”.',
    ],
    notes: ['> We ended up with a player that’s recognizable from the first screen.', '> Next: PLAYLISTS.'],
    ascii: ASCII.disk,
    url: '', // TODO: ссылка на Figma-файл DISK
  },
  {
    id: 'ctd',
    file: '03_Cats:Tower Defense.txt',
    year: 2025,
    tag: 'UI/UX',
    cover: ctd,
    screens: ctd3,
    dir: 'Cats:Tower Defense',
    heading: 'CATS: TOWER DEFENSE — a mobile TD game',
    meta: meta(2025),
    idea: [
      'A tower defense game featuring cats, card mechanics, and multiple game modes. The main focus is a dark interface with neon accents, clear card grids, and intuitive navigation so players can quickly build a deck, level up rewards, and switch between battles and the shop.',
    ],
    notes: ['> We ended up with a game UI that reads fast in combat and menus.', '> Next: ANIMATIONS & SOUND.'],
    ascii: ASCII.ctd,
    url: '', // TODO: ссылка на Figma проекта
  },
  {
    id: 'inmypocket',
    file: '02_INMYPOCKET.txt',
    year: 2025,
    tag: 'UI/UX',
    cover: inmypocket,
    screens: inmypocket3,
    dir: 'INMYPOCKET',
    heading: 'INMYPOCKET — a digital wallet',
    meta: meta(2025),
    idea: [
      'I wanted all my cards and passes in one place, without having to carry a physical wallet everywhere. The main idea is to create a simple digital wallet where every card has its own place. From discount cards to transport passes, everything is accessible in just a few taps.',
    ],
    notes: [
      '> We ended up with a digital wallet that makes everyday',
      '> essentials easier to access and manage.',
      '> Next: Adding bank cards',
    ],
    ascii: ASCII.inmypocket,
    url: 'https://www.figma.com/design/wZA3B3wxghggm5WXvTV3j2/InMyPocket',
  },
  {
    id: 'lite',
    file: '01_LITE.txt',
    year: 2023,
    tag: 'UI/UX',
    cover: lite,
    screens: lite3,
    dir: 'lite',
    heading: 'LITE — a mobile operator app',
    meta: meta(2023),
    idea: [
      'LITE is a fictional mobile operator, and this is its app for managing the plan and services. I wanted an interface that is simple and clear, without pushy ads and extra clutter.',
      'The main screen puts all the important information into compact blocks: balance, current plan, usage and quick actions. This way the user needs fewer taps to get to what they need.',
    ],
    notes: ['> We ended up with an app where everything about the plan is visible on one screen.', '> Next: There’s nothing in the plans yet.'],
    ascii: ASCII.lite,
    url: 'https://www.figma.com/design/M7GP4DZE59G1sXCK3TZall/LITE-mini',
  },
];
