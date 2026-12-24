export type DonationTier = {
  amount: number;
  label: string;
  impact: string;
};

export const donationTiers: DonationTier[] = [
  {
    amount: 199,
    label: "A chai & a thank you",
    impact: "Covers a month of build minutes for test builds.",
  },
  {
    amount: 499,
    label: "Keep the lights on",
    impact: "Helps pay for hosting, domains and release signing.",
  },
  {
    amount: 999,
    label: "Testing device fund",
    impact: "Puts a real Android TV or budget phone in the test lab.",
  },
  {
    amount: 2499,
    label: "Veda champion",
    impact: "Backs a full release cycle — playback, polish and accessibility.",
  },
];

export const allocation = [
  {
    label: "Development & playback testing",
    percent: 35,
    detail: "Playback fixes, quality checks and the people who write the code.",
    color: "#ff7a5c",
  },
  {
    label: "Devices & infrastructure",
    percent: 30,
    detail: "Test devices, build pipelines, domains and hosting for this site.",
    color: "#ffbf69",
  },
  {
    label: "Design & accessibility",
    percent: 20,
    detail: "Interface polish, captions, keyboard navigation and contrast.",
    color: "#45c8d8",
  },
  {
    label: "Community & documentation",
    percent: 15,
    detail: "The Veda Guide, translations and moderation tools.",
    color: "#9a8cff",
  },
] as const;

export const supportNeeds = [
  {
    title: "Real devices, not emulators",
    text: "Every release is tested on actual phones, Android TV boxes, Chromecast, Windows, Mac and Linux machines before it reaches Stable.",
  },
  {
    title: "No ads, no data selling",
    text: "Veda has no advertising SDKs and nothing to sell about you. Donations are the only reason the project can stay that way.",
  },
  {
    title: "No paywalls, ever",
    text: "Supporters do not unlock secret features — every feature is free for everyone. Donations simply keep the project independent.",
  },
] as const;

export const donateFaqs = [
  {
    question: "Is donating required to use Veda?",
    answer:
      "Not at all. Veda is free and every feature is included for everyone. Donations are a voluntary way to keep the project independent, ad-free and improving.",
  },
  {
    question: "Do supporters get extra features?",
    answer:
      "No. There are no paywalled features and no premium tier. Supporters get early access to Beta builds alongside everyone else in the Beta channel, plus our genuine gratitude.",
  },
  {
    question: "Which payment methods can I use?",
    answer:
      "The checkout is handled by our payment partner — typically UPI, cards, net banking and wallets through Razorpay. If a second support link is configured, it may offer international cards or memberships. Veda never sees or stores your card details.",
  },
  {
    question: "Can I donate monthly?",
    answer:
      "If the configured checkout supports recurring payments, the Monthly option explains what happens when you continue. When it does not, the button simply opens a secure one-time checkout instead — no surprises.",
  },
  {
    question: "I cannot donate. How else can I help?",
    answer:
      "Share Veda with a friend who loves films, test Beta builds and report bugs with clean logs, answer questions in the community, or write a guide chapter or plugin. All of those matter just as much.",
  },
] as const;
