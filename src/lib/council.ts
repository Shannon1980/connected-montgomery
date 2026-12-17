export type Meeting = {
  id: string;
  title: string;
  body: "Council" | "Committee" | "Public hearing";
  start: string; // ISO with offset
  location: string;
  topics: string[];
};

export function upcomingMeetings(meetings: Meeting[], now: Date, limit = Infinity): Meeting[] {
  const t = now.getTime();
  return meetings
    .filter((m) => new Date(m.start).getTime() >= t)
    .sort((a, b) => new Date(a.start).getTime() - new Date(b.start).getTime())
    .slice(0, limit);
}
