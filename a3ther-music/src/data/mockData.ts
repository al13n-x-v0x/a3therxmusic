// Mock data for A.3.T.H.E.R MUSIC
export interface Song {
  id: string;
  title: string;
  artist: string;
  album: string;
  duration: string;
  artwork: string;
  isPlaying?: boolean;
}

export interface Playlist {
  id: string;
  name: string;
  songCount: number;
  artwork: string;
  description?: string;
}

export interface Album {
  id: string;
  name: string;
  artist: string;
  artwork: string;
  year: number;
}

// Sample songs with placeholder artwork
export const recentlyPlayed: Song[] = [
  {
    id: '1',
    title: 'The Night We Met',
    artist: 'Lord Huron',
    album: 'Strange Trails',
    duration: '3:28',
    artwork: 'https://picsum.photos/seed/song1/300/300',
  },
  {
    id: '2',
    title: 'Sweater Weather',
    artist: 'The Neighbourhood',
    album: 'I Love You.',
    duration: '4:00',
    artwork: 'https://picsum.photos/seed/song2/300/300',
  },
  {
    id: '3',
    title: 'Spacewave',
    artist: 'Synthwave',
    album: 'Cosmic Dreams',
    duration: '4:32',
    artwork: 'https://picsum.photos/seed/song3/300/300',
  },
  {
    id: '4',
    title: 'After Dark',
    artist: 'Mr.Kitty',
    album: 'Time',
    duration: '4:24',
    artwork: 'https://picsum.photos/seed/song4/300/300',
  },
  {
    id: '5',
    title: 'Arcade',
    artist: 'Duncan Laurence',
    album: 'Small Town Boy',
    duration: '3:34',
    artwork: 'https://picsum.photos/seed/song5/300/300',
  },
];

export const madeForYou: Playlist[] = [
  {
    id: 'p1',
    name: 'Daily Mix 1',
    songCount: 50,
    artwork: 'https://picsum.photos/seed/mix1/300/300',
    description: 'Avicii, Alan Walker and more',
  },
  {
    id: 'p2',
    name: 'Focus Mix',
    songCount: 45,
    artwork: 'https://picsum.photos/seed/mix2/300/300',
    description: 'Instrumental, Lo-Fi',
  },
  {
    id: 'p3',
    name: 'Chill Mix',
    songCount: 60,
    artwork: 'https://picsum.photos/seed/mix3/300/300',
    description: 'Lo-Fi, Beats',
  },
  {
    id: 'p4',
    name: 'Gym Mix',
    songCount: 40,
    artwork: 'https://picsum.photos/seed/mix4/300/300',
    description: 'Rock, EDM, Hip-Hop',
  },
];

export const upNext: Song[] = [
  {
    id: '6',
    title: 'Until I Found You',
    artist: 'Stephen Sanchez',
    album: 'Seven Months',
    duration: '2:56',
    artwork: 'https://picsum.photos/seed/song6/300/300',
  },
  {
    id: '7',
    title: 'Someone You Loved',
    artist: 'Lewis Capaldi',
    album: 'Divinely Uninspired',
    duration: '3:02',
    artwork: 'https://picsum.photos/seed/song7/300/300',
  },
  {
    id: '8',
    title: 'About You',
    artist: 'The 1975',
    album: 'Notes on a Conditional Form',
    duration: '4:26',
    artwork: 'https://picsum.photos/seed/song8/300/300',
  },
  {
    id: '9',
    title: 'Let Her Go',
    artist: 'Passenger',
    album: 'All the Little Lights',
    duration: '4:12',
    artwork: 'https://picsum.photos/seed/song9/300/300',
  },
  {
    id: '10',
    title: 'Lost in the Fire',
    artist: 'Gesaffelstein',
    album: 'Hyperion',
    duration: '3:45',
    artwork: 'https://picsum.photos/seed/song10/300/300',
  },
];

export const allPlaylists: Playlist[] = [
  {
    id: 'lp1',
    name: 'Liked Songs',
    songCount: 312,
    artwork: '❤️',
  },
  {
    id: 'lp2',
    name: 'Chill Vibes',
    songCount: 45,
    artwork: 'https://picsum.photos/seed/pl2/300/300',
  },
  {
    id: 'lp3',
    name: 'Focus',
    songCount: 89,
    artwork: 'https://picsum.photos/seed/pl3/300/300',
  },
  {
    id: 'lp4',
    name: 'Workout',
    songCount: 63,
    artwork: 'https://picsum.photos/seed/pl4/300/300',
  },
  {
    id: 'lp5',
    name: 'Night Drive',
    songCount: 31,
    artwork: 'https://picsum.photos/seed/pl5/300/300',
  },
  {
    id: 'lp6',
    name: 'Lo-Fi Hip Hop',
    songCount: 101,
    artwork: 'https://picsum.photos/seed/pl6/300/300',
  },
  {
    id: 'lp7',
    name: 'My Mix',
    songCount: 72,
    artwork: 'https://picsum.photos/seed/pl7/300/300',
  },
];

export const allAlbums: Album[] = [
  {
    id: 'a1',
    name: 'Strange Trails',
    artist: 'Lord Huron',
    artwork: 'https://picsum.photos/seed/album1/300/300',
    year: 2015,
  },
  {
    id: 'a2',
    name: 'I Love You.',
    artist: 'The Neighbourhood',
    artwork: 'https://picsum.photos/seed/album2/300/300',
    year: 2013,
  },
  {
    id: 'a3',
    name: 'AM',
    artist: 'Arctic Monkeys',
    artwork: 'https://picsum.photos/seed/album3/300/300',
    year: 2013,
  },
  {
    id: 'a4',
    name: 'After Hours',
    artist: 'The Weeknd',
    artwork: 'https://picsum.photos/seed/album4/300/300',
    year: 2020,
  },
];

export const aiModes = [
  {
    id: 'm1',
    name: 'AI Radio',
    description: 'Endless music, powered by A.3.T.H.E.R',
    icon: 'radio',
  },
  {
    id: 'm2',
    name: 'Mood Mix',
    description: 'Music for your current mood',
    icon: 'happy-outline',
  },
  {
    id: 'm3',
    name: 'Focus Mode',
    description: 'Increase productivity & focus',
    icon: 'eye',
  },
  {
    id: 'm4',
    name: 'Workout Mode',
    description: 'High energy for max performance',
    icon: 'flash',
  },
  {
    id: 'm5',
    name: 'Sleep Mode',
    description: 'Calm music for deep sleep',
    icon: 'moon',
  },
  {
    id: 'm6',
    name: 'Party Mode',
    description: 'Vibes for you and your crew',
    icon: 'musical-notes',
  },
];

export const eqPresets = ['Flat', 'A.3.T.H.E.R', 'Bass Boost', 'Vocal Boost', 'Custom'];

export const currentSong: Song = {
  id: '1',
  title: 'The Night We Met',
  artist: 'Lord Huron',
  album: 'Strange Trails',
  duration: '3:28',
  artwork: 'https://picsum.photos/seed/current/400/400',
  isPlaying: true,
};
