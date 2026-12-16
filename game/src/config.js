export const WIDTH = 640;
export const HEIGHT = 480;
export const LEVEL_TIME = [75, 70, 65];
export const HINTS = 2;
export const MISS_PENALTY = 4;
export const HIT_RADIUS = 34;

export const LEVELS = [
  {
    id: 'market',
    name: 'Sunny Market',
    note: 'Morning rush',
    intro: 'Level 1: Sunny Market. Find 5 differences before the bell.',
    differences: [
      { id: 'apple', x: 163, y: 332, r: 24, label: 'Apple turned green' },
      { id: 'bird', x: 456, y: 118, r: 28, label: 'Bird flew away' },
      { id: 'sign', x: 507, y: 212, r: 28, label: 'Fish sign lost a stripe' },
      { id: 'flower', x: 86, y: 392, r: 28, label: 'Flower pot changed color' },
      { id: 'banana', x: 292, y: 356, r: 26, label: 'A banana is missing' }
    ]
  },
  {
    id: 'harbor',
    name: 'Harbor Dusk',
    note: 'Evening tide',
    intro: 'Level 2: Harbor Dusk. The dock hides 5 tricky changes.',
    differences: [
      { id: 'flag', x: 166, y: 126, r: 28, label: 'Boat flag changed color' },
      { id: 'window', x: 470, y: 170, r: 28, label: 'A lighthouse window went dark' },
      { id: 'crate', x: 118, y: 388, r: 28, label: 'Crate mark disappeared' },
      { id: 'moon', x: 558, y: 72, r: 26, label: 'Moon shrank' },
      { id: 'buoy', x: 320, y: 350, r: 28, label: 'Buoy stripe changed' }
    ]
  },
  {
    id: 'cafe',
    name: 'Moonlit Cafe',
    note: 'Late night',
    intro: 'Level 3: Moonlit Cafe. Spot the final 5 differences.',
    differences: [
      { id: 'lamp', x: 496, y: 142, r: 28, label: 'Lamp glow changed' },
      { id: 'cake', x: 304, y: 338, r: 28, label: 'Cherry moved from the cake' },
      { id: 'poster', x: 118, y: 180, r: 28, label: 'Poster pattern changed' },
      { id: 'clock', x: 332, y: 122, r: 28, label: 'Clock hand moved' },
      { id: 'cup', x: 430, y: 352, r: 26, label: 'Cup handle switched side' }
    ]
  }
];
