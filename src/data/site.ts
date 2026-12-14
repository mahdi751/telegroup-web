export const SITE_URL = "https://telegroup.ca";

const mapsQuery = encodeURIComponent(
  "TeleGroup Security, 2473 Ouellette Ave, Suite 4, Windsor, ON N8X 1L5"
);

export const company = {
  name: "TeleGroup Security",
  legalName: "1001645323 Ontario Inc.",
  tagline: "The Power To Protect",
  positioning: "The Power To Protect",
  phone: "(519) 258-1888",
  phoneHref: "tel:+15192581888",
  phoneSchema: "+1-519-258-1888",
  email: "info@telegroup.ca",
  web: "www.telegroup.ca",
  address: {
    street: "2473 Ouellette Ave, Suite 4",
    city: "Windsor",
    region: "ON",
    postal: "N8X 1L5",
    country: "Canada",
    countryCode: "CA",
  },
  hours: {
    display: "Mon–Fri 9:00 AM–7:00 PM",
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    opens: "09:00",
    closes: "19:00",
  },
  directionsUrl: `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`,
  mapEmbedUrl: `https://www.google.com/maps?q=${mapsQuery}&output=embed`,
  logoUrl: `${SITE_URL}/logo-dark.png`,
  region: "Windsor · Essex · Southwestern Ontario · Michigan",
  social: {
    facebook: "https://www.facebook.com/TelegroupCA",
    instagram: "https://www.instagram.com/telegroup_security",
  },
};

export const fullAddress = `${company.address.street}, ${company.address.city}, ${company.address.region} ${company.address.postal}`;

export const areasServed = [
  "Windsor",
  "LaSalle",
  "Tecumseh",
  "Amherstburg",
  "Lakeshore",
  "Kingsville",
  "Leamington",
  "Essex",
];

export const businessId = `${SITE_URL}/#business`;

export const businessJsonLd = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  "@id": businessId,
  name: company.name,
  legalName: company.legalName,
  url: `${SITE_URL}/`,
  logo: company.logoUrl,
  image: company.logoUrl,
  telephone: company.phoneSchema,
  email: company.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: company.address.street,
    addressLocality: company.address.city,
    addressRegion: company.address.region,
    postalCode: company.address.postal,
    addressCountry: company.address.countryCode,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: company.hours.days,
      opens: company.hours.opens,
      closes: company.hours.closes,
    },
  ],
  areaServed: areasServed.map((name) => ({ "@type": "City", name })),
  sameAs: [company.social.facebook, company.social.instagram],
};

export const stats = [
  { value: "15+", label: "Years of Experience", sub: "Delivering professional security & low-voltage solutions.", icon: "growth" },
  { value: "1,000+", label: "Projects completed", sub: "residential to industrial", icon: "check" },
  { value: "24/7", label: "Support & monitoring", sub: "options on every system", icon: "headset" },
  { value: "1", label: "Accountable team", sub: "design through support", icon: "people" },
];

export type Solution = {
  slug: string;
  index: string;
  title: string;
  short: string;
  description: string;
  features: string[];
  icon: string;
};

export const solutions: Solution[] = [
  {
    slug: "ai-surveillance",
    index: "01",
    title: "AI Surveillance Systems",
    short: "Intelligent camera systems with analytics, recognition, and real-time alerting.",
    description:
      "Cameras that do more than record. AI-driven analytics identify threats early, recognize plates and faces, and push alerts the moment something matters, so you respond in real time instead of reviewing footage after the fact.",
    features: [
      "License plate recognition",
      "Facial recognition options",
      "Remote viewing & mobile app",
      "Motion & event alerts",
      "3+ months of storage",
      "AI-powered threat detection",
    ],
    icon: "camera",
  },
  {
    slug: "access-control",
    index: "02",
    title: "Access Control & Intercom",
    short: "Managed entry across doors, gates, and elevators from a single platform.",
    description:
      "Control exactly who enters, where, and when. Manage staff, visitors, and vehicles across every entry point from one platform, with video intercom, remote release, and mobile credentials that scale with your building.",
    features: [
      "Mobile & fob access",
      "Video intercom systems",
      "Remote door release",
      "Multi-door management",
      "Visitor access control",
      "Elevator & gate integration",
    ],
    icon: "access",
  },
  {
    slug: "alarm-intrusion",
    index: "03",
    title: "Alarm & Intrusion Protection",
    short: "Detection engineered to alert the right people before damage is done.",
    description:
      "Intrusion detection tuned to your property, not a generic package. Motion, glass-break, and perimeter sensors trigger the right response instantly, with monitored options and panic features for high-risk areas.",
    features: [
      "Motion & glass-break sensors",
      "Indoor & outdoor sirens",
      "Instant alerts & notifications",
      "Panic button options",
      "Monitored response",
      "Perimeter protection",
    ],
    icon: "alarm",
  },
  {
    slug: "network-wifi",
    index: "04",
    title: "Network & Wi-Fi Infrastructure",
    short: "Enterprise-grade connectivity underpinning every system we deploy.",
    description:
      "Every camera, controller, and sensor depends on the network beneath it. We build reliable, high-performance infrastructure, structured cabling, switching, and coverage engineered to carry your entire technology stack without compromise.",
    features: [
      "Structured cabling",
      "Network switches & equipment",
      "Wi-Fi access point setup",
      "Multi-building connections",
      "Racks & cable management",
      "Testing & troubleshooting",
    ],
    icon: "network",
  },
  {
    slug: "smart-automation",
    index: "05",
    title: "Smart Automation",
    short: "Lighting, climate, audio, and security unified under one control layer.",
    description:
      "Bring lighting, climate, audio, locks, and cameras under one intelligent control layer. Scenes and schedules run automatically, and everything responds to a single app or your voice, for comfort and control that feels effortless.",
    features: [
      "Scenes & schedules",
      "Smart lock & camera integration",
      "Lighting & climate control",
      "Audio system integration",
      "App & voice control",
      "Automation rules",
    ],
    icon: "automation",
  },
  {
    slug: "low-voltage",
    index: "06",
    title: "Low-Voltage & Structured Cabling",
    short: "Clean, labeled, documented cabling, the backbone of reliable systems.",
    description:
      "The difference between a system that lasts and one that fails is what's behind the wall. We deliver clean, labeled, fully documented cabling, pre-wired for new construction and built with headroom for whatever you add next.",
    features: [
      "New-construction pre-wire",
      "Security & network cabling",
      "Rack build-out",
      "Cable testing & certification",
      "Labeling & documentation",
      "System expansion wiring",
    ],
    icon: "cable",
  },
  {
    slug: "mobile-towers",
    index: "07",
    title: "Mobile Camera Towers",
    short: "Rapid-deploy surveillance for sites without fixed infrastructure.",
    description:
      "Instant coverage where there's no power and no infrastructure. Solar-powered, rapid-deploy towers protect construction sites, yards, and events, with live remote viewing and the flexibility to relocate as the site changes.",
    features: [
      "Solar-powered options",
      "PTZ camera options",
      "Live remote viewing",
      "Motion & event alerts",
      "Recorded video storage",
      "Flexible relocation",
    ],
    icon: "tower",
  },
  {
    slug: "monitoring-support",
    index: "08",
    title: "Monitoring, Service & Support",
    short: "The relationship continues after commissioning, by design.",
    description:
      "We don't install and disappear. Ongoing monitoring, remote diagnostics, training, and maintenance keep your system performing for years, with responsive support that's there the moment you call.",
    features: [
      "24/7 monitoring options",
      "Remote diagnostics",
      "Team training",
      "Maintenance plans",
      "System adjustments",
      "Responsive support",
    ],
    icon: "support",
  },
];

export type Industry = {
  slug: string;
  title: string;
  headline: string;
  description: string;
  needs: string[];
  tags: string[];
  icon: string;
};

export const industries: Industry[] = [
  {
    slug: "construction",
    title: "Construction Sites",
    headline: "Built for active job sites",
    description:
      "Sites face theft, vandalism, and after-hours activity while infrastructure is still going in. We deploy rapidly, monitor around the clock, and relocate coverage as the project advances.",
    needs: [
      "Mobile camera tower rental",
      "Temporary surveillance systems",
      "PTZ camera coverage",
      "Remote live viewing",
      "Motion & event alerts",
      "Job-site access control",
      "After-hours monitoring",
      "Flexible relocation",
    ],
    tags: ["Mobile towers", "After-hours monitoring", "Material protection"],
    icon: "construction",
  },
  {
    slug: "commercial",
    title: "Commercial Properties",
    headline: "Built for business environments",
    description:
      "Offices, mixed-use, and professional buildings need systems that protect people and assets without slowing daily operations. We design around entrances, staff flow, and the access levels your business actually runs on.",
    needs: [
      "Security camera coverage",
      "Controlled entry for staff & visitors",
      "Alarm & intrusion protection",
      "Intercom & door release",
      "Network & Wi-Fi infrastructure",
      "Remote access & management",
      "Structured cabling",
      "Room to expand",
    ],
    tags: ["Offices", "Mixed-use", "Professional buildings"],
    icon: "commercial",
  },
  {
    slug: "residential",
    title: "Residential & Multi-Family",
    headline: "Built for homes & apartment living",
    description:
      "From single homes to apartment buildings, we build systems that are secure, manageable, and built around the way people live, with tenant access, video intercom, and coverage for common and parking areas.",
    needs: [
      "Home security cameras",
      "Alarm & intrusion protection",
      "Smart home automation",
      "Video doorbells & intercom",
      "Building access control",
      "Tenant & visitor access",
      "Parking & entrance coverage",
      "Smart parking gate entry",
    ],
    tags: ["Video intercom", "Tenant access", "Parking coverage"],
    icon: "residential",
  },
  {
    slug: "industrial-manufacturing",
    title: "Industrial & Manufacturing",
    headline: "Built for operational environments",
    description:
      "Production facilities, warehouses, and yards have restricted zones, shift patterns, and shipping areas that all need control. We design systems around work areas, gates, and the operations that keep the business running.",
    needs: [
      "Wide-area camera coverage",
      "Production-area surveillance",
      "License plate recognition",
      "Controlled gate & door access",
      "Restricted-area protection",
      "Yard & parking coverage",
      "Alarm & intrusion protection",
      "Inventory zone protection",
    ],
    tags: ["LPR at gates", "PTZ coverage", "Shipping / receiving"],
    icon: "manufacturing",
  },
  {
    slug: "restaurants-retail",
    title: "Restaurant & Retail",
    headline: "Built for daily operations",
    description:
      "Retail and hospitality need protection that staff can live with every day. We design around customer areas, cash points, and kitchens, keeping the system simple while covering what matters.",
    needs: [
      "Security camera coverage",
      "Cash register monitoring",
      "Alarm & intrusion protection",
      "Audio & speaker options",
      "Remote viewing from phone",
      "Staff access control",
      "Inventory & storage protection",
      "Clean, low-disruption install",
    ],
    tags: ["Cash points", "Entrances", "Staff access"],
    icon: "retail",
  },
  {
    slug: "auto-dealerships",
    title: "Auto Dealerships",
    headline: "Built for lot and showroom protection",
    description:
      "Dealerships need full-lot visibility, entrance control, and license plate recognition across sales, service, and delivery areas. We engineer coverage that protects inventory without disrupting daily traffic flow.",
    needs: [
      "Panoramic lot coverage",
      "License plate recognition",
      "Entrance & gate monitoring",
      "Showroom & service bay cameras",
      "PTZ tracking for active deterrence",
      "After-hours intrusion alerts",
      "Remote viewing from phone",
      "Inventory perimeter protection",
    ],
    tags: ["LPR at gates", "Lot coverage", "Showroom monitoring"],
    icon: "automotive",
  },
  {
    slug: "special-events",
    title: "Special Events",
    headline: "Built for temporary deployments",
    description:
      "Festivals, concerts, and private events need rapid-deploy surveillance where fixed infrastructure doesn't exist. We deliver mobile towers, live monitoring, and flexible coverage that moves with the event.",
    needs: [
      "Mobile camera tower rental",
      "Rapid site deployment",
      "Live remote viewing",
      "Crowd & perimeter monitoring",
      "Motion & event alerts",
      "After-hours monitoring",
      "Flexible relocation",
      "Recorded video storage",
    ],
    tags: ["Mobile towers", "Rapid deploy", "Perimeter coverage"],
    icon: "events",
  },
  {
    slug: "municipal-government",
    title: "Municipal & Government",
    headline: "Built for public-sector requirements",
    description:
      "Municipal buildings, parks, and public facilities need reliable, documented systems that meet compliance standards. We design around public access points, restricted areas, and the accountability public institutions require.",
    needs: [
      "Public entrance monitoring",
      "Access control for staff areas",
      "Parking & perimeter coverage",
      "Alarm & intrusion protection",
      "Network & Wi-Fi infrastructure",
      "Documented system handover",
      "Remote access & management",
      "Scalable multi-site coverage",
    ],
    tags: ["Public access", "Compliance-ready", "Multi-site"],
    icon: "government",
  },
];

export const method = [
  {
    index: "01",
    title: "Assess",
    body: "We walk the property and map risks, entrances, blind spots, and operating patterns, before a single product is chosen.",
  },
  {
    index: "02",
    title: "Engineer",
    body: "The system is designed and specified around the site, with clean documentation and headroom built in for growth.",
  },
  {
    index: "03",
    title: "Deploy",
    body: "Clean installation: labeled cabling, organized racks, fully tested and commissioned to perform from day one.",
  },
  {
    index: "04",
    title: "Sustain",
    body: "Training, monitoring options, remote diagnostics, and responsive support, long after the invoice is settled.",
  },
];

export const assurance = [
  {
    title: "Licensed & Insured",
    body: "Fully licensed and insured for security and low-voltage work in Ontario.",
  },
  {
    title: "Certified Installers",
    body: "Manufacturer-trained and certified on the platforms we deploy.",
  },
  {
    title: "Documented Handover",
    body: "As-built documentation, labeling, and credentials on every project.",
  },
  {
    title: "Responsive by Standard",
    body: "Quotes within one business day; support that answers when you call.",
  },
];

export const whyUs = [
  {
    title: "Clean, Professional Work",
    body: "Clean cabling, proper equipment placement, and a finished result that looks as good as it performs.",
    icon: "shield",
  },
  {
    title: "Complete Technology Solutions",
    body: "Cameras, access, alarms, networking, automation, and low-voltage, engineered to work as one system.",
    icon: "grid",
  },
  {
    title: "Built Around Your Property",
    body: "Every project is planned around your layout, risks, blind spots, and future expansion.",
    icon: "target",
  },
  {
    title: "Reliable Support",
    body: "Setup, training, remote access, and system adjustments long after installation.",
    icon: "headset",
  },
  {
    title: "Long-Term Thinking",
    body: "Systems built to expand as your property or business grows and changes.",
    icon: "growth",
  },
  {
    title: "Family Values",
    body: "A family heritage spanning 15+ years. We treat every property like our own.",
    icon: "people",
  },
];

export const serviceAreas = [
  "Windsor & Essex County",
  "LaSalle",
  "Amherstburg",
  "Tecumseh",
  "Kingsville",
  "Leamington",
  "Belle River",
  "Chatham",
  "London",
  "Sarnia",
  "Michigan",
];

export const solutionImages: Record<string, string> = {
  "ai-surveillance": "/images/ai-surveillance.webp",
  "access-control": "/images/access-control.webp",
  "alarm-intrusion": "/images/alarm-intrusion.webp",
  "network-wifi": "/images/network.webp",
  "smart-automation": "/images/reliability.webp",
  "low-voltage": "/images/low-voltage.webp",
  "mobile-towers": "/images/mobile-towers.webp",
  "monitoring-support": "/images/monitoring-support.webp",
};

export const industryImages: Record<string, string> = {
  construction: "/images/construction-sites.webp",
  commercial: "/images/commercial-properties.webp",
  residential: "/images/residential-multi-family.webp",
  "industrial-manufacturing": "/images/industrial-manufacturing.webp",
  "restaurants-retail": "/images/restaurant-retail.webp",
  "auto-dealerships": "/images/auto-dealerships.webp",
  "special-events": "/images/special-events.webp",
  "municipal-government": "/images/municipal-government.webp",
};

export const propertyTypes = [
  "Construction Site",
  "Commercial Property",
  "Residential / Multi-Family",
  "Industrial / Manufacturing",
  "Restaurant / Retail",
  "Auto Dealership",
  "Special Event",
  "Municipal / Government",
  "Other",
];
