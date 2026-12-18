import type { LinkId } from "./links";

export type CategoryId =
  | "trash"
  | "roads"
  | "transit"
  | "health"
  | "pets"
  | "permits"
  | "community"
  | "safety"
  | "government";

export type Service = {
  id: string;
  title: string;
  category: CategoryId;
  /** One plain-language sentence. */
  summary: string;
  /** Extra words people actually type. */
  keywords: string[];
  linkId: LinkId;
};

export const CATEGORIES: { id: CategoryId; label: string }[] = [
  { id: "trash", label: "Trash & recycling" },
  { id: "roads", label: "Roads & sidewalks" },
  { id: "transit", label: "Getting around" },
  { id: "health", label: "Health & human services" },
  { id: "pets", label: "Pets & animals" },
  { id: "permits", label: "Permits & licenses" },
  { id: "community", label: "Libraries & recreation" },
  { id: "safety", label: "Emergencies & alerts" },
  { id: "government", label: "Council & government" },
];

/** Directory order = display order when no search query. */
export const SERVICES: Service[] = [
  {
    id: "collection-day",
    title: "Find my trash and recycling day",
    category: "trash",
    summary: "Enter your address to see which day your trash and recycling are picked up.",
    keywords: ["garbage", "recycling", "pickup day", "collection", "schedule", "bins"],
    linkId: "collectionDay",
  },
  {
    id: "bulk-trash",
    title: "Schedule a bulk trash pickup",
    category: "trash",
    summary: "Homes with County trash service get up to 5 bulk pickups a year for large items like furniture. Request by 11:59 PM the day before your regular pickup.",
    keywords: ["bulky", "furniture", "couch", "sofa", "mattress", "appliance", "large items", "scrap"],
    linkId: "bulkTrashRequest",
  },
  {
    id: "pothole-repair",
    title: "Report a pothole or road damage",
    category: "roads",
    summary: "Tell the County about potholes on County roads. State routes like Rt. 355 go to the State Highway Administration; Rockville and Gaithersburg handle their own roads.",
    keywords: ["road repair", "street repair", "pavement", "road damage", "crack"],
    linkId: "potholes",
  },
  {
    id: "mc311-request",
    title: "Make a 311 service request",
    category: "roads",
    summary: "Browse MC311 services by County department, or search them, to find the right request form.",
    keywords: ["311", "streetlight", "tree", "sidewalk", "complaint", "service request", "report"],
    linkId: "mc311AllServices",
  },
  {
    id: "mc311-status",
    title: "Check on a 311 request",
    category: "government",
    summary: "Look up a request you already made with MC311. You need the request number and the email address you gave.",
    keywords: ["status", "tracking", "follow up", "311", "case number"],
    linkId: "mc311Status",
  },
  {
    id: "ride-on",
    title: "Ride On bus",
    category: "transit",
    summary: "Routes, schedules, fares and service changes for the County's Ride On bus. Ride On fares are currently zero.",
    keywords: ["bus", "transit", "schedule", "route", "fare", "public transportation"],
    linkId: "rideOn",
  },
  {
    id: "ride-on-realtime",
    title: "Plan a bus trip and see real-time arrivals",
    category: "transit",
    summary: "Ride On's Trip Planner and Ride On Real Time, which shows bus locations and estimated arrival times.",
    keywords: ["bus tracker", "real time", "next bus", "trip planner", "arrival"],
    linkId: "rideOnTripPlanning",
  },
  {
    id: "dhhs",
    title: "Health and Human Services",
    category: "health",
    summary: "Help with food, health care, benefits, crisis support and family services. Call 311 to start.",
    keywords: ["benefits", "food assistance", "snap", "medicaid", "social services", "dhhs"],
    linkId: "dhhs",
  },
  {
    id: "community-connect",
    title: "Apply for County health, rent and child care programs",
    category: "health",
    summary: "Apply for and manage some County benefits online through the DHHS Community Connect Portal, such as Care for Kids, dental care, rental assistance and child care help.",
    keywords: ["apply for benefits", "community connect", "rental assistance", "rent help", "child care", "care for kids", "dental", "housing help"],
    linkId: "communityConnect",
  },
  {
    id: "crisis-center",
    title: "24-Hour Crisis Center",
    category: "health",
    summary: "Free help 24 hours a day, by phone or walk-in in Rockville, for County residents in a mental health, substance use or other crisis. Call 240-777-4000. In an emergency, call 911.",
    keywords: ["mental health", "crisis", "suicide", "emergency help", "counseling", "hotline"],
    linkId: "crisisCenter",
  },
  {
    id: "pet-license",
    title: "License your dog or cat",
    category: "pets",
    summary: "Get a pet license online, by mail or in person. You need a current rabies certificate.",
    keywords: ["dog license", "cat license", "pet", "animal", "rabies tag"],
    linkId: "petLicense",
  },
  {
    id: "permits",
    title: "Permits and inspections",
    category: "permits",
    summary: "Apply for building, electrical and other permits, pay fees, schedule inspections and request records online.",
    keywords: ["building permit", "deck", "fence", "renovation", "inspection", "construction", "license"],
    linkId: "permits",
  },
  {
    id: "libraries",
    title: "Public libraries",
    category: "community",
    summary: "Branches, hours, library cards, e-books and programs for all ages.",
    keywords: ["library", "books", "library card", "ebooks", "study"],
    linkId: "libraries",
  },
  {
    id: "library-events",
    title: "Library events today",
    category: "community",
    summary: "Story times, classes and programs happening at library branches.",
    keywords: ["story time", "kids", "classes", "events", "library programs"],
    linkId: "libraryEvents",
  },
  {
    id: "recreation",
    title: "Recreation classes, camps and pools",
    category: "community",
    summary: "Find and register for classes, camps, sports and aquatics through ActiveMONTGOMERY.",
    keywords: ["camp", "swim", "pool", "sports", "class", "activemontgomery", "summer camp"],
    linkId: "activeMontgomery",
  },
  {
    id: "events",
    title: "County events calendar",
    category: "community",
    summary: "Upcoming County events you can filter by date, category, age and area.",
    keywords: ["events", "calendar", "things to do", "festival", "community"],
    linkId: "countyCalendar",
  },
  {
    id: "alert-montgomery",
    title: "Sign up for Alert Montgomery",
    category: "safety",
    summary: "Get emergency texts, calls and emails about weather, outages, road closures and closings.",
    keywords: ["emergency alerts", "notifications", "text alerts", "weather", "power outage", "school closing"],
    linkId: "alertMontgomery",
  },
  {
    id: "council-meetings",
    title: "Council meetings and agendas",
    category: "government",
    summary: "Agendas, staff reports and video for County Council and committee meetings.",
    keywords: ["council", "agenda", "hearing", "testify", "public hearing", "legislation"],
    linkId: "councilMeetings",
  },
  {
    id: "council-live",
    title: "Watch the Council live",
    category: "government",
    summary: "Stream Council sessions as they happen, or watch past sessions on demand.",
    keywords: ["live stream", "video", "watch", "council"],
    linkId: "councilLive",
  },
  {
    id: "mc311-contact",
    title: "Call or contact MC311",
    category: "government",
    summary: "Call 311 in the County or 240-777-0311 from anywhere, Monday–Friday 7 a.m.–7 p.m. TTY: Maryland Relay 711.",
    keywords: ["phone", "call", "contact", "help", "customer service", "question"],
    linkId: "mc311",
  },
];
