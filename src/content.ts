/** Everything the site says about you and your work. Edit this file to change it. */

export const site = {
  name: "Isaac Emery",
  title: "Founder & Engineer",
  email: "isaac@1upengineering.com",
  github: "https://github.com/blackedoutkeys",
  linkedin: "https://www.linkedin.com/in/isaacemery/",
  photo: "/isaac.png",
  pressKit: "/opera-press-kit.pdf",
};

export type Project = {
  slug: string;
  name: string;
  kind: string;
  summary: string;
  problem: string;
  built: string[];
  role: string;
  hard: { title: string; body: string };
  tech: string[];
  /** Leave empty to show `status` instead of a link. */
  liveUrl: string;
  status?: "In development" | "Coming soon" | "Live, private access";
  /** Real usage, shown on the card and project page. */
  usage?: string;
  /** Put images in /public/projects and set this to e.g. "/projects/pathward.jpg". */
  screenshot: string;
  colors: { bg: string; ink: string; pop: string };
};

export const projects: Project[] = [
  {
    slug: "pathward",
    name: "Pathward",
    kind: "Web app",
    summary: "Mentorship for career changers, matched with someone who has already made the switch.",
    problem:
      "Changing careers is lonely, and most networking doesn't help. Pathward pairs people with a mentor who has been there, then gives the two of them a shared place to set goals and see progress.",
    built: [
      "Mentor matching based on focus, schedule and working style",
      "Goals, reflections and progress shared between mentor and mentee",
      "Reporting and suspension tools to keep members safe",
    ],
    role: "Designed and built by me.",
    hard: {
      title: "Matches that explain themselves",
      body: "A ranked list means little if you can't see why. Every suggested mentor comes with plain reasons, such as what they help with and when they're free.",
    },
    tech: ["Next.js", "React", "TypeScript", "Postgres", "Drizzle", "Tailwind CSS"],
    liveUrl: "https://pathward-production.up.railway.app/",
    screenshot: "/projects/pathward.jpg",
    colors: { bg: "#e9e0f5", ink: "#2b2350", pop: "#ff7a59" },
  },
  {
    slug: "kith",
    name: "Kith",
    kind: "Mobile app",
    summary: "An app that helps adults make friends nearby, through shared interests and small meetups.",
    problem:
      "Making friends as an adult is hard, and most apps for meeting people are built for dating. Kith is only for friendship: find people near you, wave, and plan something small.",
    built: [
      "Nearby people ranked by shared interests, then distance",
      "Meetups, local events, chat and introductions through friends",
      "Blocking, reporting and two-step sign-in",
    ],
    role: "Designed and built by me.",
    hard: {
      title: "Nearby, without giving away where you live",
      body: "The database rounds each member's location to a grid of roughly one kilometre before saving it. Other people see a rounded distance and never a position.",
    },
    tech: ["React Native", "Expo", "TypeScript", "Supabase", "Postgres", "PostGIS"],
    liveUrl: "",
    status: "Coming soon",
    screenshot: "",
    colors: { bg: "#e4572e", ink: "#fff8f0", pop: "#ffd9a0" },
  },
  {
    slug: "ticketing",
    name: "Ticketing",
    kind: "Internal tool",
    summary: "One support inbox for every product I run, replacing a paid ticketing service.",
    problem:
      "Several products mean several support inboxes, and that's how messages get lost. This brings them together, with customers writing in by plain email and no account to create.",
    built: [
      "Incoming email received and stored for each project",
      "Agent accounts limited to the projects they're assigned",
      "Response times counted in business hours, skipping weekends and holidays",
    ],
    role: "Designed and built by me.",
    hard: {
      title: "Never losing a message",
      body: "Email delivery can fail halfway. A recovery job retries failed messages and picks up missed ones, without storing the same email twice.",
    },
    tech: ["Next.js", "React", "TypeScript", "Postgres", "Drizzle", "Resend"],
    liveUrl: "",
    screenshot: "",
    colors: { bg: "#9fd8c4", ink: "#0b3236", pop: "#ff6b52" },
  },
];

export const services = [
  { name: "Web apps", body: "Customer portals, platforms and products, from first sketch to launch.", proof: "pathward" },
  { name: "Mobile apps", body: "One codebase for iPhone and Android.", proof: "kith" },
  { name: "Internal tools", body: "Software that replaces the spreadsheet, or the subscription, your team has outgrown.", proof: "ticketing" },
];
