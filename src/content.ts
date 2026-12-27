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
  /** Replaces "Open the live app" on the button. */
  liveLabel?: string;
  status?: "In development" | "Coming soon" | "Live, private access";
  /** Real usage, shown on the card and project page. */
  usage?: string;
  /** Put images in /public/projects and set this to e.g. "/projects/pathward.jpg". */
  screenshot: string;
  /** More screenshots for the project page. Use made-up people and companies only. */
  gallery?: { src: string; alt: string; caption: string }[];
  /** Set for tall phone screenshots, shown three across. */
  phoneGallery?: boolean;
  colors: { bg: string; ink: string; pop: string };
};

export const projects: Project[] = [
  {
    slug: "cohd",
    name: "Cohd",
    kind: "Web app",
    summary: "A learning portal where cohorts take a course together and coaches keep everyone on track.",
    problem:
      "Group courses scatter fast: lessons in one place, attendance in another, reminders in someone's inbox. Cohd gives participants, coaches and admins one place to run the whole program.",
    built: [
      "Courses, lessons, quizzes, reflections and graduation certificates",
      "Attendance, scheduling and cohort reports for the people running it",
      "Email and text reminders that participants opt into",
    ],
    role: "Designed and built by me.",
    hard: {
      title: "One curriculum, many cohorts",
      body: "Cohorts first shared a single course, so one group's changes could touch another's. I gave each cohort its own curriculum and carried existing participants' work across.",
    },
    tech: ["Next.js", "React", "TypeScript", "Postgres", "Drizzle", "S3 storage", "Railway"],
    liveUrl: "",
    status: "Live, private access",
    usage: "50 active cohorts across 9 companies",
    screenshot: "/projects/cohd/admin.png",
    gallery: [
      {
        src: "/projects/cohd/cohort.png",
        alt: "A cohort page with the weekly curriculum on the left and an email composer on the right",
        caption: "Plan the course and message the group from one page.",
      },
      {
        src: "/projects/cohd/attendance.png",
        alt: "An attendance list with present and absent buttons and a button to email absentees",
        caption: "Take attendance, then email everyone who missed it.",
      },
      {
        src: "/projects/cohd/quiz.png",
        alt: "A quiz review queue with submissions awaiting review at the top",
        caption: "See what needs review first.",
      },
    ],
    colors: { bg: "#ffd136", ink: "#1e4d82", pop: "#eb2120" },
  },
  {
    slug: "good-dog",
    name: "Good Dog",
    kind: "Demo project",
    summary: "Online booking for a mobile dog groomer. The business is made up, but the app works, so try both sides of it.",
    problem:
      "A groomer can't answer the phone with a wet dog in the tub. Good Dog lets customers book and pay a deposit on their own, and the day's schedule fills itself in. The same idea fits cleaners, detailers and repair companies.",
    built: [
      "Booking with prices and times that adjust to the dog",
      "Card deposits and refunds through Stripe, in test mode so no real money moves",
      "An owner's calendar for moving visits, cancelling them and blocking time off",
    ],
    role: "Designed and built by me.",
    hard: {
      title: "Never booked twice",
      body: "Two people can tap the same time at the same moment. The database itself refuses the second booking, and it counts the drive between visits too.",
    },
    tech: ["Next.js", "React", "TypeScript", "Postgres", "Drizzle", "Tailwind CSS", "Stripe", "Railway"],
    liveUrl: "https://demo.1upengineering.com",
    liveLabel: "Try it yourself",
    screenshot: "/projects/good-dog/cover.jpg",
    gallery: [
      {
        src: "/projects/good-dog/owner.jpg",
        alt: "The owner's calendar for one day, with a new booking for Maple selected and its details beside it",
        caption: "A new booking lands on the owner's calendar, deposit already paid.",
      },
      {
        src: "/projects/good-dog/book.jpg",
        alt: "The booking form with a full groom and a time chosen, and a summary showing the total and deposit",
        caption: "Customers only see times that really fit.",
      },
      {
        src: "/projects/good-dog/confirmed.jpg",
        alt: "A confirmation page for Maple with previews of the email and text message",
        caption: "The confirmation email and reminder text, shown as previews.",
      },
    ],
    colors: { bg: "#8ed1fc", ink: "#14284b", pop: "#d9f24b" },
  },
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
    screenshot: "/projects/kith/cover.png",
    phoneGallery: true,
    gallery: [
      {
        src: "/projects/kith/discover.png",
        alt: "A profile card for Elena showing four shared interests, a rounded distance and a Wave button",
        caption: "See what you have in common before you say hello.",
      },
      {
        src: "/projects/kith/events.png",
        alt: "A list of nearby meetups with dates, spaces left and which friends are going",
        caption: "Find small plans nearby, and see which friends are going.",
      },
      {
        src: "/projects/kith/chat.png",
        alt: "A chat arranging a board game night, with a prompt asking if the two people have met up yet",
        caption: "Make a plan, then tell Kith if you met up.",
      },
    ],
    colors: { bg: "#e4572e", ink: "#fff8f0", pop: "#ffd9a0" },
  },
  {
    slug: "ticketing",
    name: "Ticketing",
    kind: "Internal tool",
    summary: "One support inbox for every product I run, replacing a paid ticketing service.",
    problem:
      "Several products mean several support inboxes, and that's how messages get lost. This brings them together. Customers just send an email, and there's no password for them to remember.",
    built: [
      "Emails that become tickets, sorted by project",
      "A customer portal for each project, opened with an emailed link",
      "Agent accounts with two-step sign-in, limited to the projects they're assigned",
      "Response times counted in business hours, skipping weekends and holidays",
    ],
    role: "Designed and built by me.",
    hard: {
      title: "Never losing a message",
      body: "Email delivery can fail halfway. A recovery job retries failed messages and picks up missed ones, without storing the same email twice.",
    },
    tech: ["Next.js", "React", "TypeScript", "Postgres", "Drizzle", "Better Auth", "Resend", "Railway"],
    liveUrl: "",
    status: "Live, private access",
    screenshot: "/projects/ticketing/tickets.png",
    gallery: [
      {
        src: "/projects/ticketing/ticket.png",
        alt: "A ticket about a delivery address, with the conversation, a reply box and the ticket's status and customer beside it",
        caption: "Read the conversation, reply and set the status in one place.",
      },
      {
        src: "/projects/ticketing/customer.png",
        alt: "The same ticket in the customer's portal, marked as waiting for their reply",
        caption: "Customers see the same ticket in plainer words.",
      },
      {
        src: "/projects/ticketing/unsorted.png",
        alt: "An unsorted ticket with a menu for choosing which project it belongs to",
        caption: "Email sent to the wrong address still gets seen and sorted.",
      },
    ],
    colors: { bg: "#9fd8c4", ink: "#0b3236", pop: "#ff6b52" },
  },
];

export const services = [
  { name: "Booking and payments", body: "Let customers book and pay online while you get on with the work.", proof: "good-dog" },
  { name: "Web apps", body: "Customer portals, platforms and products, from first sketch to launch.", proof: "cohd" },
  { name: "Mobile apps", body: "One codebase for iPhone and Android.", proof: "kith" },
  { name: "Internal tools", body: "Software that replaces the spreadsheet, or the subscription, your team has outgrown.", proof: "ticketing" },
];
