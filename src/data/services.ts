export type ServiceImage = {
  src: string;
  alt: string;
};

export type ServiceFaq = {
  q: string;
  a: string;
};

export type ServiceSlug =
  | "access-control"
  | "security-cameras"
  | "alarm-monitoring"
  | "intercoms"
  | "network-cabling";

export type Service = {
  slug: ServiceSlug;
  navLabel: string;
  icon: string;
  title: string;
  description: string;
  h1: string;
  eyebrow: string;
  serviceType: string;
  summary: string;
  intro: string[];
  installsHeading: string;
  installs: string[];
  audienceHeading: string;
  audiences: string[];
  brands?: string[];
  images: ServiceImage[];
  faqs: ServiceFaq[];
  related: ServiceSlug[];
  solutionSlugs: string[];
};

export const services: Service[] = [
  {
    slug: "access-control",
    navLabel: "Access Control",
    icon: "access",
    title: "Access Control Systems Windsor ON | Card & Keypad Entry | TeleGroup",
    description:
      "Access control installation in Windsor and Essex County: card and fob access, keypad door entry, mobile credentials, and elevator and gate access control from TeleGroup Security.",
    h1: "Access Control Installation in Windsor, Ontario",
    eyebrow: "Access control",
    serviceType: "Access control system installation",
    summary: "Card, fob, keypad and mobile entry for doors, gates and elevators.",
    intro: [
      "Access control decides who can enter your building, which doors they can open, and when. TeleGroup Security designs and installs access control systems for businesses, condo and apartment buildings, property managers and homes across Windsor and Essex County.",
      "Instead of handing out keys that can be copied or lost, each person gets a credential: a card, a fob, a keypad code or a mobile credential on their phone. When someone leaves, you remove their access without changing a lock. Staff, visitors and vehicles are managed from one platform across every entry point, including doors, gates and elevators.",
      "Every system is planned around the property: its entrances, how people move through it, and the access levels the business or building actually runs on. It is installed with clean, labelled cabling and documented on handover, and it can grow as you add doors or buildings.",
    ],
    installsHeading: "Access control we install",
    installs: [
      "Card and fob access systems",
      "Keypad door entry",
      "Mobile credentials",
      "Multi-door management from one platform",
      "Visitor access control",
      "Remote door release",
      "Elevator access control",
      "Gate and parking entry integration",
    ],
    audienceHeading: "Who it's for",
    audiences: [
      "Offices and commercial buildings",
      "Condo and apartment buildings",
      "Property managers",
      "Industrial and manufacturing facilities",
      "Restaurants and retail",
      "Homes",
    ],
    brands: ["Axis", "Akuvox", "Mircom"],
    images: [
      {
        src: "/images/access-control.webp",
        alt: "Visitor using a touchscreen door station with a built-in card reader at a building entrance",
      },
      {
        src: "/images/reliability.webp",
        alt: "Keypad and fingerprint smart lock on an interior door",
      },
    ],
    faqs: [
      {
        q: "What kinds of credentials can we use?",
        a: "We install systems that work with cards, fobs, keypad codes and mobile credentials. Many sites use a mix, for example fobs for staff and codes for deliveries.",
      },
      {
        q: "Can access control cover elevators and parking gates?",
        a: "Yes. Elevator and gate integration is part of our access control work, so the same credential can control the front door, specific floors and the parking entrance.",
      },
      {
        q: "Do you install access control for condo and apartment buildings?",
        a: "Yes. We build tenant and visitor access for residential and multi-family buildings, and access control is often paired with a video intercom at the main entrance.",
      },
      {
        q: "Can doors be opened remotely?",
        a: "Yes. Remote door release lets authorised people open a door without being on site.",
      },
    ],
    related: ["intercoms", "security-cameras", "network-cabling"],
    solutionSlugs: ["access-control"],
  },
  {
    slug: "security-cameras",
    navLabel: "Security Cameras",
    icon: "camera",
    title: "Security Camera Installation Windsor ON | CCTV | TeleGroup",
    description:
      "Security camera and CCTV installation in Windsor and Essex County: IP cameras, AI video surveillance, licence plate recognition and remote viewing from TeleGroup Security.",
    h1: "Security Camera & CCTV Installation in Windsor",
    eyebrow: "Security cameras",
    serviceType: "Security camera and CCTV installation",
    summary: "IP cameras and AI video surveillance with remote viewing and alerts.",
    intro: [
      "TeleGroup Security provides security camera installation for businesses, condo and apartment buildings, property managers and homes in Windsor and Essex County. We design camera systems around the property: its entrances, blind spots, parking areas and the places that matter most to you.",
      "Modern IP cameras do more than record. With AI video surveillance, analytics can pick out people and vehicles, read licence plates and send alerts when something happens, so you can respond in real time instead of searching through footage afterwards. You can watch live and recorded video remotely from your phone.",
      "Each camera system is installed with clean cabling and proper camera placement, then tested and documented. For sites without power or fixed infrastructure, such as construction sites and events, we also offer mobile camera towers that can be moved as the site changes.",
    ],
    installsHeading: "Camera systems we install",
    installs: [
      "IP security cameras",
      "AI video surveillance and analytics",
      "Licence plate recognition",
      "Facial recognition options",
      "PTZ camera coverage",
      "Remote viewing and mobile app",
      "Motion and event alerts",
      "Mobile camera towers",
    ],
    audienceHeading: "Who it's for",
    audiences: [
      "Offices and commercial buildings",
      "Condo and apartment buildings",
      "Industrial sites and yards",
      "Restaurants and retail",
      "Auto dealerships",
      "Construction sites",
      "Homes",
    ],
    brands: ["Hikvision", "Axis", "Uniview"],
    images: [
      {
        src: "/images/cctv-hero.webp",
        alt: "Two white pan-tilt security cameras mounted on a wall",
      },
      {
        src: "/images/commercial.webp",
        alt: "Dome and bullet security cameras in front of office towers",
      },
      {
        src: "/images/residential.webp",
        alt: "Dome security camera mounted on the corner of a residential building",
      },
    ],
    faqs: [
      {
        q: "Can I watch my cameras from my phone?",
        a: "Yes. The camera systems we install support remote viewing through a mobile app, so you can check live and recorded video from anywhere.",
      },
      {
        q: "What is AI video surveillance?",
        a: "AI video surveillance uses analytics to recognise people, vehicles and licence plates and to send alerts when an event happens. It helps you respond as something happens rather than reviewing footage later.",
      },
      {
        q: "How long is video kept?",
        a: "It depends on the number of cameras, their settings and the recorder we specify. Systems can be designed for three months or more of storage. Tell us what you need and we'll size it.",
      },
      {
        q: "Do you have cameras for sites without power?",
        a: "Yes. Our mobile camera towers, with solar-powered options, cover construction sites, yards and events where there is no fixed infrastructure.",
      },
    ],
    related: ["access-control", "alarm-monitoring", "network-cabling"],
    solutionSlugs: ["ai-surveillance", "mobile-towers"],
  },
  {
    slug: "alarm-monitoring",
    navLabel: "Alarm Monitoring",
    icon: "alarm",
    title: "Alarm Systems & 24/7 Monitoring Windsor | TeleGroup Security",
    description:
      "Business and home alarm systems in Windsor and Essex County: motion and glass-break sensors, sirens, panic buttons and optional monitoring through our alarm monitoring centre.",
    h1: "Alarm Systems and 24/7 Monitoring in Windsor-Essex",
    eyebrow: "Alarms & monitoring",
    serviceType: "Alarm system installation and monitoring",
    summary: "Intrusion alarms with sensors, sirens, panic options and monitoring.",
    intro: [
      "TeleGroup Security installs alarm systems for businesses and homes across Windsor and Essex County. Each system is tuned to the property instead of sold as a generic package, with sensors placed where they will catch a real intrusion.",
      "Motion, glass-break and perimeter sensors trigger sirens and send instant alerts when something happens. Panic buttons can be added for high-risk areas such as reception desks and cash points.",
      "Alarm monitoring is available as an option. When a monitored alarm goes off, our alarm monitoring centre receives the signal and calls you or your emergency contacts. We can also connect your alarm with your cameras and access control so the whole system works together.",
    ],
    installsHeading: "Alarm systems we install",
    installs: [
      "Business alarm systems",
      "Home alarm systems",
      "Motion and glass-break sensors",
      "Perimeter protection",
      "Indoor and outdoor sirens",
      "Panic button options",
      "Instant alerts and notifications",
      "Monitored response options",
    ],
    audienceHeading: "Who it's for",
    audiences: [
      "Offices and commercial buildings",
      "Restaurants and retail",
      "Industrial and manufacturing facilities",
      "Auto dealerships",
      "Homes",
    ],
    images: [
      {
        src: "/images/alarm-intrusion.webp",
        alt: "Wall-mounted alarm touchscreen showing an armed status",
      },
      {
        src: "/images/alarm.webp",
        alt: "Alarm sensors, security cameras and a keypad laid out on a building floor plan",
      },
    ],
    faqs: [
      {
        q: "Is monitoring included with every alarm?",
        a: "Monitoring is optional. You can have a local alarm with sirens and alerts to your phone, or add monitoring through our alarm monitoring centre.",
      },
      {
        q: "Who is contacted when a monitored alarm goes off?",
        a: "Our alarm monitoring centre receives the alarm signal and calls you or the emergency contacts on your account.",
      },
      {
        q: "What sensors do you install?",
        a: "Motion sensors, glass-break sensors and perimeter protection, along with indoor and outdoor sirens. Panic buttons are available for higher-risk areas.",
      },
      {
        q: "Can the alarm work with my cameras?",
        a: "Yes. We design alarms, cameras and access control to work as one system rather than separate products.",
      },
    ],
    related: ["security-cameras", "access-control", "intercoms"],
    solutionSlugs: ["alarm-intrusion", "monitoring-support"],
  },
  {
    slug: "intercoms",
    navLabel: "Video Intercoms",
    icon: "access",
    title: "Video Intercom & Door Entry Systems Windsor | TeleGroup",
    description:
      "Video intercom and door entry systems in Windsor and Essex County, including apartment buzzer system replacements, with remote door release and access control integration.",
    h1: "Video Intercom and Door Entry Systems in Windsor",
    eyebrow: "Video intercoms",
    serviceType: "Video intercom and door entry system installation",
    summary: "Video door entry for buildings, with remote release and access integration.",
    intro: [
      "A video intercom lets you see and speak with visitors before you let them in. TeleGroup Security installs video intercom and door entry systems for condo and apartment buildings, offices, commercial properties and homes in Windsor and Essex County.",
      "For multi-family buildings, a video intercom replaces an older apartment buzzer system with a clear video entry panel at the main door. Tenants can identify visitors and release the door, and property managers get a system that is easier to manage.",
      "Intercoms work best as part of a complete entry system. We connect video intercoms with access control, so the same entrance handles visitor calls, tenant or staff credentials and remote door release. Each system is installed with clean cabling and documented on handover.",
    ],
    installsHeading: "Door entry systems we install",
    installs: [
      "Video intercom systems",
      "Apartment and condo entry panels",
      "Video doorbells",
      "Remote door release",
      "Tenant and visitor access",
      "Access control integration",
    ],
    audienceHeading: "Who it's for",
    audiences: [
      "Condo and apartment buildings",
      "Property managers",
      "Offices and commercial buildings",
      "Homes",
    ],
    brands: ["Akuvox", "Axis", "Mircom"],
    images: [
      {
        src: "/images/access-control.webp",
        alt: "Visitor selecting a contact on a touchscreen video intercom at a building entrance",
      },
      {
        src: "/images/reliability.webp",
        alt: "Keypad entry lock on a door connected to a smart home system",
      },
    ],
    faqs: [
      {
        q: "Can you replace an old apartment buzzer system?",
        a: "Yes. We install video intercoms for apartment and condo buildings, which can replace an older buzzer system at the main entrance.",
      },
      {
        q: "Can the intercom open the door?",
        a: "Yes. Remote door release lets the person answering the intercom let a visitor in.",
      },
      {
        q: "Can an intercom work with access control?",
        a: "Yes. We install video intercom and access control together, so visitors use the intercom while tenants or staff use their own credentials at the same door.",
      },
    ],
    related: ["access-control", "security-cameras", "network-cabling"],
    solutionSlugs: ["access-control"],
  },
  {
    slug: "network-cabling",
    navLabel: "Network Cabling",
    icon: "cable",
    title: "Low Voltage & Network Cabling Windsor | TeleGroup Security",
    description:
      "Low voltage wiring and network cabling in Windsor and Essex County: structured data cabling, new-construction pre-wire, racks, Wi-Fi and cable testing from TeleGroup Security.",
    h1: "Low Voltage Wiring and Network Cabling in Windsor",
    eyebrow: "Network cabling",
    serviceType: "Low voltage wiring and network cabling",
    summary: "Structured data cabling, pre-wire, racks and Wi-Fi infrastructure.",
    intro: [
      "Every camera, door controller, intercom and computer depends on the cabling behind the wall. TeleGroup Security is a low voltage contractor providing network cabling and low voltage wiring for businesses, multi-family buildings and homes across Windsor and Essex County.",
      "We run structured data cabling, build out racks and network equipment, and set up Wi-Fi access points. For new construction we pre-wire the building for security, network and future systems, so there is room to add more later.",
      "The difference between a system that lasts and one that fails is often the cabling. Ours is installed cleanly, labelled, tested and documented, so anyone working on the system later knows exactly what is where. We can also connect multiple buildings on one site.",
    ],
    installsHeading: "Cabling and network work we do",
    installs: [
      "Structured data cabling",
      "Security and network cabling",
      "New-construction pre-wire",
      "Rack build-out and cable management",
      "Network switches and equipment",
      "Wi-Fi access point setup",
      "Multi-building connections",
      "Cable testing, labelling and documentation",
    ],
    audienceHeading: "Who it's for",
    audiences: [
      "Offices and commercial buildings",
      "New construction",
      "Condo and apartment buildings",
      "Industrial and manufacturing facilities",
      "Homes",
    ],
    images: [
      {
        src: "/images/low-voltage.webp",
        alt: "Bundled, labelled cables terminated in a wiring rack",
      },
      {
        src: "/images/network.webp",
        alt: "Rows of network equipment racks in a server room",
      },
    ],
    faqs: [
      {
        q: "Do you pre-wire new construction?",
        a: "Yes. We pre-wire new buildings for security, network and other low voltage systems, with room for systems you add later.",
      },
      {
        q: "Is the cabling tested and labelled?",
        a: "Yes. We test our cabling and label and document it, so it is easy to maintain and expand.",
      },
      {
        q: "Do you set up Wi-Fi and network equipment?",
        a: "Yes. We install network switches and racks and set up Wi-Fi access points as part of the network infrastructure.",
      },
      {
        q: "Can you connect more than one building?",
        a: "Yes. We provide multi-building connections for sites with more than one building.",
      },
    ],
    related: ["security-cameras", "access-control", "intercoms"],
    solutionSlugs: ["network-wifi", "low-voltage"],
  },
];

export function getService(slug: ServiceSlug): Service {
  const s = services.find((x) => x.slug === slug);
  if (!s) throw new Error(`Unknown service ${slug}`);
  return s;
}

export function serviceForSolution(solutionSlug: string): Service | undefined {
  return services.find((s) => s.solutionSlugs.includes(solutionSlug));
}
