/**
 * Official Montgomery County, MD links used by the prototype.
 *
 * Every URL here was found on (or linked from) an official page during research
 * on 2026-12-17. `sourceUrl` is the page where the link/number was confirmed.
 * Anything we could not confirm directly is marked `needsVerification: true`.
 * Never add a URL or phone number here that you have not seen on an official page.
 *
 * Note: during research the county site was mid-migration from legacy paths
 * (e.g. /mc311/, /DPS/) to new paths (e.g. /mc311-contact-center/...). Legacy
 * short URLs still resolved; re-check before any real launch.
 */

export type Phone = { label: string; number: string };

export type OfficialLink = {
  url: string;
  title: string;
  sourceUrl: string;
  retrievedDate: "2026-12-17";
  phones?: Phone[];
  note?: string;
  needsVerification?: boolean;
};

/** Phone numbers confirmed on official county pages (see LINKS[*].sourceUrl). */
export const VERIFIED_PHONES = [
  "311",
  "240-777-0311",
  "711",
  "240-777-4000",
  "240-777-6840",
  "240.773.5900",
  "301.513.7300",
  "911",
] as const;

const D = "2026-12-17" as const;

const RAW = {
  mc311: {
    url: "https://www.montgomerycountymd.gov/mc311/",
    title: "MC311 Customer Service Center",
    sourceUrl: "https://montgomerycountymd.gov/mc311/",
    retrievedDate: D,
    phones: [
      { label: "In the County", number: "311" },
      { label: "From anywhere", number: "240-777-0311" },
      { label: "Maryland Relay (TTY)", number: "711" },
    ],
    note: "Phone hours listed as Monday–Friday, 7 a.m.–7 p.m.",
  },
  mc311AllServices: {
    url: "https://www3.montgomerycountymd.gov/311/AllDepartments.aspx",
    title: "Browse all MC311 services",
    sourceUrl: "https://montgomerycountymd.gov/mc311/",
    retrievedDate: D,
  },
  mc311HowToRequest: {
    url: "https://www.montgomerycountymd.gov/mc311-contact-center/about-mc311/how-create-request-service",
    title: "How to create an MC311 request for service",
    sourceUrl: "https://montgomerycountymd.gov/mc311/",
    retrievedDate: D,
  },
  mc311Status: {
    url: "https://www3.montgomerycountymd.gov/311/status.aspx",
    title: "Check MC311 request status",
    sourceUrl: "https://montgomerycountymd.gov/mc311/",
    retrievedDate: D,
  },
  monty: {
    url: "https://www.montgomerycountymd.gov/mc311-contact-center/monty-20-video-frequently-asked-questions",
    title: "Monty 2.0 — the County's AI assistant (video & FAQ)",
    sourceUrl: "https://montgomerycountymd.gov/mc311/monty-faqs.html",
    retrievedDate: D,
    note: "Official page found was the Monty FAQ/video page; a direct chat-launch URL was not published on it. Language/topic counts not stated on that page.",
    needsVerification: true,
  },
  alertMontgomery: {
    url: "https://www.montgomerycountymd.gov/office-emergency-management-homeland-security/get-emergency-alerts",
    title: "Alert Montgomery — get emergency alerts",
    sourceUrl: "https://alert.montgomerycountymd.gov",
    retrievedDate: D,
    note: "alert.montgomerycountymd.gov redirects here. Alert types: government/school status, weather, infrastructure (water/power), severe traffic.",
  },
  councilMeetings: {
    url: "https://www.montgomerycountymd.gov/council/ondemand",
    title: "County Council meetings and agendas",
    sourceUrl: "https://montgomerycountymd.gov/council/ondemand",
    retrievedDate: D,
    note: "Staff reports usually posted three business days before a meeting; video usually within 24 hours.",
  },
  councilLive: {
    url: "https://montgomerycountymd.granicus.com/ViewPublisher.php?view_id=169",
    title: "Watch Council meetings live",
    sourceUrl: "https://montgomerycountymd.gov/council/ondemand",
    retrievedDate: D,
  },
  council: {
    url: "https://www.montgomerycountymd.gov/council/",
    title: "Montgomery County Council",
    sourceUrl: "https://www.montgomerycountymd.gov/council/",
    retrievedDate: D,
  },
  countyCalendar: {
    url: "https://www.montgomerycountymd.gov/calendar",
    title: "County Calendar",
    sourceUrl: "https://montgomerycountymd.gov/partnerships/events/calendar.html",
    retrievedDate: D,
  },
  libraries: {
    url: "https://www.montgomerycountymd.gov/library",
    title: "Montgomery County Public Libraries",
    sourceUrl: "https://montgomerycountymd.gov/library",
    retrievedDate: D,
  },
  libraryEvents: {
    url: "https://mcpl.libnet.info/events",
    title: "Library events today",
    sourceUrl: "https://montgomerycountymd.gov/library",
    retrievedDate: D,
  },
  recreation: {
    url: "https://www.montgomerycountymd.gov/rec/",
    title: "Montgomery County Recreation",
    sourceUrl: "https://www.montgomerycountymd.gov/rec/",
    retrievedDate: D,
    phones: [{ label: "Recreation", number: "240-777-6840" }],
  },
  activeMontgomery: {
    url: "https://mdmontgomeryctyweb.myvscloud.com/webtrac/web/splash.html",
    title: "ActiveMONTGOMERY — register for activities",
    sourceUrl: "https://www.montgomerycountymd.gov/rec/",
    retrievedDate: D,
  },
  rideOn: {
    url: "https://www.montgomerycountymd.gov/rideon",
    title: "Ride On transit services",
    sourceUrl: "https://montgomerycountymd.gov/rideon",
    retrievedDate: D,
  },
  rideOnTripPlanning: {
    url: "https://www.montgomerycountymd.gov/department-transportation/ride-montgomery-county/ride-trip-planning-tools",
    title: "Ride On trip planning & real-time tools",
    sourceUrl: "https://montgomerycountymd.gov/rideon",
    retrievedDate: D,
    note: "Link target read from the Ride On landing page; not opened directly.",
    needsVerification: true,
  },
  collectionDay: {
    url: "https://apps.montgomerycountymd.gov/DEPcollectionday/",
    title: "Look up your recycling & trash collection day",
    sourceUrl: "https://apps.montgomerycountymd.gov/DEPcollectionday/",
    retrievedDate: D,
  },
  bulkTrash: {
    url: "https://www.montgomerycountymd.gov/bulktrash",
    title: "Bulk trash pick-up",
    sourceUrl: "https://montgomerycountymd.gov/bulktrash",
    retrievedDate: D,
    note: "Requests due by 11:59 PM the day before regular pickup; items at curb by 7:00 AM. Changes/cancellations by calling 311.",
  },
  bulkTrashRequest: {
    url: "https://www3.montgomerycountymd.gov/311/SolutionView.aspx?SolutionId=1-17LFVN",
    title: "MC311 — bulk trash service request",
    sourceUrl: "https://montgomerycountymd.gov/bulktrash",
    retrievedDate: D,
  },
  potholes: {
    url: "https://www.montgomerycountymd.gov/potholes",
    title: "Pothole repair (County roads)",
    sourceUrl: "https://montgomerycountymd.gov/potholes",
    retrievedDate: D,
    phones: [{ label: "State highways (e.g. Rt. 355) — MD State Highway Administration", number: "301.513.7300" }],
    note: "Numbered state routes are handled by the Maryland State Highway Administration, not the County.",
  },
  permits: {
    url: "https://www.montgomerycountymd.gov/DPS/Services/eServices.html",
    title: "Permitting Services online (eServices)",
    sourceUrl: "https://www.MontgomeryCountyMD.gov/DPS/Services/eServices.html",
    retrievedDate: D,
    phones: [{ label: "Permitting Services", number: "240-777-0311" }],
  },
  permitsLogin: {
    url: "https://permittingservices.montgomerycountymd.gov/account/Login.aspx",
    title: "DPS — Apply & ePay",
    sourceUrl: "https://www.MontgomeryCountyMD.gov/DPS/Services/eServices.html",
    retrievedDate: D,
  },
  dhhs: {
    url: "https://www.montgomerycountymd.gov/hhs/rightnav/contactHHS.html",
    title: "Contact Health and Human Services (DHHS)",
    sourceUrl: "https://www.montgomerycountymd.gov/hhs/rightnav/contactHHS.html",
    retrievedDate: D,
    phones: [
      { label: "General information", number: "311" },
      { label: "From outside the County", number: "240-777-0311" },
    ],
  },
  crisisCenter: {
    url: "https://www.montgomerycountymd.gov/hhs/rightnav/contactHHS.html",
    title: "24-Hour Crisis Center",
    sourceUrl: "https://www.montgomerycountymd.gov/hhs/rightnav/contactHHS.html",
    retrievedDate: D,
    phones: [
      { label: "24-Hour Crisis Center (24/7)", number: "240-777-4000" },
      { label: "TTY: Maryland Relay", number: "711" },
    ],
  },
  petLicense: {
    url: "https://www.montgomerycountymd.gov/animalservices/oas/licensing.html",
    title: "Pet licensing (Animal Services)",
    sourceUrl: "https://www.montgomerycountymd.gov/animalservices/oas/licensing.html",
    retrievedDate: D,
    phones: [{ label: "Animal Services and Adoption Center", number: "240.773.5900" }],
    note: "Rockville and Gaithersburg residents license through their cities.",
  },
  openDataMC311: {
    url: "https://data.montgomerycountymd.gov/d/xtyh-brr2",
    title: "MC311 Service Requests (open data)",
    sourceUrl: "https://catalog.data.gov/dataset/mc311-service-requests",
    retrievedDate: D,
    note: "Described as all MC311 service requests since July 1, 2012, updated daily.",
  },
  languagePolicy: {
    url: "https://www.montgomerycountymd.gov/government/policies/language-translations",
    title: "County language translations policy",
    sourceUrl: "https://www.montgomerycountymd.gov/office-emergency-management-homeland-security/get-emergency-alerts",
    retrievedDate: D,
    note: "Linked from the Alert Montgomery page; contents not reviewed.",
    needsVerification: true,
  },
} satisfies Record<string, OfficialLink>;

export type LinkId = keyof typeof RAW;

export const LINKS: Record<LinkId, OfficialLink> = RAW;
