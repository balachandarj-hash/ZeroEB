export const site = {
  name: "ZeroEB",
  legalName: "Zero EB",
  url: "https://zeroeb.com",
  gbpUrl: "https://share.google/k2gjid1M57H07E3FN",
  googleMapsEmbedUrl:
    "https://maps.google.com/maps?q=Zero+EB,+No.5,+MSP+Complex,+Medavakkam+Main+Rd,+Madipakkam,+Chennai&ll=12.9721511,80.1911484&z=16&output=embed",
  description:
    "Trusted residential solar installers in Chennai & Madipakkam. Turnkey rooftop solar installation, PM Surya Ghar ₹78,000 subsidy support, and TANGEDCO/TNPDCL net metering.",
  email: "ecopower2026@gmail.com",
  phones: [
    { display: "+91 90425 17415", tel: "+919042517415" },
  ],
  whatsapp: "919042517415",
  hours: "Monday to Saturday, 9:00 am – 7:00 pm",
  address: {
    line: "No.5, MSP Complex, F-3, Medavakkam Main Rd, opposite Kumaran Theatre, Vigneshwar Nagar, Balaji Nagar, Madipakkam, Chennai, Tamil Nadu 600091",
    locality: "Madipakkam, Chennai",
    postalCode: "600091",
    lat: 12.9721511,
    lng: 80.1911484,
  },
  social: [
    { label: "Facebook", href: "https://www.facebook.com/zeroebdotcom" },
    { label: "Instagram", href: "https://www.instagram.com/zeroebdotcom/" },
    { label: "YouTube", href: "https://www.youtube.com/@zero_eb" },
    { label: "Google Maps", href: "https://share.google/k2gjid1M57H07E3FN" },
  ],
  gaId: "G-HM2L5ZZCHR",
  metaPixelId: process.env.NEXT_PUBLIC_META_PIXEL_ID || "1175520785450036",
  crmIntakeUrl: "https://zeroeb-crm-973629841015.us-east1.run.app/api/leads/intake",
} as const

export const priorityAreas = [
  "madipakkam",
  "medavakkam",
  "velachery",
  "nanganallur",
  "pallikaranai",
  "keelkattalai",
  "adambakkam",
  "kovilambakkam",
  "adyar",
  "thiruvanmiyur",
  "sholinganallur",
  "perungudi",
  "thoraipakkam",
  "tambaram",
  "chromepet",
  "selaiyur",
  "guindy",
  "anna-nagar",
  "porur",
  "t-nagar",
  "mylapore",
  "besant-nagar",
  "omr",
  "ecr",
] as const

export const systemPackages = [
  {
    kw: "2 kW",
    billRange: "₹2,000 – ₹3,500 / 2 months",
    unitsPerMonth: "~240 units / month",
    roofArea: "~160 – 200 sq. ft.",
    beforeSubsidy: "₹1.30 – ₹1.55 Lakh",
    subsidy: "₹60,000",
    netCost: "₹70,000 – ₹95,000",
    idealFor: "2 BHK homes without heavy AC load",
  },
  {
    kw: "3 kW",
    billRange: "₹3,500 – ₹6,000 / 2 months",
    unitsPerMonth: "~360 units / month",
    roofArea: "~240 – 300 sq. ft.",
    beforeSubsidy: "₹1.80 – ₹2.15 Lakh",
    subsidy: "₹78,000",
    netCost: "₹1.02 – ₹1.37 Lakh",
    idealFor: "Most Chennai 3 BHK independent houses (1–2 ACs)",
  },
  {
    kw: "5 kW",
    billRange: "₹6,500 – ₹11,000 / 2 months",
    unitsPerMonth: "~600 units / month",
    roofArea: "~400 – 480 sq. ft.",
    beforeSubsidy: "₹2.85 – ₹3.35 Lakh",
    subsidy: "₹78,000",
    netCost: "₹2.07 – ₹2.57 Lakh",
    idealFor: "Larger homes & villas with 2–3 ACs or EV charging",
  },
] as const

export const nav = [
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/solar-installation-chennai", label: "Chennai" },
  { href: "/our-work", label: "Our work" },
  { href: "/panel-cleaning", label: "Cleaning" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
] as const

export const reviews = [
  {
    name: "KIRAN BAUS",
    text: "Zero EB installed 5 Kwh solar system for me. Very good installation. Very supportive company. All best for Zero EB and team.",
  },
  {
    name: "Nithya Asai",
    text: "I am very satisfied with the solar energy system. The service provided was excellent and the staff member was professional, polite, and helpful throughout the process.",
  },
  {
    name: "Trytrytry Always",
    text: "We got our home 3kW solar installation done by them recently and the experience was excellent. The team handled everything end-to-end — subsidy process, paperwork, civil work, and the final installation.",
  },
  {
    name: "Sathyanarayana Pothuru",
    text: "Very informative on all aspects, friendly vibes to share concerns and patient explanation from them, methodically in their action.",
  },
  {
    name: "SWAMINATHAN THIAGARAJAN",
    text: "Excellent service. Knowledgeable technicians, prompt service. Strongly recommend to others.",
  },
  {
    name: "vincent s",
    text: "Good service and neat installation. The team was professional and completed the solar installation on time.",
  },
] as const

export const cleaningTiers = [
  { size: "Up to 3 kW", price: "₹750 per kW" },
  { size: "Up to 5 kW", price: "₹600 per kW" },
  { size: "Up to 10 kW", price: "₹500 per kW" },
  { size: "Above 10 kW", price: "₹450 per kW" },
] as const

export const maintenanceChecks: { title: string; points: string[] }[] = [
  {
    title: "Solar panel cleaning",
    points: [
      "Foam wash using a soft, non-abrasive cleaning solution",
      "Remove dust, bird droppings, leaves, and debris",
      "Clean panel surfaces with purified water",
      "Spot-clean stubborn stains and complete a final visual inspection",
    ],
  },
  {
    title: "Solar panel health inspection",
    points: [
      "Inspect for cracks, broken glass, and discoloration or hot spots",
      "Check the panel frame condition and mounting stability",
      "Check for moisture or water ingress",
      "Inspect the backsheet for damage",
    ],
  },
  {
    title: "Mounting structure inspection",
    points: [
      "Tighten loose nuts and bolts",
      "Inspect rails for corrosion and roof anchor points",
      "Verify overall structural stability",
      "Inspect for rust; repainting is available as an optional service",
    ],
  },
  {
    title: "DC cable inspection",
    points: [
      "Check cable insulation and UV damage",
      "Verify cable routing and tighten cable ties",
      "Check MC4 connectors",
      "Replace damaged connectors if required",
    ],
  },
  {
    title: "Earthing system verification",
    points: [
      "Check earth-pit connections and earthing continuity",
      "Inspect earth-wire condition and tighten terminals",
      "Measure earth resistance where applicable",
    ],
  },
  {
    title: "Lightning protection inspection",
    points: [
      "Inspect the lightning arrestor",
      "Verify grounding connection and physical condition",
      "Tighten all connections",
    ],
  },
  {
    title: "Inverter health check",
    points: [
      "Clean the inverter exterior, cooling fans, and ventilation area",
      "Review inverter error logs and firmware version",
      "Confirm normal operation and test emergency shutdown where applicable",
    ],
  },
  {
    title: "Electrical safety inspection",
    points: [
      "Inspect AC/DC isolators, MCBs, breakers, and SPD",
      "Tighten electrical terminals",
      "Check for overheating marks and inspect the distribution board",
    ],
  },
  {
    title: "Performance testing",
    points: [
      "Measure system voltage and current output",
      "Verify inverter efficiency against expected performance",
      "Identify underperforming strings and abnormal power loss",
    ],
  },
  {
    title: "Monitoring system verification",
    points: [
      "Check Wi-Fi connectivity and mobile-app monitoring",
      "Confirm live data reporting",
      "Test alerts and notifications",
    ],
  },
  {
    title: "Roof safety inspection",
    points: [
      "Check mounting points and roof waterproofing near brackets",
      "Verify no water leakage",
      "Inspect cable entry points and safe access pathways",
    ],
  },
  {
    title: "Vegetation and shading assessment",
    points: [
      "Identify new shading from trees or nearby obstructions",
      "Recommend trimming where required",
      "Verify sunlight exposure",
    ],
  },
  {
    title: "Bird protection inspection",
    points: [
      "Check bird-mesh condition and remove nesting material",
      "Clean bird droppings beneath panels",
      "Inspect for pest-related damage",
    ],
  },
  {
    title: "System documentation",
    points: [
      "Record maintenance activities and inspection findings",
      "Capture before-and-after photos",
      "Document power generation and recommendations",
    ],
  },
  {
    title: "Customer report",
    points: [
      "Cleaning completed and system health status",
      "Energy-generation performance and safety-inspection results",
      "Recommended repairs, if any, and technician observations",
      "Before-and-after photos",
    ],
  },
]

export const faqs = [
  {
    q: "How much PM Surya Ghar subsidy can Chennai homeowners get?",
    a: "Under the central PM Surya Ghar Muft Bijli Yojana, eligible residential grid-tied plants using Made-in-India DCR solar panels receive ₹30,000 for 1 kW, ₹60,000 for 2 kW, and ₹78,000 for 3 kW and above. ZeroEB handles the portal filing and supporting TANGEDCO/TNPDCL documentation.",
  },
  {
    q: "How much terrace space is needed for a 2 kW, 3 kW, or 5 kW solar system?",
    a: "Allow roughly 80–100 sq. ft. of shadow-free terrace per kW: around 160–200 sq. ft. for 2 kW, 240–300 sq. ft. for 3 kW, and 400–480 sq. ft. for 5 kW. During our free site visit from Madipakkam, we leave space around your water tank, stair head, and parapet shade.",
  },
  {
    q: "How do I know what system size I need?",
    a: "We review your bi-monthly TANGEDCO/TNPDCL electricity consumption, roof space, shading, and future energy needs during a site survey. As a thumb rule in Chennai, 1 kW generates roughly 4 units per day (120 units/month).",
  },
  {
    q: "Will solar work during Chennai’s monsoon season?",
    a: "Production varies with cloud cover, but a well-designed system continues to generate through the year. We size the plant and use corrosion-resistant elevated or flush mounting built for Chennai heat, rain, and coastal wind.",
  },
  {
    q: "How long does a residential installation and net metering take?",
    a: "Physical rooftop installation typically takes 1–3 days once materials arrive. Complete commissioning with TANGEDCO/TNPDCL bidirectional net-meter approval usually completes within a few weeks depending on local section office scheduling.",
  },
  {
    q: "Do I lose my EB connection?",
    a: "No. A typical home plant is grid-tied. Daytime use is served by the panels first, surplus units export to the EB grid via net metering, and after sunset the EB line supplies the home seamlessly.",
  },
  {
    q: "Do you provide support after installation?",
    a: "Yes. ZeroEB stays available from our Madipakkam office on Medavakkam Main Road for generation checks, panel cleaning, and annual maintenance contracts after switch-on.",
  },
] as const
