/**
 * Client projects shown on /portalstride. Add new ones at the top.
 * Only list what was really built, and only link to sites that are online.
 */
export type Project = {
  name: string; kind: string; title: string; text: string; points: string[]
  /** Leave out when there is nothing online to open, and say why in `note`. */
  url?: string; note?: string
  /** Name of the pictures in public/portalstride: name-640.webp, name-960.webp and name-1360.webp (16:10). Without one, the name is shown on a coloured panel. */
  image?: string
}

export const PROJECTS: Project[] = [
  {
    name: "Asli Attar", kind: "Wholesale store", url: "https://asliattar.com", image: "asli-attar",
    title: "A perfume wholesaler with a store of its own",
    text: "They sold through marketplaces. Now buyers around the world order from their own store, in rupees, dollars or euros.",
    points: ["A separate price for each market", "Six languages, including Arabic", "Whole catalogue uploaded from a spreadsheet", "Orders, tracking, offers and staff access in one admin"],
  },
  {
    name: "Sneh Travel", kind: "Agent booking portal", url: "https://snehtravels.com", image: "sneh-travel",
    title: "A travel company whose agents sign in to book",
    text: "Agents apply, the owner approves them, and each one builds quotes from prices the owner controls.",
    points: ["A quote builder that prices as you type", "Branded quotations for the agent's client", "Bank transfers with proof uploaded and checked", "Itemised invoices"],
  },
  {
    name: "Thyrocare Lucknow", kind: "Diagnostic centre", url: "https://thyrocarelucknow.com", image: "thyrocare-lucknow",
    title: "Blood tests booked from home",
    text: "Patients of this authorised service centre choose a health check and ask for a home visit. The centre sees every request in one inbox.",
    points: ["Prescription photos only signed-in staff can open", "Requests go to WhatsApp and to the inbox", "Tests, packages and text the centre edits itself"],
  },
  {
    name: "Life of KittuKun", kind: "Learning platform", url: "https://www.lifeofkittukun.com", image: "kittukun",
    title: "A YouTube teacher's whole business on one site",
    text: "Students book live sessions, buy study guides and find universities and scholarships in Japan.",
    points: ["Booking and payment for live sessions", "Student accounts with receipts and downloads", "A directory of 207 universities", "A private dashboard to run it all"],
  },
  {
    name: "MyLoanWala", kind: "Loan marketplace", url: "https://myloanwala.com", image: "myloanwala",
    title: "Two loan brands run from one system",
    text: "Customers apply online, the team assigns each application, and partners update its progress from their own dashboard.",
    points: ["Partner sign-up and dashboard", "Applications assigned and exported by the team", "Second brand, Best Home Loan India, on the same system"],
  },
  {
    name: "LoanSparrow", kind: "Website and app", url: "https://loansparrow.com", image: "loansparrow",
    title: "Compare loans on the web or a phone",
    text: "The customer website, dashboard and partner screens, plus a matching app.",
    points: ["Android and iPhone app, built in Flutter", "Customer dashboard and partner screens"],
  },
  {
    name: "CredMantra", kind: "Website and app", url: "https://credmantra.com", image: "credmantra",
    title: "A finance brand with a card you can spin",
    text: "The website and customer screens for a loan and credit-health service, with a live 3D card.",
    points: ["Android and iPhone app, built in Flutter", "Eligibility, offers and credit health screens"],
  },
  {
    name: "Ivaan Escapes", kind: "Travel website", url: "https://www.ivaanescapes.com", image: "ivaan-escapes",
    title: "Holidays you can plan by asking",
    text: "A travel website with an AI assistant that suggests packages and passes the enquiry to WhatsApp.",
    points: ["AI trip assistant", "Pages for travel partners"],
  },
  {
    name: "Dremz Destination", kind: "Travel website", url: "https://www.dremzdestination.com", image: "dremz",
    title: "Tour packages that lead to a conversation",
    text: "Packages, hotels and travel guides, with every page leading to an enquiry.",
    points: ["Packages and hotel listings", "Enquiry forms and WhatsApp"],
  },
  {
    name: "Aakash Aggregators", kind: "Financial services", url: "https://www.aakashaggregators.com", image: "aakash",
    title: "A financial adviser's site with live market tools",
    text: "Services and advice, next to tools visitors can use straight away.",
    points: ["Live share price search", "Investment calculator"],
  },
]

/** Client projects that are not online right now. */
export const MORE: Project[] = [
  { name: "4 Seasons Holidays", kind: "Travel website", image: "four-seasons", title: "A holiday company's new website", text: "Destinations, trips and a travel blog, ready for the company to open.", points: [], note: "Launching soon" },
  { name: "Fizala Khan", kind: "Journalist's website", image: "fizala", title: "A newsroom for one reporter", text: "A Kashmiri journalist can write, publish and organise articles without a developer.", points: [], note: "Not online at the moment" },
  { name: "Lead generation tool", kind: "Sales software", image: "leads", title: "Finds businesses, then writes to them", text: "Searches for companies by industry and place, keeps them in one list and runs email and WhatsApp campaigns.", points: [], note: "Private tool" },
  { name: "Ashoka Agricultural Store", kind: "Building supplies", image: "ashoka", title: "Cement and steel, shown properly", text: "Products, a gallery and a chat assistant for a building-materials supplier.", points: [], note: "Not online at the moment" },
]

/** My own apps, not client work. */
export const OWN: Project[] = [
  {
    name: "Ferry", kind: "Mac, Windows and Android", url: "https://ferry.nahraf.tech", image: "ferry",
    title: "Send a file to any device nearby",
    text: "Moves files, folders and text between computers and phones over your own Wi-Fi, without a cloud or a cable.", points: [],
  },
  {
    name: "SyncSpeaker", kind: "Android", url: "https://syncspeaker.nahraf.tech", image: "syncspeaker",
    title: "Many phones, one loud speaker",
    text: "Plays the same song on every phone in the room at the same moment.", points: [],
  },
  {
    name: "TnP Student", kind: "Android", url: "https://tnp.nahraf.tech", image: "tnp",
    title: "Placement alerts for students",
    text: "Tells students the moment a new company is listed, and checks whether they can apply.", points: [],
  },
  {
    name: "VidGrab", kind: "Android", url: "https://vidgrab.nahraf.tech", image: "vidgrab",
    title: "Save a video to your phone",
    text: "Downloads run on the phone itself, with a choice of quality, sound only, pause and resume.", points: [],
  },
  {
    name: "AnyTime", kind: "Android",
    title: "A video player built from scratch",
    text: "Picks up where you left off, plays in a floating window and keeps downloads for offline.", points: [], note: "Personal project",
  },
  {
    name: "AnimeTime", kind: "Android",
    title: "An app for following anime",
    text: "Seasons in one place, a language choice that sticks, and the next episode ready to play.", points: [], note: "Personal project",
  },
  {
    name: "CGPA Checker", kind: "Web tool",
    title: "Hours of spreadsheet checking, gone",
    text: "Reads an Excel, CSV or PDF shortlist and fills in the missing column for every name.", points: [], note: "For my university",
  },
]

/** Set this when the Portalstride demos are online. Until then the page leaves the button out. */
export const DEMO_URL = ""
export const EMAIL = "farhan.techcareer@gmail.com"
export const LINKEDIN = "https://www.linkedin.com/in/nahrafxd"
/** Country code and number, digits only, such as "919876543210". Leave empty to hide the WhatsApp link. */
export const WHATSAPP = ""
