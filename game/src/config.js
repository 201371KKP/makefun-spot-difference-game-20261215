// Level catalogue for Twin Crystal Atelier.
// Each picture is painted in a 560x500 design space; difference
// coordinates live in that same space so a tap on either twin maps
// to the same secret. `r` is the generous tap radius for that secret.

export const W = 560;
export const H = 500;
export const HINTS_PER_LEVEL = 3;
export const POINTS_PER_FIND = 100;
export const STREAK_BONUS = 15;
export const MISS_PENALTY = 25;
export const HINT_PENALTY = 50;

export const LEVELS = [
  {
    id: 'atelier',
    name: '1 · The Crystal Atelier',
    par: 90,
    blurb: 'A lamplit workshop where the twins keep their crystals.',
    diffs: [
      { x: 96, y: 92, r: 44, label: 'the moon changed its face' },
      { x: 430, y: 84, r: 42, label: 'the wall clock tells another hour' },
      { x: 262, y: 150, r: 46, label: 'the tall crystal changed colour' },
      { x: 472, y: 238, r: 44, label: 'the lamp shade changed colour' },
      { x: 114, y: 300, r: 44, label: 'a flower opened on the plant' },
      { x: 356, y: 330, r: 44, label: 'the cat gained a patch' },
      { x: 196, y: 438, r: 48, label: 'the rug medallion changed colour' },
    ],
  },
  {
    id: 'harbor',
    name: '2 · Harbor at Dawn',
    par: 100,
    blurb: 'Fishing boats, a lighthouse, and one very early seagull.',
    diffs: [
      { x: 462, y: 95, r: 46, label: 'the lighthouse beam switched on' },
      { x: 150, y: 120, r: 44, label: 'an extra seagull joined the sky' },
      { x: 296, y: 244, r: 46, label: 'the big sail gained a stripe' },
      { x: 96, y: 330, r: 42, label: 'the little flag changed colour' },
      { x: 420, y: 356, r: 44, label: 'the buoy changed colour' },
      { x: 330, y: 420, r: 46, label: 'a fish leapt from the water' },
      { x: 120, y: 442, r: 46, label: 'the crate gained a star' },
    ],
  },
  {
    id: 'garden',
    name: '3 · Alpine Tea Garden',
    par: 110,
    blurb: 'Tea under the peaks, where the lanterns are lit by hand.',
    diffs: [
      { x: 140, y: 84, r: 48, label: 'the snow cap grew on the peak' },
      { x: 452, y: 232, r: 44, label: 'a pine tree appeared' },
      { x: 84, y: 226, r: 42, label: 'the hanging lantern changed colour' },
      { x: 262, y: 218, r: 48, label: 'the parasol gained a stripe' },
      { x: 420, y: 330, r: 44, label: 'a butterfly arrived' },
      { x: 190, y: 376, r: 46, label: 'the bridge lost a plank colour' },
      { x: 360, y: 448, r: 48, label: 'the flower bed changed colour' },
    ],
  },
];
