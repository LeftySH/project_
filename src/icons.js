// Все иконки: SVG закодированы при сборке и рисуются на canvas (см. SvgIcon),
// поэтому в DOM нет <svg>/<img> с векторной картинкой, а в коде — читаемого SVG.
import aboutOff from './assets/icons/about-off.svg?obf';
import aboutOn from './assets/icons/about-on.svg?obf';
import contactsOff from './assets/icons/contacts-off.svg?obf';
import contactsOn from './assets/icons/contacts-on.svg?obf';
import projectsOff from './assets/icons/projects-off.svg?obf';
import projectsOn from './assets/icons/projects-on.svg?obf';
import fileOff from './assets/icons/file-off.svg?obf';
import fileOn from './assets/icons/file-on.svg?obf';
import close from './assets/icons/close.svg?obf';
import back from './assets/icons/back.svg?obf';
import next from './assets/icons/next.svg?obf';
import rabbit from './assets/icons/rabbit.svg?obf';
import rabbitBright from './assets/icons/rabbit-bright.svg?obf';

export const icons = {
  aboutOff: { id: 'aboutOff', data: aboutOff, w: 93, h: 73 },
  aboutOn: { id: 'aboutOn', data: aboutOn, w: 93, h: 73 },
  contactsOff: { id: 'contactsOff', data: contactsOff, w: 93, h: 73 },
  contactsOn: { id: 'contactsOn', data: contactsOn, w: 93, h: 73 },
  projectsOff: { id: 'projectsOff', data: projectsOff, w: 86, h: 68 },
  projectsOn: { id: 'projectsOn', data: projectsOn, w: 86, h: 68 },
  fileOff: { id: 'fileOff', data: fileOff, w: 33.26, h: 43 },
  fileOn: { id: 'fileOn', data: fileOn, w: 33.26, h: 43 },
  close: { id: 'close', data: close, w: 18, h: 18 },
  back: { id: 'back', data: back, w: 18, h: 18 },
  next: { id: 'next', data: next, w: 18, h: 18 },
  rabbit: { id: 'rabbit', data: rabbit, w: 9, h: 13 },
  rabbitBright: { id: 'rabbitBright', data: rabbitBright, w: 48, h: 69 },
};
