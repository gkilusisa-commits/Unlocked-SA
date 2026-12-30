export type BannerSlide = {
  image: string;
  alt: string;
  brand?: string;
  title: string;
  description: string;
  layout: 'full-width' | 'product';
};

const bannerAsset = (filename: string) => `${import.meta.env.BASE_URL}assets/banners/${filename}`;

export const bannerSlides: BannerSlide[] = [
  {
    image: bannerAsset('00-hero.jpg'),
    alt: 'Key wall and locksmith tools in the UNLOCKED SA hero banner.',
    brand: 'UNLOCKED SA',
    title: 'Keys, remotes and locksmith tools in Randburg',
    description: '24/7 mobile callouts · +27 81 539 5646',
    layout: 'full-width'
  },
  {
    image: bannerAsset('01-cgdi.jpg'),
    alt: 'Red CGDI device shown in the BMW key and ECU programmer banner.',
    brand: 'CGDI',
    title: 'BMW programmer',
    description: 'Key and ECU programming for BMW.',
    layout: 'product'
  },
  {
    image: bannerAsset('02-midi.jpg'),
    alt: 'Xhorse Key Tool Midi programming tablet shown in its product banner.',
    brand: 'Xhorse',
    title: 'Key Tool Midi',
    description: 'A portable all-in-one key programming tablet.',
    layout: 'product'
  },
  {
    image: bannerAsset('03-maxpro.jpg'),
    alt: 'Handheld VVDI Key Tool Max Pro programmer shown in its product banner.',
    brand: 'Xhorse',
    title: 'VVDI Key Tool Max Pro',
    description: 'A handheld programmer for keys and remotes.',
    layout: 'product'
  },
  {
    image: bannerAsset('04-kdx4.jpg'),
    alt: 'Blue KEYDIY KD-X4 remote-generation device shown in its product banner.',
    brand: 'KEYDIY',
    title: 'KD-X4',
    description: 'Remote generation, cloning and immobiliser work.',
    layout: 'product'
  },
  {
    image: bannerAsset('05-g3.jpg'),
    alt: 'OBDSTAR G3 key programmer tablet shown in its product banner.',
    brand: 'OBDSTAR',
    title: 'G3 key programmer',
    description: 'Key and immobiliser work on one tablet.',
    layout: 'product'
  },
  {
    image: bannerAsset('06-dolphin.jpg'),
    alt: 'Xhorse Dolphin II automatic key-cutting machine shown in its product banner.',
    brand: 'Xhorse',
    title: 'Dolphin II',
    description: 'Automatic key cutting with a built-in screen.',
    layout: 'product'
  },
  {
    image: bannerAsset('07-tank.jpg'),
    alt: '2M2 Tank Pro2 computerised key-cutting machine shown in its product banner.',
    brand: '2M2',
    title: 'Tank Pro2',
    description: 'Computerised key cutting, run from your phone.',
    layout: 'product'
  },
  {
    image: bannerAsset('08-multiprog.jpg'),
    alt: 'Xhorse Multi-Prog programmer and connectors shown in its product banner.',
    brand: 'Xhorse',
    title: 'Multi-Prog',
    description: 'A universal device programmer for the bench.',
    layout: 'product'
  },
  {
    image: bannerAsset('09-kt200.jpg'),
    alt: 'ECUHELP KT200II programmer shown in its product banner.',
    brand: 'ECUHELP',
    title: 'KT200II',
    description: 'ECU and TCU reading, writing and recovery.',
    layout: 'product'
  },
  {
    image: bannerAsset('10-locks.jpg'),
    alt: 'Collection of car locks and ignition switches in the product banner.',
    title: 'Car locks and ignition switches',
    description: 'Replacement and repair parts for your vehicle.',
    layout: 'full-width'
  }
];
