import frame1 from '../assets/promo/frame-1.png';
import frame2 from '../assets/promo/frame-2.png';
import frame3 from '../assets/promo/frame-3.png';
import frame4 from '../assets/promo/frame-4.png';
import env02 from '../assets/environments/environment-02.png';

import lilyFront from '../assets/characters/lily-front.png';
import bobWalk from '../assets/characters/bob-walk.png';
import batFront from '../assets/characters/bat-front.png';
import honeyWalk from '../assets/characters/honey-walk.png';
import twinkleFront from '../assets/characters/twinkle-front.png';

export const STORYBOOK_SCENES = [
  {
    id: 'chapter-1',
    chapter: 'Page I',
    title: 'A Little Sprout in the Meadow',
    subtitle: 'Official Promotional Scene',
    description:
      'Golden light settles across the meadow as five colorful companions tend young sprouts, wooden garden beds, and glowing mushrooms beside a winding stream.',
    image: frame1,
    alt: 'Five companions tending sprouts and mushrooms in a golden pixel-art meadow',
    companionName: 'Lily (Pink)',
    companionSprite: lilyFront,
  },
  {
    id: 'chapter-2',
    chapter: 'Page II',
    title: 'Wandering the Sunlit Trail',
    subtitle: 'Official Promotional Scene',
    description:
      'With satchels packed and gentle breezes drifting over the hills, the companions follow a dirt path past flourishing sprouts toward distant countryside windmills.',
    image: frame4,
    alt: 'Five companions walking down a dirt path toward distant windmills',
    companionName: 'Honey (Yellow)',
    companionSprite: honeyWalk,
  },
  {
    id: 'chapter-3',
    chapter: 'Page III',
    title: 'Beside the Brook Clearing',
    subtitle: 'Official Promotional Scene',
    description:
      'Centered around a tall green sprout on a mossy knoll, Pink, Light Blue, Black, Yellow, and Rainbow companions gather where stream and meadow meet.',
    image: frame2,
    alt: 'Companions gathered around a giant sprout beside a clear stream',
    companionName: 'Bob (Light Blue)',
    companionSprite: bobWalk,
  },
  {
    id: 'chapter-4',
    chapter: 'Page IV',
    title: 'Lanterns in the Twilight Grove',
    subtitle: 'Official Environment Scene',
    description:
      'As twilight deepens beneath a slender crescent moon, warm brass lanterns and fireflies illuminate quiet garden beds and canopy rope bridges.',
    image: env02,
    alt: 'Twilight forest clearing with glowing garden plots, lanterns, and rope bridges',
    companionName: 'Bat (Black)',
    companionSprite: batFront,
  },
  {
    id: 'chapter-5',
    chapter: 'Page V',
    title: 'Together Beneath the Starlit Oak',
    subtitle: 'Official Promotional Scene',
    description:
      'Underneath a canopy of stars and drifting fireflies, all five companions stand side by side—ready for the adventure ahead on 24 February 2027.',
    image: frame3,
    alt: 'All five companions standing together under a starry night tree',
    companionName: 'Twinkle (Rainbow)',
    companionSprite: twinkleFront,
  },
];
