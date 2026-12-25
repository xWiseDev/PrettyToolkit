import type { Faq } from './apps';

/** English-only fact sheets, one per app slug. Every line needs a source before it goes in here. */
export interface AppFacts {
  slug: string;
  version: string;
  storeUrl: string;
  title: string;
  metaDescription: string;
  linkLabel: string;
  summary: string;
  disclaimer: string;
  audience: string[];
  does: Array<{ title: string; text: string }>;
  price: string[];
  languages: string;
  devices: string;
  connection: string[];
  privacy: string[];
  doesNot: string[];
  faqs: Faq[];
}

export const factsUpdated = { iso: "2026-12-25", label: "December 25, 2026" };

export const supportEmail = "aboyahyadev@icloud.com";

export const appFacts: AppFacts[] = [
  {
    slug: "sopora",
    version: "1.3",
    storeUrl: "https://apps.apple.com/app/apple-store/id6778006318?pt=128082209&ct=facts-sopora&mt=8",
    title: "Sopora facts: a manual sleep diary for iPhone | Pretty Toolkit",
    metaDescription: "What Sopora does and does not do, in plain words: a sleep diary for iPhone that you fill in yourself. Features, Premium, languages, privacy and support.",
    linkLabel: "Sopora facts: what it does and does not do",
    summary: "A manual sleep diary for iPhone: you enter bed time, wake time, how rested you felt, night wakings and what shaped the day before, and see trends built from your own entries. No microphone, no watch, no account, and no automatic sleep tracking.",
    disclaimer: "Sopora is a personal sleep diary. It is not medical advice, and it does not diagnose or treat anything. If you are worried about your sleep, talk to a doctor.",
    audience: [
      "You want a record of your nights that you wrote yourself, not an automatic guess.",
      "You wake during the night and want each waking written down.",
      "You want something on paper to bring to a doctor (Premium).",
    ],
    does: [
      {
        title: "Keep last night",
        text: "Set bedtime and wake time on a dial, then say how rested you feel, from Awful to Great.",
      },
      {
        title: "Say how the night went",
        text: "No trouble sleeping, or what got in the way: it took a while to fall asleep, you woke in the night, you woke too early. You can choose several problems at once, or skip the step.",
      },
      {
        title: "Give a rough answer",
        text: "Lengths are choices such as 15 min, 30 min, 1 h or 2 h+, and \"Not sure\" is an answer too.",
      },
      {
        title: "Note each waking",
        text: "Up to six in a night, each with a clock hour and a rough length. The length can stay open.",
      },
      {
        title: "Remember what shaped the day",
        text: "Tags such as caffeine, stress, late meal and noise, plus your own. Each night also takes a note and a dream.",
      },
      {
        title: "Repair the record",
        text: "Add a night you missed, for any earlier date, and edit any night later.",
      },
      {
        title: "See your nights on a calendar",
        text: "Your logged nights in one calendar view.",
      },
      {
        title: "Read a weekly report",
        text: "A report on your week, built from the nights you logged.",
      },
      {
        title: "Bring your nights to a doctor (Premium)",
        text: "\"Your doctor report\" is a PDF of your last 14, 30 or 90 nights, to share or print. It includes a sleep efficiency figure.",
      },
      {
        title: "Look deeper and take your data with you (Premium)",
        text: "The full Stats, and export as CSV or JSON.",
      },
      {
        title: "Keep the habit",
        text: "A morning reminder and a bedtime reminder.",
      },
      {
        title: "See last night on a widget",
        text: "One widget shows your last night.",
      },
      {
        title: "Bring your nights back",
        text: "Restore them from a Sopora JSON backup file.",
      },
    ],
    price: [
      "Sopora offers weekly and yearly subscriptions through the App Store. The App Store page shows the current price in your country.",
      "Premium covers \"Your doctor report\", the full Stats, weekly reports after the first one, export as CSV or JSON, the bedtime reminder and the dream library.",
    ],
    languages: "More than 30 languages.",
    devices: "iPhone. There is no iPad, Apple Watch or Android app.",
    connection: [],
    privacy: [
      "There is no account to create.",
      "The app does not use the microphone.",
      "The app sends usage events to an analytics service called Mixpanel.",
      "The App Store privacy label lists a device ID, product interaction and purchase history, all under \"Data Not Linked to You\".",
    ],
    doesNot: [
      "It does not track your sleep for you, and it does not predict or guess your sleep times.",
      "It does not record sound or snoring.",
      "It does not read from or write to Apple Health, and it does not import nights from a watch or another app.",
      "It gives no sleep score and no sleep stages.",
      "It does not sync between devices.",
      "Naps and sleep aids or medication are tags only, with no nap length, medicine name or dose.",
      "It does not record the time you got out of bed, or the time you began trying to sleep.",
      "It is not a treatment programme for insomnia.",
      "It cannot record a night with no sleep at all. The longest answer for time awake is \"2 h+\", counted as 120 minutes.",
      "It shows sleep efficiency only inside the doctor report, not on an app screen.",
      "\"Time asleep\" on the app screens does not subtract the time you took to fall asleep, and \"Not sure\" about time awake takes nothing off, so the figure can read longer than the night felt. The doctor report does subtract the time to fall asleep, and leaves a night with an unknown length out of its time asleep figure.",
    ],
    faqs: [
      {
        question: "Do I need to wear a watch?",
        answer: "No. You enter the night yourself, and there is no Apple Watch app.",
      },
      {
        question: "Does Sopora track my sleep automatically?",
        answer: "No. It is a diary you fill in by hand, so the times in it are the ones you entered.",
      },
      {
        question: "Does it connect to Apple Health?",
        answer: "No. It does not read from it or write to it.",
      },
      {
        question: "Do I need an account?",
        answer: "No.",
      },
      {
        question: "What if I don't know how long I was awake?",
        answer: "Choose \"Not sure\", or leave the length of a waking open.",
      },
      {
        question: "I woke up four times. Can I log each one?",
        answer: "Yes. You can add up to six wakings, each with a clock hour and a rough length.",
      },
      {
        question: "I forgot to log a night. Can I go back?",
        answer: "Yes. Hold the log button and choose \"Log a past night\". Any earlier date works.",
      },
      {
        question: "Can I fix a night I logged wrong?",
        answer: "Yes. Tap it under \"Recent nights\" and edit it.",
      },
      {
        question: "Can I bring it to my doctor?",
        answer: "Yes, with Premium. \"Your doctor report\" is a PDF of your last 14, 30 or 90 nights that you can share or print.",
      },
      {
        question: "Can I export my sleep data?",
        answer: "Yes, as CSV or JSON. Export is part of Premium.",
      },
      {
        question: "How do I pay for Sopora?",
        answer: "Through a weekly or yearly subscription in the App Store. The App Store page shows the current price in your country.",
      },
      {
        question: "I didn't sleep at all. Can I log that?",
        answer: "Not exactly. Sopora has no \"did not sleep\" answer in version 1.3.",
      },
    ],
  },
  {
    slug: "esynit",
    version: "1.0",
    storeUrl: "https://apps.apple.com/app/apple-store/id6798789130?pt=128082209&ct=facts-esynit&mt=8",
    title: "Esynit facts: a PDF signing app for iPhone and iPad | Pretty Toolkit",
    metaDescription: "What Esynit does and does not do, in plain words: sign and fill in PDFs on your iPhone or iPad. Features, subscription, languages, privacy and support.",
    linkLabel: "Esynit facts: what it does and does not do",
    summary: "A PDF signing and form-filling app for iPhone: you draw, type or photograph your signature, add dates, names and check marks, and share the finished PDF. It works offline with no account and no upload, and does not issue certified or qualified electronic signatures.",
    disclaimer: "Esynit places your signature on the page. It does not say whether a signature will be accepted: ask the person who sent the document what they accept.",
    audience: [
      "Someone sent you a PDF and it needs your signature.",
      "You want your real pen signature on the page.",
      "You do not want to upload the document or open an account.",
    ],
    does: [
      {
        title: "Sign the way you like",
        text: "Draw your signature, type your name in a handwriting style, or photograph the signature you make on paper. The paper is removed and the signature stays.",
      },
      {
        title: "Choose your ink",
        text: "Blue, charcoal or red, for your signature and initials.",
      },
      {
        title: "Fill in the rest of the page",
        text: "Tools for Signature, Initials, Date, Text and Check. You can move, resize, edit or remove each mark.",
      },
      {
        title: "Type your details once",
        text: "Your name, address, email, phone and initials can be saved for next time. All of them are optional.",
      },
      {
        title: "Start from what you have",
        text: "Open a PDF from Files, scan a paper form with the camera, use a photo, or share a PDF in from another app.",
      },
      {
        title: "Keep a paper form together",
        text: "Scan several sheets and they become one PDF, in the order you scanned them.",
      },
      {
        title: "Send a finished page",
        text: "The exported PDF is flattened: your marks are painted into the page.",
      },
      {
        title: "Fix it later",
        text: "A document you exported can still be edited inside the app.",
      },
      {
        title: "Let someone next to you sign",
        text: "The Guest tool takes their signature for that one document and never saves it.",
      },
      {
        title: "Send or save",
        text: "Share the finished PDF, or use \"Save to Files\".",
      },
    ],
    price: [
      "Esynit is a subscription app with a weekly and a yearly plan, and you need a subscription to use it. The App Store page shows the current price in your country.",
      "The plans appear before you work on a document, so you see the price before you do the work. Once you subscribe, nothing inside is locked.",
    ],
    languages: "More than 30 languages.",
    devices: "iPhone and iPad, with iOS 18 or iPadOS 18 or later.",
    connection: [
      "Once a PDF is in the app, placing your signature and marks, undoing, and making the finished PDF make no web request.",
      "You need a connection to download the app, to load the plans, subscribe or restore a purchase, to fetch a PDF that is still in an email or a cloud folder, and to email or message the finished PDF.",
    ],
    privacy: [
      "Your documents are not uploaded.",
      "Your saved signature and details are kept on your iPhone or iPad.",
      "There is no account.",
      "The app sends anonymous usage statistics to an analytics service called Mixpanel, never your documents, file names or signatures.",
      "The App Store privacy label lists purchase history and product interaction, both under \"Data Not Linked to You\".",
    ],
    doesNot: [
      "It does not issue certificates, check anyone's identity, or make certified or qualified electronic signatures.",
      "It keeps no audit trail or signing log.",
      "It does not send a document to other people for them to sign from far away.",
      "It does not open Word, Google Docs or Pages files.",
      "It does not find or fill a PDF's own form fields. You place text anywhere on the page.",
      "It does not unlock a password-protected PDF or add a password to one.",
      "It does not edit the text already printed in a PDF, and it has no text recognition.",
      "It does not add, remove or reorder pages.",
      "It does not sync between iPhone and iPad.",
      "It keeps one signature at a time. A new one replaces the old one.",
      "It does not export your signature as a picture.",
      "It refuses a photo of a screen as a signature.",
      "Undo lasts only while the document is open.",
    ],
    faqs: [
      {
        question: "How do I sign a PDF without printing it?",
        answer: "Open the PDF in Esynit, place your signature with the Signature tool, then share the finished PDF or save it to Files.",
      },
      {
        question: "Can I use my real signature from paper?",
        answer: "Yes. Photograph it and crop it. The app removes the paper and keeps the signature.",
      },
      {
        question: "Is the signature certified?",
        answer: "No. Esynit does not issue certified or qualified electronic signatures. Ask the person who sent the document what they accept.",
      },
      {
        question: "Can I sign a Word file?",
        answer: "No. Esynit does not open Word files. It works with PDFs, paper scans and photos.",
      },
      {
        question: "Can I add the date and my initials too?",
        answer: "Yes. Date and Initials are separate tools, next to Text and Check.",
      },
      {
        question: "Is my signature a loose object on top of the page?",
        answer: "No. The exported PDF is flattened, so your signature is painted into the page.",
      },
      {
        question: "I made a typo after exporting. Do I start again?",
        answer: "No. The document stays editable inside the app, so you can fix it and export it again.",
      },
      {
        question: "Can two people sign on the same phone?",
        answer: "Yes, with the Guest tool. The guest's signature is never saved, so export before you close the document.",
      },
      {
        question: "Can I send it to someone else to sign?",
        answer: "Not from Esynit. It is for signing on the device in your hand, not for collecting signatures from far away.",
      },
      {
        question: "Are my documents uploaded?",
        answer: "No. The app sends anonymous usage statistics, never your documents, file names or signatures.",
      },
      {
        question: "Do I need an account?",
        answer: "No.",
      },
      {
        question: "How do I pay for Esynit?",
        answer: "Through a weekly or yearly subscription in the App Store. The App Store page shows the current price in your country.",
      },
      {
        question: "Does it work on iPad?",
        answer: "Yes, with iPadOS 18 or later.",
      },
    ],
  },
];
