import lilyFront from '../assets/characters/lily-front.png';
import lilySide from '../assets/characters/lily-side.png';
import lilyWalk from '../assets/characters/lily-walk.png';

import bobFront from '../assets/characters/bob-front.png';
import bobSide from '../assets/characters/bob-side.png';
import bobWalk from '../assets/characters/bob-walk.png';

import batFront from '../assets/characters/bat-front.png';
import batSide from '../assets/characters/bat-side.png';
import batWalk from '../assets/characters/bat-walk.png';

import honeyFront from '../assets/characters/honey-front.png';
import honeySide from '../assets/characters/honey-side.png';
import honeyWalk from '../assets/characters/honey-walk.png';

import twinkleFront from '../assets/characters/twinkle-front.png';
import twinkleSide from '../assets/characters/twinkle-side.png';
import twinkleWalk from '../assets/characters/twinkle-walk.png';

export const CHARACTERS = [
  {
    id: 'lily',
    name: 'Lily',
    colorName: 'Pink',
    accentColor: '#EA9AB8',
    collarTone: '#EC3E82',
    reactionType: 'petals',
    reactionLabel: 'Pink Petal Flutter',
    speechLines: [
      'A little water helps every sprout stand tall.',
      'Look how green the meadow feels today!',
      'Shall we check the garden beds next?',
    ],
    description:
      'The Pink companion from Sprouts and Lands. Seen across the meadows watering newly planted seedlings and tending peaceful garden plots.',
    visualNote: 'Pink coat • Bell collar • Official sprite set',
    sprites: {
      front: lilyFront,
      side: lilySide,
      walk: lilyWalk,
    },
  },
  {
    id: 'bob',
    name: 'Bob',
    colorName: 'Light Blue',
    accentColor: '#9ACCEB',
    collarTone: '#1B9CE2',
    reactionType: 'droplets',
    reactionLabel: 'Dewdrop Splash',
    speechLines: [
      'The stream sounds extra peaceful from here.',
      'Ready to explore the next valley trail!',
      'Fresh dew makes the leaves shimmer.',
    ],
    description:
      'The Light Blue companion from Sprouts and Lands. Travels beside streams and garden beds helping gather sprouts and restore quiet valleys.',
    visualNote: 'Light Blue coat • Bell collar • Official sprite set',
    sprites: {
      front: bobFront,
      side: bobSide,
      walk: bobWalk,
    },
  },
  {
    id: 'bat',
    name: 'Bat',
    colorName: 'Black',
    accentColor: '#3C3D4A',
    collarTone: '#393280',
    reactionType: 'stars',
    reactionLabel: 'Twilight Starlight',
    speechLines: [
      'Fireflies are waking up beneath the oak.',
      'The twilight clearings are calm and bright.',
      'Watch closely—hidden glints love the dusk.',
    ],
    description:
      'The Black companion from Sprouts and Lands. Easily recognized by bright glowing eyes while exploring mushroom clearings and twilight paths.',
    visualNote: 'Charcoal-Black coat • Bell collar • Official sprite set',
    sprites: {
      front: batFront,
      side: batSide,
      walk: batWalk,
    },
  },
  {
    id: 'honey',
    name: 'Honey',
    colorName: 'Yellow',
    accentColor: '#EACB77',
    collarTone: '#E5971A',
    reactionType: 'sunbeams',
    reactionLabel: 'Sunbeam Spark',
    speechLines: [
      'Warm sunshine and soft soil—what a day!',
      'Let us plant something wonderful together!',
      'Every trail leads to a cozy new view.',
    ],
    description:
      'The Yellow companion from Sprouts and Lands. Brings warm sunlit color to every clearing while planting sprouts and exploring grassy hills.',
    visualNote: 'Golden-Yellow coat • Bell collar • Official sprite set',
    sprites: {
      front: honeyFront,
      side: honeySide,
      walk: honeyWalk,
    },
  },
  {
    id: 'twinkle',
    name: 'Twinkle',
    colorName: 'Rainbow',
    accentColor: '#8B7CE8',
    collarTone: '#3F5AE0',
    reactionType: 'prism',
    reactionLabel: 'Prism Sparkle',
    speechLines: [
      'Every color belongs in the meadow!',
      'Follow the lantern light across the hills.',
      'A little sprout brings a world of wonder.',
    ],
    description:
      'The Rainbow companion from Sprouts and Lands. Shines with multicolored pixel hues while wandering sunlit hills and lantern-lit groves.',
    visualNote: 'Rainbow coat • Bell collar • Official sprite set',
    sprites: {
      front: twinkleFront,
      side: twinkleSide,
      walk: twinkleWalk,
    },
  },
];
