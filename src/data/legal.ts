export type LegalSection = {
  title: string;
  paragraphs: string[];
};

export type LegalDocument = {
  eyebrow: string;
  title: string;
  intro: string;
  updated: string;
  sections: LegalSection[];
};

export const privacyDocument: LegalDocument = {
  eyebrow: "Privacy Policy",
  title: "Your stories are yours. So is your data.",
  intro:
    "Veda is built privacy-first — for the app and for this website. This policy explains, in plain language, what we do not collect and the small amount of information that never leaves your device.",
  updated: "December 2026",
  sections: [
    {
      title: "1. The short version",
      paragraphs: [
        "Veda does not have advertising trackers, analytics SDKs or data brokers. We do not need to know who you are to help you watch what you love.",
        "This website is a showcase for the Veda app. It does not ask you to create an account, and it does not set advertising or cross-site tracking cookies.",
      ],
    },
    {
      title: "2. This website",
      paragraphs: [
        "When you visit this site, our hosting provider may process standard technical information — such as your IP address, browser type, requested page and time of request — solely to deliver the site, keep it secure and diagnose faults. This information is not used to build a profile of you.",
        "If you choose to copy or share a link, that action happens on your device. If you follow a link to a third-party store, community or donation page, you leave Veda's site and that service's own privacy policy applies.",
      ],
    },
    {
      title: "3. The Veda app",
      paragraphs: [
        "Your library sources, watch history, watchlist, downloads, playback preferences and profile settings are stored locally on your device. They are not uploaded to us.",
        "If you turn on cross-device sync, only the minimum information needed to resume playback and keep your watchlist aligned is encrypted and synced. You can disable sync or delete synced devices at any time from Settings → Privacy.",
        "Audio and subtitle preferences, including subtitle delay, are stored with the title so Veda can remember them the next time you press play. They stay on your device.",
      ],
    },
    {
      title: "4. Permissions the app may request",
      paragraphs: [
        "Storage access: used only to read the folders and files you choose and to save downloads.",
        "Local network access: used for casting to TVs and streaming from network drives you add yourself.",
        "Internet access: used to reach your own sources, fetch artwork and metadata, and check for updates.",
        "Notifications (optional): used only for download progress and new release alerts. You can decline or turn them off at any time.",
      ],
    },
    {
      title: "5. Third-party services",
      paragraphs: [
        "Veda can connect to sources, plugins and casting devices that you configure. Those services are operated by their own providers, and their privacy practices are their responsibility. Only add sources and plugins you trust and are authorised to use.",
        "If you install Veda from an app store or download a build from a partner link, that platform may collect its own installation and diagnostic data under its own policy.",
      ],
    },
    {
      title: "6. Children's privacy",
      paragraphs: [
        "Veda is not directed at children under 13. We do not knowingly collect personal information from children. Because the app stores data locally, parents and guardians can manage it directly on the device or by uninstalling the app.",
      ],
    },
    {
      title: "7. Your choices",
      paragraphs: [
        "You can clear watch history, remove individual titles from your watchlist, revoke optional permissions, turn off sync or delete your local profile inside the app. Uninstalling Veda removes local library data and preferences from that device.",
        "To ask a privacy question about this website, reach out through the community or contact links on the Support section of the home page.",
      ],
    },
    {
      title: "8. Changes to this policy",
      paragraphs: [
        "If this policy changes, we will update the date at the top of this page and highlight meaningful changes in the release notes. Continuing to use the website or app after an update means you accept the revised policy.",
      ],
    },
  ],
};

export const termsDocument: LegalDocument = {
  eyebrow: "Terms of Use",
  title: "Clear rules for a calmer streaming experience.",
  intro:
    "These terms cover your use of the Veda website and app. We have kept them short, readable and free of legal fog — because trust should not need a law degree.",
  updated: "December 2026",
  sections: [
    {
      title: "1. Acceptance of these terms",
      paragraphs: [
        "By using the Veda website or app, you agree to these Terms of Use and our Privacy Policy. If you do not agree, please do not use the service.",
        "You must be old enough to form a binding contract in your jurisdiction, or use Veda with the involvement of a parent or guardian.",
      ],
    },
    {
      title: "2. What Veda is — and is not",
      paragraphs: [
        "Veda is a media player, library organiser and streaming interface. It does not host, supply, sell or distribute movies, series, channels or any other copyrighted content.",
        "You are responsible for every source, folder, drive or plugin you add, and you must only connect content you own, have a valid subscription for or are otherwise legally authorised to access. Veda does not encourage or condone piracy.",
      ],
    },
    {
      title: "3. Acceptable use",
      paragraphs: [
        "Use Veda for personal, lawful entertainment. Do not use the app to infringe copyright, break local law, distribute malware, attack networks or interfere with another person's devices or privacy.",
        "Do not attempt to resell, misrepresent or rebrand the Veda app as your own product, or use the Veda name and logo in a way that suggests endorsement without permission.",
      ],
    },
    {
      title: "4. Third-party content, sources and links",
      paragraphs: [
        "Veda may display metadata, artwork, plugin sources or download links supplied by third parties. We do not control and are not responsible for third-party content, availability, accuracy or practices.",
        "Links to app stores, communities, donation platforms or other websites are provided for convenience. Their terms and privacy policies apply once you visit them.",
      ],
    },
    {
      title: "5. Downloads and updates",
      paragraphs: [
        "Downloadable builds are provided as-is for supported devices. Features may differ slightly between platforms and releases.",
        "Updates may be delivered automatically or offered inside the app. We may add, change or retire features as the product evolves, and older builds may stop receiving fixes.",
      ],
    },
    {
      title: "6. Intellectual property",
      paragraphs: [
        "The Veda name, logo, interface design, website copy and original artwork are owned by Veda and its creators. The fictional titles and posters shown in the interface preview are original illustrations created for this website.",
        "You keep all rights to your own media, files and library. We claim no ownership over anything you add to the app.",
      ],
    },
    {
      title: "7. Disclaimers",
      paragraphs: [
        "Veda is provided \"as is\" and \"as available\", without warranties of any kind, whether express or implied, including fitness for a particular purpose, uninterrupted availability or error-free playback.",
        "Playback quality depends on your device, network and the sources you configure. We do not guarantee that every format, codec or third-party source will work on every device.",
      ],
    },
    {
      title: "8. Limitation of liability",
      paragraphs: [
        "To the fullest extent allowed by law, Veda and its contributors will not be liable for indirect, incidental, special, consequential or punitive damages, or for lost data, lost profits or lost content arising from your use of the website or app.",
        "Nothing in these terms limits rights you cannot legally waive under applicable consumer law.",
      ],
    },
    {
      title: "9. Changes and termination",
      paragraphs: [
        "We may update these terms from time to time. When we do, we will revise the date at the top of this page. Continued use after changes are posted means you accept the updated terms.",
        "You may stop using Veda at any time by uninstalling the app and discontinuing use of the website.",
      ],
    },
    {
      title: "10. Contact",
      paragraphs: [
        "Questions about these terms? Reach us through the community or contact links in the Support section of the home page. We prefer a friendly conversation before anything formal.",
      ],
    },
  ],
};
