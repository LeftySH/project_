// Все SVG встроены в код как data-URI: отдельных .svg-файлов в сборке нет,
// поэтому их нельзя скачать по прямой ссылке.
import aboutOffRaw from './assets/icons/about-off.svg?raw';
import aboutOnRaw from './assets/icons/about-on.svg?raw';
import contactsOffRaw from './assets/icons/contacts-off.svg?raw';
import contactsOnRaw from './assets/icons/contacts-on.svg?raw';
import projectsOffRaw from './assets/icons/projects-off.svg?raw';
import projectsOnRaw from './assets/icons/projects-on.svg?raw';
import fileOffRaw from './assets/icons/file-off.svg?raw';
import fileOnRaw from './assets/icons/file-on.svg?raw';
import closeRaw from './assets/icons/close.svg?raw';
import rabbitRaw from './assets/icons/rabbit.svg?raw';
import rabbitBrightRaw from './assets/icons/rabbit-bright.svg?raw';

const uri = (raw) => `data:image/svg+xml,${encodeURIComponent(raw.trim())}`;

export const aboutOff = uri(aboutOffRaw);
export const aboutOn = uri(aboutOnRaw);
export const contactsOff = uri(contactsOffRaw);
export const contactsOn = uri(contactsOnRaw);
export const projectsOff = uri(projectsOffRaw);
export const projectsOn = uri(projectsOnRaw);
export const fileOff = uri(fileOffRaw);
export const fileOn = uri(fileOnRaw);
export const closeIcon = uri(closeRaw);
export const rabbit = uri(rabbitRaw);
export const rabbitBright = uri(rabbitBrightRaw);
