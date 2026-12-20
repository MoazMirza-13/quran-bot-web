/* Duas that are themselves verses of the Quran. References only: the text comes from verses.json. */
export const duaGroups: { id: string; title: string; duas: [string, string][] }[] = [
  { id: "every-day", title: "For this life and the next", duas: [
    ["2:201", "A complete dua in one line. Short enough to say every day."],
    ["1:6-7", "From Al-Fatihah, said in every prayer."],
  ] },
  { id: "forgiveness", title: "For forgiveness", duas: [
    ["7:23", "The words of Adam and his wife after their mistake."],
    ["23:118", "Short, and easy to learn."],
    ["21:87", "Jonah, calling out from the darkness. His words begin “There is no god but You”."],
    ["28:16", "Moses, after he realised he had done wrong."],
  ] },
  { id: "parents-and-family", title: "For parents and family", duas: [
    ["17:24", "For your parents. The dua begins “My Lord, have mercy on them”."],
    ["14:41", "Abraham’s prayer for himself, his parents and the believers."],
    ["25:74", "For your spouse and children."],
    ["3:38", "Zechariah, asking for a child."],
  ] },
  { id: "hardship", title: "For anxiety, illness and hard times", duas: [
    ["21:83", "Job, after a long illness."],
    ["2:286", "When it feels like too much. The dua begins “Our Lord, do not condemn us”."],
    ["3:173", "When you are afraid. The dua is “God is enough for us”."],
    ["28:24", "Moses, alone in a new land with nothing."],
  ] },
  { id: "study-and-work", title: "For study, exams and speaking", duas: [
    ["20:114", "The dua is the last line: “My Lord, increase me in knowledge”."],
    ["20:25-28", "Moses, before speaking to Pharaoh."],
  ] },
  { id: "guidance", title: "For guidance and staying firm", duas: [
    ["3:8", "To stay on the path once you have found it."],
    ["14:40", "To keep praying, you and your children."],
  ] },
  { id: "travel", title: "For travel", duas: [
    ["43:13-14", "For setting off. The dua begins “Glory be to Him”."],
  ] },
  { id: "gratitude", title: "For gratitude and others", duas: [
    ["27:19", "Solomon, giving thanks."],
    ["59:10", "For those who came before, and for a heart without malice."],
  ] },
];
