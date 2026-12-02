// All the invitation content lives here — edit this file to change text, date, venue or music.
export const wedding = {
  blessing: {
    arabic: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
    translation: "In the Name of Allah",
  },
  // Bride's side invitation — the bride's name is shown first everywhere.
  bride: { firstName: "Adhila", fullName: "Adhila Jamal K U", parents: "D/o Jamal K U & Nadira Jamal" },
  groom: { firstName: "Shabin", fullName: "Mohammed Shabin Shamsuddin", parents: "S/o Shamsuddin & Shameena Shamsuddin" },
  date: {
    start: "2026-12-26T13:00:00+05:30",
    end: "2026-12-26T16:00:00+05:30",
    timezone: "Asia/Kolkata",
  },
  venue: {
    name: "Rose Garden House",
    address: "At the bride’s residence",
    // Paste the Google Maps share link for the house here to show a "View on Google Maps" button.
    mapsUrl: "",
  },
  cover: {
    eyebrow: "Bismillah",
    title: "The wedding of",
    openLabel: "Open Invitation",
  },
  invitation: {
    lead: "Together with love and Allah’s blessings,",
    invite: "Invite you to celebrate the beginning of our beautiful journey.",
    inShaAllah: "إِنْ شَاءَ اللَّهُ",
  },
  closing: {
    heading: "A dua for the couple",
    // Each entry is shown on its own line.
    arabic: ["بَارَكَ اللَّهُ لَكُمَا وَبَارَكَ عَلَيْكُمَا", "وَجَمَعَ بَيْنَكُمَا بِخَيْرٍ"],
    translation: "May Allah bless you both, shower His blessings upon you both, and unite you both in goodness.",
    message: "Your presence and duas would mean the world to us.",
  },
  music: {
    src: "music/wedding-song.mp3",
    title: "Wedding song",
    volume: 0.6,
    end: 30, // play only the first 30 seconds, then loop back to the start
  },
};
