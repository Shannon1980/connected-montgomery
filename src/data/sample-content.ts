/**
 * SAMPLE CONTENT for the prototype. None of these alerts, meetings or events are
 * real; they illustrate what the app would show once connected to County feeds.
 */
import type { Alert } from "@/lib/alerts";
import type { Meeting } from "@/lib/council";

export const SAMPLE_ALERTS: Alert[] = [
  {
    id: "al-1",
    severity: "warning",
    title: "Winter weather advisory tonight",
    body: "Light snow and icy roads are possible after 9 p.m. Allow extra travel time and check Ride On service changes before you leave.",
    issued: "2026-12-17T14:00:00-05:00",
  },
  {
    id: "al-2",
    severity: "info",
    title: "Trash and recycling on holiday schedule next week",
    body: "Collection may shift by one day during the holiday week. Check your collection day before setting out bins.",
    issued: "2026-12-16T10:30:00-05:00",
  },
  {
    id: "al-3",
    severity: "info",
    title: "Lane closure on a County road for utility work",
    body: "One lane closed 9 a.m.–3 p.m. weekdays this week. Expect short delays.",
    issued: "2026-12-15T08:15:00-05:00",
  },
  {
    id: "al-4",
    severity: "emergency",
    title: "Example: boil water advisory (demo only)",
    body: "This is how an urgent alert would appear. Real emergency alerts come from Alert Montgomery.",
    issued: "2026-12-12T07:00:00-05:00",
  },
];

export const SAMPLE_MEETINGS: Meeting[] = [
  {
    id: "m-1",
    title: "County Council session",
    body: "Council",
    start: "2027-01-12T09:30:00-05:00",
    location: "Council Office Building, Rockville",
    topics: ["Introduction of bills", "Appointments", "Budget updates"],
  },
  {
    id: "m-2",
    title: "Transportation & Environment Committee",
    body: "Committee",
    start: "2027-01-14T09:30:00-05:00",
    location: "Council Office Building, Rockville",
    topics: ["Snow operations briefing", "Bus service changes"],
  },
  {
    id: "m-3",
    title: "Public hearing: sample housing bill",
    body: "Public hearing",
    start: "2027-01-20T13:30:00-05:00",
    location: "Council Office Building, Rockville",
    topics: ["Resident testimony", "Sign up to speak in advance"],
  },
  {
    id: "m-4",
    title: "Health & Human Services Committee",
    body: "Committee",
    start: "2027-01-22T14:00:00-05:00",
    location: "Council Office Building, Rockville",
    topics: ["Food assistance programs", "Crisis services update"],
  },
  {
    id: "m-0",
    title: "County Council session (past)",
    body: "Council",
    start: "2026-12-09T09:30:00-05:00",
    location: "Council Office Building, Rockville",
    topics: ["Year-end actions"],
  },
];

export type SampleEvent = { id: string; title: string; when: string; where: string; kind: string };

export const SAMPLE_EVENTS: SampleEvent[] = [
  { id: "e-1", title: "Family story time", when: "Sat, Dec 20 · 10:30 a.m.", where: "A County library branch", kind: "Library" },
  { id: "e-2", title: "Winter break open swim", when: "Mon, Dec 22 · 1:00 p.m.", where: "A County aquatic center", kind: "Recreation" },
  { id: "e-3", title: "Small business resource fair", when: "Tue, Jan 6 · 6:00 p.m.", where: "A regional services center", kind: "Community" },
];

/** Fixed "today" for the demo so sample content renders the same on server and client. */
export const DEMO_NOW = new Date("2026-12-17T12:00:00-05:00");

/** Sample address used to demo the trash-day lookup. Not a real address. */
export const SAMPLE_ADDRESS = "100 Sample Street";
