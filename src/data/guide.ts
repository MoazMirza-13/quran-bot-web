/* References quoted on the feature and Ramadan pages, so fetch-verses.mjs picks them up. */
export const quoted = {
  prayerTimes: "4:103", qibla: "2:144", dhikr: "33:41", names: "7:180", namesList: "59:22-24",
  tracker: "2:238", ramadan: "2:185", fastingReason: "2:183", fastingDay: "2:187", nightOfDecree: "97:1-5", learn: "39:9",
} as const;

/** Where each juz starts: [surah, ayah]. Checked against the alquran.cloud metadata. */
export const juz: [number, number][] = [
  [1, 1], [2, 142], [2, 253], [3, 93], [4, 24], [4, 148], [5, 82], [6, 111], [7, 88], [8, 41],
  [9, 93], [11, 6], [12, 53], [15, 1], [17, 1], [18, 75], [21, 1], [23, 1], [25, 21], [27, 56],
  [29, 46], [33, 31], [36, 28], [39, 32], [41, 47], [46, 1], [51, 31], [58, 1], [67, 1], [78, 1],
];
