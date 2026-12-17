import type { ReactNode } from 'react';

const phone = '+27 81 539 5646';
const tel = 'tel:+27815395646';
export type FaqItem = { q: string; a: ReactNode };

export const faqs: FaqItem[] = [
  { q: 'Are mobile locksmith callouts available 24/7?', a: <>Yes. Our mobile workshop is available 24 hours a day, 7 days a week. Call <a href={tel}>{phone}</a> and tell us what you need and where you are.</> },
  { q: 'Where is the key shop?', a: 'Walk in at Astron Energy Rabie Street, 116 Rabie Street, Fontainebleau, Randburg, 2032 (corner of Rabie Street and Second Avenue).' },
  { q: 'What kinds of keys can you cut or programme?', a: 'We work with car keys, remotes, flip keys, smart and proximity keys, transponder keys, house keys and padlock keys.' },
  { q: 'Can I WhatsApp instead of calling?', a: <>Yes. WhatsApp us on the same number: <a href="https://wa.me/27815395646" target="_blank" rel="noreferrer">{phone}</a>.</> },
  { q: 'Can you help if I have lost my only car key?', a: <>Call <a href={tel}>{phone}</a> to discuss lost-key replacement and tell us your vehicle details.</> }
];
