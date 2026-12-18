/**
 * Official Montgomery County, MD links used by the prototype.
 *
 * Every entry was re-checked on 2026-12-17 by opening the page itself. `url` is the
 * current address (legacy short paths such as /mc311/, /rideon or /DPS/... now redirect,
 * so the final address is stored). `sourceUrl` is the official page that confirms the
 * link, phone numbers and wording residents see.
 * `needsVerification: true` marks the entries a person still has to check by hand; the
 * note says why. Never add a URL or phone number here that you have not seen on an
 * official page.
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
  "240-777-4815",
  "240-777-6840",
  "240.773.5900",
  "301.513.7300",
  "911",
] as const;

const D = "2026-12-17" as const;

const RAW = {
  mc311: {
    url: "https://www.montgomerycountymd.gov/mc311-contact-center",
    title: "MC311 Contact Center",
    sourceUrl: "https://www.montgomerycountymd.gov/mc311-contact-center",
    retrievedDate: D,
    phones: [
      { label: "In the County", number: "311" },
      { label: "From anywhere", number: "240-777-0311" },
      { label: "Maryland Relay (TTY)", number: "711" },
    ],
    note: "Phone hours: Monday–Friday, 7 a.m.–7 p.m. Interpretation in over 150 languages by phone. Old address /mc311/ redirects here.",
  },
  mc311AllServices: {
    url: "https://www3.montgomerycountymd.gov/311/AllDepartments.aspx",
    title: "Browse all MC311 services",
    sourceUrl: "https://www.montgomerycountymd.gov/mc311-contact-center",
    retrievedDate: D,
    note: "Lists MC311 services by department, with a knowledge-base search.",
  },
  mc311HowToRequest: {
    url: "https://www.montgomerycountymd.gov/mc311-contact-center/about-mc311/how-create-request-service",
    title: "How to create an MC311 request for service",
    sourceUrl: "https://www.montgomerycountymd.gov/mc311-contact-center",
    retrievedDate: D,
  },
  mc311Status: {
    url: "https://www3.montgomerycountymd.gov/311/CheckStatus.aspx",
    title: "Check MC311 request status",
    sourceUrl: "https://www.montgomerycountymd.gov/mc311-contact-center",
    retrievedDate: D,
    note: "Needs the service request number and the email address used on the request. Old address status.aspx redirects here.",
  },
  monty: {
    url: "https://www.montgomerycountymd.gov/mc311-contact-center/monty-20-video-frequently-asked-questions",
    title: "Monty 2.0 — the County's AI assistant (chat, video & FAQ)",
    sourceUrl: "https://www.montgomerycountymd.gov/mc311-contact-center/monty-20-video-frequently-asked-questions",
    retrievedDate: D,
    note: "The Monty chat window opens on this page. Per the FAQ: available 24/7, not for emergencies, and it replies in the language the conversation is started in.",
  },
  alertMontgomery: {
    url: "https://www.montgomerycountymd.gov/office-emergency-management-homeland-security/get-emergency-alerts",
    title: "Alert Montgomery — get emergency alerts",
    sourceUrl: "https://www.montgomerycountymd.gov/office-emergency-management-homeland-security/get-emergency-alerts",
    retrievedDate: D,
    note: "alert.montgomerycountymd.gov redirects here. Alerts by text, email or voice: government/school status, weather, infrastructure (water/power), severe traffic.",
  },
  councilMeetings: {
    url: "https://www.montgomerycountymd.gov/government/legislative-branch/county-council/council-meetings-agendas",
    title: "County Council meetings and agendas",
    sourceUrl: "https://www.montgomerycountymd.gov/government/legislative-branch/county-council/council-meetings-agendas",
    retrievedDate: D,
    note: "Old address /council/ondemand redirects here. Staff reports generally posted three business days before a meeting; video typically within 24 hours.",
  },
  councilLive: {
    url: "https://montgomerycountymd.granicus.com/ViewPublisher.php?view_id=169",
    title: "Watch Council meetings live or on demand",
    sourceUrl: "https://www.montgomerycountymd.gov/government/legislative-branch/county-council/council-meetings-agendas",
    retrievedDate: D,
    note: "This player is embedded on the Council's meetings page; it lists upcoming sessions (\"Watch Now\") and archived video.",
  },
  council: {
    url: "https://www.montgomerycountymd.gov/government/legislative-branch/county-council",
    title: "Montgomery County Council",
    sourceUrl: "https://www.montgomerycountymd.gov/government/legislative-branch/county-council",
    retrievedDate: D,
  },
  countyCalendar: {
    url: "https://www.montgomerycountymd.gov/calendar",
    title: "County Calendar",
    sourceUrl: "https://www.montgomerycountymd.gov/calendar",
    retrievedDate: D,
    note: "Filter by keyword, dates, category, age and service area.",
  },
  libraries: {
    url: "https://www.montgomerycountymd.gov/montgomery-county-public-libraries",
    title: "Montgomery County Public Libraries",
    sourceUrl: "https://www.montgomerycountymd.gov/montgomery-county-public-libraries",
    retrievedDate: D,
  },
  libraryEvents: {
    url: "https://mcpl.libnet.info/events",
    title: "Library events today",
    sourceUrl: "https://www.montgomerycountymd.gov/montgomery-county-public-libraries",
    retrievedDate: D,
    note: "Opens on today's events.",
  },
  recreation: {
    url: "https://www.montgomerycountymd.gov/montgomery-county-recreation",
    title: "Montgomery County Recreation",
    sourceUrl: "https://www.montgomerycountymd.gov/montgomery-county-recreation",
    retrievedDate: D,
    phones: [{ label: "Recreation", number: "240-777-6840" }],
  },
  activeMontgomery: {
    url: "https://mdmontgomeryctyweb.myvscloud.com/webtrac/web/splash.html",
    title: "ActiveMONTGOMERY — register for activities",
    sourceUrl: "https://www.montgomerycountymd.gov/montgomery-county-recreation",
    retrievedDate: D,
    note: "This exact link is on the Recreation page, but the registration site blocks automated checks (HTTP 403). Open it by hand to confirm it loads.",
    needsVerification: true,
  },
  rideOn: {
    url: "https://www.montgomerycountymd.gov/department-transportation/ride-montgomery-county",
    title: "Ride On bus: routes, schedules, fares and service changes",
    sourceUrl: "https://www.montgomerycountymd.gov/department-transportation/ride-montgomery-county",
    retrievedDate: D,
    note: "Ride On fares are zero, per the Fares section of this page.",
  },
  rideOnTripPlanning: {
    url: "https://www.montgomerycountymd.gov/department-transportation/ride-montgomery-county/ride-trip-planning-tools",
    title: "Ride On trip planning & real-time tools",
    sourceUrl: "https://www.montgomerycountymd.gov/department-transportation/ride-montgomery-county/ride-trip-planning-tools",
    retrievedDate: D,
    note: "Trip Planner app plus Ride On Real Time (bus locations and estimated arrival times).",
  },
  collectionDay: {
    url: "https://apps.montgomerycountymd.gov/DEPcollectionday/",
    title: "Look up your recycling & trash collection day",
    sourceUrl: "https://apps.montgomerycountymd.gov/DEPcollectionday/",
    retrievedDate: D,
  },
  bulkTrash: {
    url: "https://www.montgomerycountymd.gov/bulk-trash-pick-request",
    title: "Bulk trash pick-up",
    sourceUrl: "https://www.montgomerycountymd.gov/bulk-trash-pick-request",
    retrievedDate: D,
    note: "Homes with County trash service get 5 bulk pickups a year. Request by 11:59 PM the day before regular pickup; items at the curb by 7:00 AM. Changes and cancellations by calling 311 by 7:00 PM the business day before.",
  },
  bulkTrashRequest: {
    url: "https://www3.montgomerycountymd.gov/311/SolutionView.aspx?SolutionId=1-17LFVN",
    title: "MC311 — bulk trash service request",
    sourceUrl: "https://www.montgomerycountymd.gov/bulk-trash-pick-request",
    retrievedDate: D,
  },
  potholes: {
    url: "https://www3.montgomerycountymd.gov/311/SolutionView.aspx?SolutionId=1-234ONR",
    title: "MC311 — pothole repair (County roads)",
    sourceUrl: "https://www3.montgomerycountymd.gov/311/SolutionView.aspx?SolutionId=1-234ONR",
    retrievedDate: D,
    phones: [{ label: "State highways (e.g. Rt. 355) — MD State Highway Administration", number: "301.513.7300" }],
    note: "The short address /potholes redirects here. Numbered state routes go to the Maryland State Highway Administration; roads in Rockville and Gaithersburg go to those cities.",
  },
  permits: {
    url: "https://www.montgomerycountymd.gov/department-permitting-services",
    title: "Department of Permitting Services",
    sourceUrl: "https://www.montgomerycountymd.gov/department-permitting-services",
    retrievedDate: D,
    phones: [{ label: "Permitting Services", number: "240-777-0311" }],
    note: "Old address /DPS/Services/eServices.html redirects here. Online services: apply & ePay, schedule inspections, check permit status, request records.",
  },
  permitsLogin: {
    url: "https://permittingservices.montgomerycountymd.gov/account/Login.aspx",
    title: "DPS — Apply & ePay",
    sourceUrl: "https://www.montgomerycountymd.gov/department-permitting-services",
    retrievedDate: D,
  },
  dhhs: {
    url: "https://www.montgomerycountymd.gov/department-health-human-services/contact-department-health-human-services",
    title: "Contact Health and Human Services (DHHS)",
    sourceUrl: "https://www.montgomerycountymd.gov/department-health-human-services/contact-department-health-human-services",
    retrievedDate: D,
    phones: [
      { label: "General information", number: "311" },
      { label: "From outside the County", number: "240-777-0311" },
    ],
  },
  crisisCenter: {
    url: "https://www.montgomerycountymd.gov/department-health-human-services/about-us/behavioral-health-crisis-services/crisis-center",
    title: "24-Hour Crisis Center",
    sourceUrl: "https://www.montgomerycountymd.gov/department-health-human-services/about-us/behavioral-health-crisis-services/crisis-center",
    retrievedDate: D,
    phones: [
      { label: "24-Hour Crisis Center", number: "240-777-4000" },
      { label: "TTY", number: "240-777-4815" },
      { label: "TTY: Maryland Relay", number: "711" },
    ],
    note: "Free phone and walk-in crisis services 24/7 at 1301 Piccard Drive, Rockville, for County residents of all ages. Staff speak Spanish, Farsi and Mandarin, plus a language line.",
  },
  petLicense: {
    url: "https://www.montgomerycountymd.gov/animal-services-adoption-center/pet-licensing",
    title: "Pet licensing (Animal Services)",
    sourceUrl: "https://www.montgomerycountymd.gov/animal-services-adoption-center/pet-licensing",
    retrievedDate: D,
    phones: [{ label: "Animal Services and Adoption Center", number: "240.773.5900" }],
    note: "Rockville and Gaithersburg residents license through their cities.",
  },
  openDataMC311: {
    url: "https://data.montgomerycountymd.gov/d/jrcn-in39",
    title: "MC311 service requests (County open data)",
    sourceUrl: "https://data.montgomerycountymd.gov/d/jrcn-in39",
    retrievedDate: D,
    note: "Public view \"MC311ServiceRequests-API\": all MC311 requests since July 1, 2012, updated daily. Its parent dataset (xtyh-brr2) now asks for a login.",
  },
  communityConnect: {
    url: "https://communityconnect.montgomerycountymd.gov/",
    title: "Community Connect Portal (DHHS benefits)",
    sourceUrl: "https://www.montgomerycountymd.gov/department-health-human-services/about-us/public-health-services-phs/medical-care-uninsured-children-care-kids",
    retrievedDate: D,
    note: "DHHS portal to apply for and manage County Health Programs (e.g. Care for Kids, Dental), Rental Assistance and Child Care Supports.",
  },
  languagePolicy: {
    url: "https://www.montgomerycountymd.gov/government/policies/language-translations",
    title: "County website translation notice",
    sourceUrl: "https://www.montgomerycountymd.gov/government/policies/language-translations",
    retrievedDate: D,
    note: "Says to contact MC311 if a translation of the County website is hard to use or seems inaccurate.",
  },
} satisfies Record<string, OfficialLink>;

export type LinkId = keyof typeof RAW;

export const LINKS: Record<LinkId, OfficialLink> = RAW;

/**
 * Where "recommended by the County Executive's transition team" comes from.
 * Not a County page: the County-hosted copy
 * (/office-county-executive/about-office-county-executive/first-100-days-recommendations)
 * returned 404 on 2026-12-17. The transition's own site publishes the report; the
 * County's Our Moment Montgomery page is the official home of the transition.
 */
export const TRANSITION_SOURCE = {
  url: "https://www.willjawando.com/transition/recommendations/",
  title: "Our Moment Montgomery — Transition Committee Recommendations (December 2026)",
  countyPage: "https://www.montgomerycountymd.gov/office-county-executive/our-moment-montgomery",
  retrievedDate: D,
  item: "Build Connected Montgomery, a countywide resident app (A Government That Works for All)",
  note: "Published as proposed priorities for the first 100 days: a starting point for the County Executive's consideration, not a decision.",
} as const;
