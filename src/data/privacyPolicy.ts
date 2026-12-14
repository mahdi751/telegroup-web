export const PRIVACY_PATH = "/privacy-policy";

export const privacyPolicy = {
  lastUpdated: "2026-12-14" as string | null,
};

export type PolicyBlock =
  | { kind: "p"; text: string }
  | { kind: "ul"; items: string[] }
  | { kind: "table"; caption: string; head: [string, string]; rows: [string, string][] }
  | { kind: "address"; lines: string[] };

export type PolicySection = {
  id: string;
  title: string;
  blocks: PolicyBlock[];
};

export const policySections: PolicySection[] = [
  {
    id: "who-we-are",
    title: "Who we are",
    blocks: [
      {
        kind: "p",
        text: "TeleGroup Security protects the personal information of everyone who visits telegroup.ca or does business with us, and collects only what it needs to answer requests and deliver its services.",
      },
      {
        kind: "p",
        text: "TeleGroup Security is the operating name of 1001645323 Ontario Inc., 2473 Ouellette Ave, Suite 4, Windsor, Ontario N8X 1L5. In this policy, “we”, “us” and “our” mean TeleGroup Security.",
      },
      { kind: "p", text: "This policy covers:" },
      {
        kind: "ul",
        items: [
          "our website, telegroup.ca",
          "phone calls, emails and messages you send us",
          "information we collect when we quote, install, service or monitor a security system for you",
        ],
      },
      {
        kind: "p",
        text: "We handle personal information in line with Canada’s federal private-sector privacy law, the Personal Information Protection and Electronic Documents Act (PIPEDA), and any law that replaces it.",
      },
    ],
  },
  {
    id: "information-we-collect",
    title: "Information we collect",
    blocks: [
      {
        kind: "p",
        text: "We collect only the information you give us, plus the basic technical data every website receives.",
      },
      {
        kind: "table",
        caption: "Information we collect and where it comes from",
        head: ["Where it comes from", "What we collect"],
        rows: [
          [
            "Quote / contact form",
            "Your name, company name, phone number, email, project location, property type, service needed and project details",
          ],
          [
            "Phone, email, social media messages",
            "Your name, contact details and whatever you choose to tell us",
          ],
          [
            "Quotes, installations and service",
            "Site address, contact people, system details, and building or floor plans you share with us",
          ],
          [
            "Alarm monitoring and access control (if you use these services)",
            "Account holder and emergency contact names and phone numbers, user names on the system, and access cards or codes assigned to users",
          ],
          [
            "Website visits",
            "Your IP address, browser type and the pages you request, recorded automatically by our hosting provider’s server logs",
          ],
        ],
      },
      { kind: "p", text: "We do not knowingly collect information from children under 13." },
    ],
  },
  {
    id: "how-we-use-it",
    title: "How we use your information",
    blocks: [
      { kind: "p", text: "We use your information to:" },
      {
        kind: "ul",
        items: [
          "answer your questions and prepare quotes",
          "schedule and carry out installations, service calls and warranty work",
          "operate monitoring and access control services you sign up for, including contacting you or your emergency contacts when an alarm goes off",
          "send invoices and keep business and tax records",
          "meet our legal obligations",
        ],
      },
      {
        kind: "p",
        text: "We will not use your information for any other purpose without your consent. We do not send marketing emails unless you ask to receive them.",
      },
    ],
  },
  {
    id: "who-we-share-it-with",
    title: "Who we share it with",
    blocks: [
      {
        kind: "p",
        text: "We never sell or rent your personal information. We share it only with service providers that help us run the business, and only as much as they need:",
      },
      {
        kind: "table",
        caption: "Service providers we share information with",
        head: ["Provider", "What it does for us"],
        rows: [
          ["Web3Forms", "Delivers website form submissions to our email inbox"],
          ["Vercel", "Hosts our website"],
          ["Microsoft 365", "Our business email"],
          [
            "Google Fonts",
            "Supplies the fonts on our website (your browser connects to Google to load them)",
          ],
          [
            "Google Maps",
            "Shows our location on the contact page if you choose to load the map. Your browser then connects to Google, and Google may collect information such as your IP address and set cookies under its own privacy policy",
          ],
          [
            "OpenFreeMap, Photon (Komoot), OpenStreetMap Nominatim",
            "Map display and address lookup on our website",
          ],
          [
            "Our alarm monitoring centre (monitoring customers only)",
            "Receives alarm signals and calls you or your emergency contacts",
          ],
        ],
      },
      {
        kind: "p",
        text: "We may also disclose information when the law requires it, or to emergency services such as police or fire when responding to an alarm.",
      },
      {
        kind: "p",
        text: "Some of these providers store or process data outside Canada, mainly in the United States. That information may then be accessible to courts and authorities there under local law.",
      },
    ],
  },
  {
    id: "cookies-and-tracking",
    title: "Cookies and tracking",
    blocks: [
      {
        kind: "p",
        text: "Our website itself sets no tracking cookies and uses no advertising pixels and no analytics tools. If you choose to load the Google map on our contact page, Google may set its own cookies and collect information about your visit; the map does not load unless you click “Show map”. If we add any, for example Google Analytics or Google Ads conversion tracking, we will update this policy first.",
      },
    ],
  },
  {
    id: "how-long-we-keep-it",
    title: "How long we keep it",
    blocks: [
      {
        kind: "ul",
        items: [
          "Enquiries that don’t lead to a job: up to 2 years, then deleted.",
          "Customer, job and invoice records: for as long as you are a customer, then at least 6 years, as Canadian tax law requires.",
          "Monitoring and access control records: for as long as the service is active, then deleted or returned to you.",
        ],
      },
    ],
  },
  {
    id: "how-we-protect-it",
    title: "How we protect it",
    blocks: [
      {
        kind: "p",
        text: "We use password-protected accounts, encrypted connections (HTTPS) on our website, and limit access to staff who need the information for their work. Door codes, access credentials and building plans are shared only with the technicians working on your site.",
      },
      {
        kind: "p",
        text: "No system is perfectly secure. If a breach creates a real risk of significant harm to you, we will notify you and the Privacy Commissioner of Canada, as the law requires.",
      },
    ],
  },
  {
    id: "your-rights",
    title: "Your rights",
    blocks: [
      { kind: "p", text: "You can:" },
      {
        kind: "ul",
        items: [
          "ask what personal information we hold about you and get a copy",
          "ask us to correct anything that is wrong",
          "withdraw your consent, subject to legal or contract limits. For example, we cannot monitor an alarm without an emergency contact.",
          "ask us to delete information we no longer need to keep",
        ],
      },
      { kind: "p", text: "We will answer within 30 days. Requests are free." },
    ],
  },
  {
    id: "contact-us",
    title: "Contact us",
    blocks: [
      {
        kind: "address",
        lines: [
          "Privacy Officer, TeleGroup Security",
          "2473 Ouellette Ave, Suite 4, Windsor, ON N8X 1L5",
          "Email: info@telegroup.ca",
          "Phone: (519) 258-1888",
        ],
      },
      {
        kind: "p",
        text: "If you’re not satisfied with our answer, you can complain to the Office of the Privacy Commissioner of Canada at priv.gc.ca or 1-800-282-1376.",
      },
    ],
  },
  {
    id: "changes-to-this-policy",
    title: "Changes to this policy",
    blocks: [
      {
        kind: "p",
        text: "We may update this policy from time to time. The date at the top shows when it last changed.",
      },
    ],
  },
];
