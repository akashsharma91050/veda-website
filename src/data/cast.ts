export type CastDevice = {
  id: string;
  name: string;
  kind: string;
  room: string;
  protocol: "Google Cast" | "DLNA" | "Veda Cast";
};

export const castDevices: CastDevice[] = [
  {
    id: "living-room",
    name: "Living Room TV",
    kind: "Chromecast with Google TV",
    room: "Living room",
    protocol: "Google Cast",
  },
  {
    id: "bedroom",
    name: "Bedroom Display",
    kind: "Google TV",
    room: "Bedroom",
    protocol: "Google Cast",
  },
  {
    id: "studio",
    name: "Studio Smart TV",
    kind: "DLNA display",
    room: "Studio",
    protocol: "DLNA",
  },
  {
    id: "kitchen",
    name: "Kitchen TV Browser",
    kind: "Veda Cast receiver",
    room: "Kitchen",
    protocol: "Veda Cast",
  },
];

export const castSteps = [
  {
    title: "Join the same Wi-Fi",
    text: "Your phone and your TV or casting device need to be on the same network. Both on 5 GHz gives the smoothest 4K playback.",
  },
  {
    title: "Tap the Cast icon",
    text: "Find it at the top of any title page or inside the player. Veda finds Google Cast and DLNA screens on your Wi-Fi automatically.",
  },
  {
    title: "Control it from your phone",
    text: "Audio, subtitles, volume and episodes stay in your hand while the TV shows the picture. Lock your phone and playback keeps going.",
  },
];

export const castCompatibility = [
  {
    group: "Google Cast",
    icon: "cast" as const,
    items: [
      "Chromecast (all generations)",
      "Google TV & Android TV with Chromecast built in",
      "Google Nest displays and smart speakers with screens",
      "Smart TVs with Chromecast built in",
    ],
  },
  {
    group: "DLNA / UPnP",
    icon: "tv" as const,
    items: [
      "DLNA-certified smart TVs",
      "Many Samsung, LG, Sony and Philips smart TVs",
      "Network media players and DLNA receivers",
      "Set-top boxes exposing a DLNA renderer",
    ],
  },
  {
    group: "Veda Cast receiver",
    icon: "globe" as const,
    items: [
      "Any TV, tablet or mini-PC with a modern browser",
      "Live TV browsers on LG webOS and Samsung Tizen",
      "Fire TV Silk browser and Chromebooks",
      "A laptop plugged into a projector or hotel TV",
    ],
  },
];

export const castFaqs = [
  {
    question: "Which casting protocols does Veda support?",
    answer:
      "Veda casts to Google Cast devices (Chromecast, Google TV, Android TV) and DLNA / UPnP displays. It can also act as a sender for the Veda Cast receiver running in a TV browser, so even TVs without built-in casting can play along.",
  },
  {
    question: "Why does the Cast icon not show my TV?",
    answer:
      "The most common causes are devices being on different Wi-Fi networks, or client isolation (AP isolation) being enabled on the router. Turn that off, make sure both devices are on the same network, and relaunch Veda. On Android TV, confirm the built-in Chromecast service is awake.",
  },
  {
    question: "Can I keep using my phone while casting?",
    answer:
      "Yes. Once a title is playing on the TV, you can lock your phone, switch apps or leave the room — playback continues. When you come back, Veda's controls are exactly where you left them. On some Android phones you may need to turn off battery optimisation for Veda to keep the notification controls alive.",
  },
  {
    question: "Can I change audio and subtitle tracks while casting?",
    answer:
      "Yes. With Google Cast and the Veda Cast receiver, audio and subtitle choices stay under your thumb on the phone while the picture plays on the TV. Changes apply without interrupting playback.",
  },
  {
    question: "Does casting work with the web app?",
    answer:
      "Yes. Open the Veda Web App in Chrome or Edge on the same Wi-Fi network and you can start a cast session from there too — ideal when your phone is charging in another room.",
  },
] as const;

export const receiverNotes = [
  "No app install on the TV — just a browser and the pairing code.",
  "Your phone keeps the controls: play, pause, seek, volume, audio and subtitles.",
  "Streams stay on your local network; Veda does not route them through a server.",
  "Works on the same Google Cast and DLNA titles you already cast from the app.",
] as const;
