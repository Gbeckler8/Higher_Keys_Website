export type VoicePart = 'Soprano' | 'Alto' | 'Tenor' | 'Bass';

export type Member = {
  name: string;
  role?: string; 
  voicePart?: VoicePart | `${VoicePart}${string}`;
  year: 'Senior' | 'Junior' | 'Sophomore' | 'First-year';
  hometown?: string; 
  image?: string; 
  /** CSS object-position, to keep the person in frame when the card crops the photo. */
  focus?: string;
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
    image: '/images/members/gordon-beckler.webp',
    focus: '54% center',
    bio: 'Gordon Beckler is the goat (literally) and also umm, the Co-Music Director. Idk. Hello Jason.',
  },
  {
    name: 'Zach Ulman',
    role: 'President',
    voicePart: 'Bass',
    year: 'Sophomore',
    image: '/images/members/zach-ulman.jpg',
    focus: '47% center',
  },
  {
    name: 'Marissa Shaffer',
    voicePart: 'Alto / Beatboxer',
    year: 'Senior',
    image: '/images/members/marissa-shaffer.jpg',
    focus: '66% center',
  },
  {
    name: 'Laila Muhanna',
    voicePart: 'Soprano',
    year: 'Junior',
    image: '/images/members/laila-muhanna.jpg',
    focus: '54% center',
  },
  {
    name: 'Junyue Ma',
    voicePart: 'Alto',
    year: 'Senior',
    image: '/images/members/junyue-ma.jpg',
    focus: '54% center',
  },
  {
    name: 'Jason Chen',
    voicePart: 'Tenor Daddy',
    year: 'Junior',
    image: '/images/members/jason-chen.jpg',
    focus: '36% center',
  },
  {
    name: 'Coral Gimbernard',
    voicePart: 'Soprano',
    year: 'Junior',
    image: '/images/members/coral-gimbernard.jpg',
    focus: '48% center',
  },
  {
    name: 'Charles McPherson',
    role: 'Business Manager',
    voicePart: 'Bass',
    year: 'Sophomore',
    image: '/images/members/charles-mcpherson.jpg',
    focus: '48% center',
  },
  {
    name: 'Anneliese Baum',
    role: 'IGCAC Rep',
    voicePart: 'Soprano',
    year: 'Senior',
    image: '/images/members/anneliese-baum.jpg',
    focus: '80% center',
  },
];
