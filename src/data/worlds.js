import env01 from '../assets/environments/environment-01.png';
import env02 from '../assets/environments/environment-02.png';
import env03 from '../assets/environments/environment-03.png';
import env04 from '../assets/environments/environment-04.png';

export const WORLDS = [
  {
    id: 'meadow-oak',
    title: 'Sunlit Meadow & Lantern Oak',
    mood: 'Daylight Meadow',
    shortDesc: 'Rolling green hills, stone brook, and a great lantern-lit oak.',
    description:
      'A peaceful daytime valley framed by rolling grassy hills, wild sprouts along terraced earth, and a winding dirt trail leading past a lantern-hung oak tree.',
    image: env01,
    highlights: 'Lantern Oak • Winding Stream • Rolling Hills',
    mapPos: { x: 16, y: 58 },
    hotspots: [
      {
        id: 'oak',
        x: 66,
        y: 35,
        label: 'Lantern Oak',
        detail: 'A towering meadow oak draped with hanging vines and warm brass lanterns.',
      },
      {
        id: 'stream',
        x: 42,
        y: 80,
        label: 'Meadow Brook',
        detail: 'A clear stone-lined stream winding gently past grassy banks and wildflowers.',
      },
      {
        id: 'cart',
        x: 80,
        y: 70,
        label: 'Garden Trail',
        detail: 'A wooden wheelbarrow and stone wall resting beside wild forest mushrooms.',
      },
    ],
  },
  {
    id: 'twilight-grove',
    title: 'Twilight Forest Clearing',
    mood: 'Dusk & Fireflies',
    shortDesc: 'Canopy rope bridges, glowing sprouts, and moonlit woods.',
    description:
      'Beneath a crescent moon and purple dusk sky, warm hanging lanterns illuminate raised seedling beds, wooden fences, and rope bridges strung between tall trees.',
    image: env02,
    highlights: 'Rope Bridges • Glowing Seedlings • Crescent Sky',
    mapPos: { x: 39, y: 34 },
    hotspots: [
      {
        id: 'bridge',
        x: 24,
        y: 28,
        label: 'Canopy Rope Bridge',
        detail: 'Suspended timber bridges linking ancient woodland trunks high above the clearing.',
      },
      {
        id: 'beds',
        x: 25,
        y: 66,
        label: 'Luminous Sprout Beds',
        detail: 'Fenced garden plots filled with softly glowing green seedlings at dusk.',
      },
      {
        id: 'mushrooms',
        x: 88,
        y: 82,
        label: 'Glowing Mushrooms',
        detail: 'Clusters of softly lit mushrooms nestled near mossy roots along the water.',
      },
    ],
  },
  {
    id: 'windmill-valley',
    title: 'Terraced Hills & Windmills',
    mood: 'Breezy Countryside',
    shortDesc: 'Stepped farmland, wooden waterwheels, and hillside windmills.',
    description:
      'Broad sunlit slopes lined with stone-walled garden terraces, wooden footbridges spanning gentle cascades, waterwheels, and classic countryside windmills on the ridge.',
    image: env03,
    highlights: 'Hillside Windmills • Waterwheels • Terraced Plots',
    mapPos: { x: 63, y: 60 },
    hotspots: [
      {
        id: 'windmill',
        x: 82,
        y: 24,
        label: 'Ridge Windmill',
        detail: 'A stone-and-timber windmill overlooking sweeping green fields in the distance.',
      },
      {
        id: 'waterwheel',
        x: 51,
        y: 52,
        label: 'Brook Waterwheel',
        detail: 'Wooden waterwheels turning beside arched bridges along the stepped creek.',
      },
      {
        id: 'shed',
        x: 86,
        y: 74,
        label: 'Garden Shed',
        detail: 'A thatch-roofed wooden tool shed with shovels, barrels, and a resting wheelbarrow.',
      },
    ],
  },
  {
    id: 'willow-lake',
    title: 'Twilight Lake & Willow Shore',
    mood: 'Evening Reflection',
    shortDesc: 'Calm mirror waters, wooden pier, waterfall, and weeping willow.',
    description:
      'A tranquil lakeside cove reflecting sunset clouds and a slender crescent moon, complete with a timber dock, moored rowboat, distant waterfall, and lantern-lit willow.',
    image: env04,
    highlights: 'Weeping Willow • Timber Pier • Waterfall Cove',
    mapPos: { x: 84, y: 36 },
    hotspots: [
      {
        id: 'waterfall',
        x: 29,
        y: 35,
        label: 'Cliff Waterfall',
        detail: 'A misty cascade tumbling down mossy cliffs into the calm evening basin.',
      },
      {
        id: 'pier',
        x: 28,
        y: 75,
        label: 'Timber Dock',
        detail: 'A rope-railed wooden pier looking out across lily pads and quiet water.',
      },
      {
        id: 'willow',
        x: 68,
        y: 38,
        label: 'Lantern Willow',
        detail: 'An ancient weeping willow hanging over the bank with three warm glowing lanterns.',
      },
    ],
  },
];

export const WORLD_IDS = WORLDS.map((w) => w.id);
