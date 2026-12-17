import { HomeRegular, KeyRegular, ShieldLockRegular } from '@fluentui/react-icons';
type IconComponent = typeof KeyRegular;
export type Service = { title: string; description: string; icon: IconComponent; href: string; label: string };

export const services: Service[] = [
  {
    title: 'Car key programming',
    description: 'Remotes, flip keys and transponder keys programmed for your vehicle.',
    icon: KeyRegular,
    href: '/products',
    label: 'Car key programming'
  },
  {
    title: 'Key cutting',
    description: 'Accurate copies for homes, cars and padlocks, cut in our shop.',
    icon: KeyRegular,
    href: '/products',
    label: 'Key cutting'
  },
  {
    title: 'House keys',
    description: 'Duplicates and replacements for every door at home or at work.',
    icon: HomeRegular,
    href: '/products',
    label: 'House keys'
  },
  {
    title: 'Padlocks',
    description: 'Padlocks and keys for gates, sheds, storerooms and more.',
    icon: ShieldLockRegular,
    href: '/products',
    label: 'Padlocks'
  },
  {
    title: 'Emergency lockouts',
    description: 'Locked out? Call any time and our mobile workshop comes to you.',
    icon: ShieldLockRegular,
    href: '/emergency-locksmith',
    label: 'Emergency lockouts'
  },
  {
    title: 'All other key services',
    description: 'If it opens with a key, ask us. We will tell you honestly what is possible.',
    icon: KeyRegular,
    href: '/contact',
    label: 'Other key services'
  }
];
