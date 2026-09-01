export type VoicePart = 'Soprano' | 'Alto' | 'Tenor' | 'Bass';

export type Member = {
  name: string;
  role?: string; 
  voicePart: VoicePart;
  year: string; 
  hometown?: string; 
  image?: string; 
  bio?: string;
};

/** Add members by dropping a headshot in /public/images/members and adding an entry here. */
export const MEMBERS: Member[] = [
  {
    name: 'Gordon Beckler',
    role: 'Co-Music Director',
    voicePart: 'Bass',
    year: 'Junior',
    hometown: '',
    image: '/images/IMG_0085.jpg',
    bio: 'Gordon Beckler is the goat (literally) and also umm, the Co-Music Director. Idk. Hello Zach.',
  },
];
