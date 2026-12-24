export const communityStats = [
  { value: "2.4k+", label: "film lovers in the community", detail: "Sharing setups, fixes and what to watch next." },
  { value: "1.2k+", label: "beta testers", detail: "Trying pre-releases and reporting issues before stable." },
  { value: "90+", label: "contributors & translators", detail: "Developers, designers, testers and writers credited in releases." },
];

export type ContributeWay = {
  id: string;
  icon: "message" | "bug" | "code" | "star" | "heart" | "share";
  title: string;
  text: string;
  href?: string;
  linkLabel: string;
};

export const contributeWays: ContributeWay[] = [
  {
    id: "help",
    icon: "message",
    title: "Help someone in the community",
    text: "Answer a question, share a setup that works well or point someone to the right guide chapter. Most support happens between people who love the same films.",
    href: "/guide/troubleshooting",
    linkLabel: "Browse troubleshooting",
  },
  {
    id: "beta",
    icon: "bug",
    title: "Test beta builds",
    text: "Opt in to the Beta channel, try upcoming features early and send clean logs when something misbehaves.",
    href: "/guide/beta-updates",
    linkLabel: "Join the beta channel",
  },
  {
    id: "plugins",
    icon: "code",
    title: "Build a custom plugin",
    text: "Write a plugin source for a library or service you are authorised to use, or improve the plugin API with the team.",
    href: "/guide/create-plugin",
    linkLabel: "Read the plugin guide",
  },
  {
    id: "report",
    icon: "bug",
    title: "Report bugs properly",
    text: "A clear reproduction plus one exported log can get a playback, casting or download bug fixed in days.",
    href: "/guide/report-bugs",
    linkLabel: "How to report a bug",
  },
  {
    id: "support",
    icon: "heart",
    title: "Support the project",
    text: "Donations cover testing devices, hosting and the time it takes to keep every platform on the same release.",
    href: "/donate",
    linkLabel: "Become a supporter",
  },
  {
    id: "share",
    icon: "share",
    title: "Tell a friend who loves movies",
    text: "Sharing Veda with one person who will actually use it is worth more than any advert we could ever run.",
    linkLabel: "Share Veda",
  },
];

export const communityValues = [
  {
    title: "Be kind first",
    text: "People arrive here from every device, language and level of technical confidence. Assume good intent and explain without condescension.",
  },
  {
    title: "Respect creators",
    text: "Veda is a player, not a content source. Do not share or request links to media you do not own or are not authorised to access.",
  },
  {
    title: "Privacy is everyone's",
    text: "Never post someone else's logs, viewing history or personal details publicly. Logs are privacy-filtered, but read before you share.",
  },
  {
    title: "Show your work",
    text: "For bugs, include steps and a log. For plugin ideas, share what you built and how it is meant to be used. Good detail gets fixes faster.",
  },
];

export const betaChecklist = [
  "Export a backup from Settings → Data management before switching channels.",
  "Switch to Beta in Settings → About & updates → Update channel.",
  "When something breaks, clear old logs, turn on Detailed logging, reproduce once and export right away.",
  "Include your device, OS version and the exact steps when you post in the community.",
] as const;

export const communityFaqs = [
  {
    question: "Where does the community hang out?",
    answer:
      "Most conversations happen in our Discord community, with longer bug reports and plugin discussion on GitHub. When those links are not configured yet on this site, the buttons tell you honestly — and the contact form below still reaches us by email if an address is set.",
  },
  {
    question: "Do I need to know how to code to contribute?",
    answer:
      "No. Answering questions, testing beta builds, writing clearer guide steps, translating strings or simply sharing Veda with a friend all make a real difference. Every release credits testers and translators too.",
  },
  {
    question: "How do contributors get credited?",
    answer:
      "Contributors are credited in release notes for the work they ship. If you have contributed and would like your name, handle or link adjusted, send us a message and we will sort it.",
  },
  {
    question: "Can I request a new feature or source?",
    answer:
      "Yes — ask in the community or open a discussion on GitHub. Requests that come with a clear use case, a few upvotes and a willingness to test a beta get picked up fastest.",
  },
] as const;
