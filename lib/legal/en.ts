import type { LegalDict } from "./types";

const en: LegalDict = {
  code: "en",
  label: "English",
  navPrivacy: "Privacy Policy",
  navTerms: "Terms of Service",
  back: "Back to home",
  opTitle: "Business information",
  opCompany: "Company",
  opCeo: "CEO",
  opBiz: "Business registration no.",
  opContact: "Contact",
  opOfficer: "Privacy officer",
  companyValue: "The More Co., Ltd. (주식회사 더모아)",
  ceoValue: "Lee Woo Yeol",
  opContactValue: "24/7 inquiry form or lwy2016@naver.com",
  privacy: {
    eyebrow: "LEGAL · PRIVACY",
    title: "Privacy Policy",
    lead: "{brand} collects only the information it needs for a build inquiry, and deletes it without delay once the consultation ends.",
    updated: "Effective December 13, 2026",
    sections: [
      {
        h: "1. About this policy",
        p: [
          "This policy explains how {brand} (piworks-studio.vercel.app, the \"Service\"), operated by The More Co., Ltd. (the \"Company\"), handles the information you send through the 24-hour online inquiry form.",
          "We follow applicable privacy laws and collect only what a consultation needs. If this policy changes, we post the change and its effective date on this page.",
        ],
      },
      {
        h: "2. What we collect",
        p: ["When you send an inquiry, we receive:"],
        ul: [
          "Required — your name or business name",
          "Required — email or phone number",
          "Required — a description of the app you want",
          "Required — the package you are interested in",
          "Optional — whether you want a phone call (only if you tick it)",
          "Automatic — your language and view mode",
        ],
        ulPi: [
          "Required — your name or business name",
          "Required — email or phone number",
          "Required — a description of the app you want",
          "Required — the package you are interested in",
          "Optional — whether you want a phone call (only if you tick it)",
          "Automatic — your language and view mode (Pi or web)",
        ],
        p2: [
          "Your IP address and browser details may briefly appear in the hosting provider's access logs. We use them only to run the Service and prevent abuse.",
        ],
      },
      {
        h: "3. Why we use it",
        p: [
          "We use your information to reply with a quote and consultation, to keep you updated on the schedule, and to keep a record of the inquiry.",
          "We do not use it for advertising or marketing, and we do not reuse it for any other purpose.",
        ],
      },
      {
        h: "4. How long we keep it",
        p: [
          "We delete your information without delay when the consultation ends or when you ask us to. Even if a project runs long, we delete it as soon as it is no longer needed.",
          "Inquiries are stored privately (access: private) in Vercel Blob, and data in transit is encrypted with HTTPS. Deletion removes the stored files.",
        ],
      },
      {
        h: "5. Sharing with third parties",
        p: [
          "We do not provide or sell your personal information to third parties. The only exception is a lawful request from law enforcement or another authority under applicable law.",
        ],
      },
      {
        h: "6. Processors and international transfer",
        p: ["We use the following provider to process information for the Service."],
        ul: [
          "Vercel Inc. — web hosting and inquiry storage / country: United States / data: inquiry content / method: HTTPS transfer / retention: the period above",
        ],
        p2: ["If the provider changes, we announce it in this policy."],
      },
      {
        h: "7. Your rights",
        p: [
          "You may ask to view, correct or delete your personal information, or to stop its processing, at any time.",
          "Send the request through the inquiry form or the email below; we verify it and act without delay.",
        ],
      },
      {
        h: "8. Cookies and browser storage",
        p: [
          "We do not use advertising or tracking cookies. Only your chosen language is kept in browser storage (localStorage), and it is never sent to the server.",
        ],
      },
      {
        h: "9. Pi login and payments",
        piOnly: true,
        p: [
          "If you sign in with Pi in the Pi Browser, we see only your Pi username. We never ask for your wallet passphrase (24 words) or private key, and we do not store them.",
          "Extra revision payments are processed by Pi Network. We never receive card numbers or wallet secrets.",
        ],
      },
      {
        h: "10. Security and children",
        p: [
          "We protect your information with HTTPS encryption everywhere, private storage of inquiries, minimal administrator access and minimal retention.",
          "The Service is not directed at children. We do not knowingly collect personal information from children under 14 without a guardian's consent, and we delete it as soon as we learn of it.",
        ],
      },
    ],
  },
  terms: {
    eyebrow: "LEGAL · TERMS",
    title: "Terms of Service",
    lead: "{brand} helps you turn an idea into a website, a web app and a Play Store app. Here is exactly how the work runs, what it costs, and who owns the result.",
    updated: "Effective December 13, 2026",
    sections: [
      {
        h: "1. Purpose and definitions",
        p: [
          "These terms set out the conditions for using {brand} (the \"Service\"), operated by The More Co., Ltd. (the \"Company\"), and the rights and duties of the Company and the client.",
          "\"Client\" means anyone who inquires about or commissions an app through the Service. \"Deliverable\" means the app, screens, code and settings the Company builds and hands over.",
        ],
      },
      {
        h: "2. What the Service includes",
        p: ["We help with the following."],
        ul: [
          "Building a one-page site, a landing page or a custom web app",
          "Turning your website into a phone app and publishing it to Google Play",
          "Building an app with planning, design, development and 12 languages",
        ],
        ulPi: [
          "Adding Pi login and Pi payments to your existing website or app",
          "Turning your website into a phone app and publishing it to Google Play",
          "Building an app with planning, design, development and 12 languages",
          "Support through Pi app registration and store submission",
        ],
        p2: ["Consultation and quotes are free."],
      },
      {
        h: "3. Inquiry and contract",
        p: [
          "You send an inquiry through the 24/7 online form or by email, and we review it and send a quote and schedule.",
          "The contract is formed when you agree to the quote and schedule and pay the deposit. You see screen designs before the work starts.",
        ],
      },
      {
        h: "4. Fees and payment",
        p: [
          "Package prices start at Starter ₩30,000~, Build ₩99,000~ and Full package ₩250,000~. On a regular website you pay in KRW or USD, and the final amount and schedule are confirmed in the consultation.",
        ],
        pPi: [
          "Package prices are the base Starter, Build and Full package amounts converted at the live π rate and shown in π only.",
          "Inside a Pi app you pay in Pi only. The final amount and schedule are confirmed in the consultation, and the π amount moves with the rate.",
        ],
      },
      {
        h: "5. Two included revisions and extra revisions",
        p: [
          "Every package includes two basic revisions. A basic revision means changing wording, colours, layout or fixing a defect within the agreed scope.",
          "After that, added features or screen changes are paid per item. One extra revision is ₩10,000.",
        ],
        pPi: [
          "Every package includes two basic revisions. A basic revision means changing wording, colours, layout or fixing a defect within the agreed scope.",
          "After that, added features or screen changes are paid per item in π, converted from the base amount at the live rate.",
        ],
      },
      {
        h: "6. Your cooperation",
        p: [
          "You provide the materials, account access and feedback we need, on time. If a reply is delayed, the schedule shifts by the same amount.",
        ],
      },
      {
        h: "7. Who owns the app and the accounts",
        p: [
          "The app, domain and Google Play account belong to you. We register everything under your account and give you the admin rights.",
          "You may freely use the code we write to run the deliverable. Open-source libraries we use keep their own licences.",
        ],
        pPi: [
          "The app, domain, Pi app and Google Play account belong to you. We register everything under your account and give you the admin rights.",
          "You may freely use the code we write to run the deliverable. Open-source libraries we use keep their own licences.",
        ],
      },
      {
        h: "8. Independent studio and platform review",
        p: [
          "The Company is an independent studio. Google Play is a trademark of Google LLC, and we claim no affiliation with it.",
          "Store review is decided by the platform. We do not guarantee approval or ranking.",
        ],
        pPi: [
          "The Company is an independent studio, not an official partner of Pi Network. Pi and Google Play are trademarks of their owners, and we claim no affiliation with them.",
          "Pi app registration and store review are decided by the platforms. We do not guarantee approval or ranking.",
        ],
      },
      {
        h: "9. Schedule, cancellation and refunds",
        p: [
          "Stated build times are Starter same day–1 day, Build 2–4 days and Full package 3–5 days (store review excluded). Platform policy changes, review delays or changes to the request can extend them, and we tell you in advance.",
          "You may ask us to stop at any time. Cancellation and refunds follow applicable law and the conditions given when you sent the inquiry, and work already done is settled.",
        ],
      },
      {
        h: "10. Liability and governing law",
        p: [
          "Unless caused by intent or gross negligence, the Company is not liable for indirect loss or lost expected profit arising from use of the deliverable. These terms do not reduce rights granted to you by applicable law.",
          "These terms are governed by the laws of the Republic of Korea. We resolve disputes through good-faith discussion, and post any change to these terms with its effective date on this page. Contact us through the inquiry form or the email below.",
        ],
      },
    ],
  },
};

export default en;
