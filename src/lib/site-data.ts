import img1 from "@/assets/projects/3MVA-11KV.jpg.jpeg";
import img2 from "@/assets/projects/3MVA_DISPACH.jpg.jpeg";
import img3 from "@/assets/projects/2MVA_REACTER.jpg.jpeg";
import img4 from "@/assets/projects/2.5MVA_DRY_TYPE_REPARING.jpg.jpeg";
import img5 from "@/assets/projects/esp.jpg.jpeg";
import img6 from "@/assets/projects/esp1.jpg.jpeg";
import img7 from "@/assets/projects/ESP_ON_SITE_TESTING.jpg.jpeg";

export const COMPANY = {
  name: "Aarth Electricals",
  tagline: "Engineering Reliable Power Solutions",
  proprietor: "Dhaval V. Patel",
  phonePrimary: "+917069299545",
  phonePrimaryFmt: "+91 70692 99545",
  phoneSecondary: "+917069299545",
  phoneSecondaryFmt: "+91 70692 99545",
  whatsapp: "917069299545",
  emailPrimary: "aarthelectricals1@gmail.com",
  emailSales: "salesaarthelectricals@gmail.com",
  address: {
    line1: "Plot No. 127, Aatmiya-2 Industrial Park",
    line2: "Village – Manglej, Nr. Por",
    line3: "Dist. Vadodara – 391243, Gujarat, India",
  },
  hours: "Mon – Sat: 9:00 AM – 7:00 PM",
};

export const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/products", label: "Products" },
  { to: "/services", label: "Services" },
  
  
  { to: "/gallery", label: "Gallery" },
  { to: "/clients", label: "Clients" },
  { to: "/contact", label: "Contact" },
] as const;

export const PROJECT_IMAGES = { img1, img2, img3, img4, img5, img6, img7 };

export type Product = {
  slug: string;
  name: string;
  short: string;
  capacity: string;
  image: string;
  features: string[];
  applications: string[];
  advantages: string[];
  specs: { label: string; value: string }[];
};

export const PRODUCTS: Product[] = [
  {
    slug: "power-transformer",
    name: "Power Transformer",
    short: "Custom-designed power transformers up to 10 MVA in the 66 kV class, engineered for utility and industrial substations.",
    capacity: "Up to 10 MVA, 66 kV Class",
    image: img1,
    features: ["Copper HV & LV windings", "Low no-load & load losses", "OLTC / off-circuit tap changer", "Radiator / ONAN cooling", "Silica-gel breather with oil seal"],
    applications: ["Utility substations", "Industrial plants", "Renewable evacuation", "Power distribution"],
    advantages: ["High efficiency", "Long service life", "Low maintenance", "International build quality"],
    specs: [
      { label: "Rating", value: "Up to 10 MVA" },
      { label: "Voltage class", value: "Up to 66 kV" },
      { label: "Cooling", value: "ONAN / ONAF" },
      { label: "Standard", value: "IS 2026 / IEC 60076" },
      { label: "Vector group", value: "Dyn11 (standard)" },
    ],
  },
  {
    slug: "distribution-transformer",
    name: "Distribution Transformer",
    short: "Reliable oil-cooled distribution transformers for step-down duty in commercial, industrial and infrastructure networks.",
    capacity: "25 kVA – 2500 kVA, up to 33 kV",
    image: img2,
    features: ["Hermetically sealed or conservator", "CRGO cold-rolled core", "Copper wound coils", "Low losses (BEE star ratings)", "Corrosion-resistant paint"],
    applications: ["Commercial complexes", "Housing societies", "Industrial feeders", "MSEB / DISCOM projects"],
    advantages: ["Compact footprint", "Low audible noise", "Robust construction", "Ready stock available"],
    specs: [
      { label: "Rating", value: "25 kVA – 2500 kVA" },
      { label: "Voltage class", value: "11 kV / 22 kV / 33 kV" },
      { label: "Cooling", value: "ONAN" },
      { label: "Standard", value: "IS 1180 / IS 2026" },
      { label: "Impedance", value: "4.5% – 6.25%" },
    ],
  },
  {
    slug: "furnace-transformer",
    name: "Furnace Transformer",
    short: "Heavy-duty furnace transformers built for arc, induction and submerged-arc furnace duty with high overload capability.",
    capacity: "Up to 5 MVA, 33 kV Class",
    image: img3,
    features: ["High short-circuit strength", "Multiple secondary taps", "Water / oil cooling options", "Robust mechanical bracing", "Custom vector groups"],
    applications: ["Steel melting shops", "Foundries", "Induction heating", "Ferro-alloy plants"],
    advantages: ["Withstands repeated short-circuits", "Wide voltage regulation", "Purpose-built for furnace duty"],
    specs: [
      { label: "Rating", value: "Up to 5 MVA" },
      { label: "Voltage class", value: "Up to 33 kV" },
      { label: "Duty", value: "Continuous furnace" },
      { label: "Cooling", value: "ONAN / OFWF" },
    ],
  },
  {
    slug: "dry-type-transformer",
    name: "Dry Type Transformer",
    short: "Cast Resin (CRT) and Vacuum Pressure Impregnated (VPI) dry-type transformers — oil-free, fire-safe and ideal for indoor installations.",
    capacity: "Up to 5 MVA, 33 kV Class",
    image: img4,
    features: ["Class F / H insulation", "Vacuum cast in HEDRICH plant (Germany)", "IP00 / IP23 / IP31 enclosures", "Low partial discharge", "Environment-friendly"],
    applications: ["Hospitals & data centres", "Metros & airports", "High-rise buildings", "Marine & offshore"],
    advantages: ["Fire safe — no oil", "Zero pollution risk", "Maintenance free", "Compact indoor design"],
    specs: [
      { label: "Rating", value: "Up to 5 MVA" },
      { label: "Voltage class", value: "Up to 33 kV" },
      { label: "Insulation", value: "Class F / Class H" },
      { label: "Standard", value: "IEC 60076-11" },
    ],
  },
  {
    slug: "converter-duty-transformer",
    name: "Converter Duty Transformer",
    short: "Rectifier and converter-duty transformers for VFDs, drives, and electrochemical plants — designed for harmonic-rich loads.",
    capacity: "Custom ratings",
    image: img1,
    features: ["Harmonic-mitigating design", "Phase-shift windings (12 / 18 / 24 pulse)", "K-factor rated", "High mechanical strength"],
    applications: ["Variable-frequency drives", "Electrolysis / plating plants", "DC traction", "Rectifier duty"],
    advantages: ["Handles non-linear loads", "Reduced harmonic distortion", "Extended equipment life"],
    specs: [
      { label: "Rating", value: "Custom" },
      { label: "Pulse", value: "6 / 12 / 18 / 24" },
      { label: "K-factor", value: "K-4 to K-20" },
    ],
  },
  {
    slug: "esp-transformer",
    name: "ESP Transformer",
    short: "Electrostatic Precipitator (ESP) transformers — high-voltage rectifier sets for dust-collection systems in power and process plants.",
    capacity: "Up to 118 kVA / 70 kV DC",
    image: img5,
    features: ["Integrated HV rectifier", "High-voltage bushings", "Oil-filled tank", "Site-serviceable design"],
    applications: ["Thermal power plants", "Cement kilns", "Steel sinter plants", "Chemical industries"],
    advantages: ["Proven reliability", "In-house repair capability", "On-site testing & commissioning"],
    specs: [
      { label: "Rating", value: "Up to 118 kVA" },
      { label: "DC voltage", value: "Up to 70 kV" },
      { label: "Standard", value: "IS / IEC compliant" },
    ],
  },
  {
    slug: "oil-cooled-transformer",
    name: "Oil Cooled Transformer",
    short: "Conventional oil-cooled (ONAN / ONAF) transformers with radiators, conservator and Buchholz relay for outdoor substation duty.",
    capacity: "Up to 10 MVA, 66 kV Class",
    image: img2,
    features: ["Mineral oil insulated", "Conservator with oil-level gauge", "Buchholz relay protection", "PRV & MOG fitted", "Radiator cooling"],
    applications: ["Outdoor substations", "Utility feeders", "Large industrial plants"],
    advantages: ["Excellent cooling", "Field proven", "Easy on-site maintenance"],
    specs: [
      { label: "Rating", value: "Up to 10 MVA" },
      { label: "Cooling", value: "ONAN / ONAF" },
      { label: "Standard", value: "IS 2026" },
    ],
  },
  {
    slug: "transformer-repair",
    name: "Transformer Repair",
    short: "End-to-end repair of any make of transformer at our Vadodara works — burnout diagnosis, tear-down, winding replacement, tank refurbishment, testing.",
    capacity: "Up to 5 MVA, 33 kV in-shop · Up to 75 MVA, 132 kV on-site",
    image: img4,
    features: ["Complete diagnostics", "Core lamination check", "Winding replacement", "Tank cleaning & repainting", "Oil filtration / replacement", "Full pre-dispatch testing"],
    applications: ["Failed transformers", "Storm / lightning damage", "Overloaded units", "End-of-life refurbishment"],
    advantages: ["Fast turnaround", "Genuine copper windings", "Warranty-backed repair", "In-house test bay"],
    specs: [
      { label: "In-shop capacity", value: "Up to 5 MVA / 33 kV" },
      { label: "On-site capacity", value: "Up to 75 MVA / 132 kV" },
      { label: "Turnaround", value: "As per scope" },
    ],
  },
  {
    slug: "transformer-rewinding",
    name: "Transformer Rewinding",
    short: "Precision rewinding of HV and LV coils on our HEDRICH-equipped shop floor — for any make and vintage.",
    capacity: "Up to 5 MVA, 33 kV Class",
    image: img3,
    features: ["Copper conductor rewinding", "Cross-over & disc winding", "Vacuum drying & impregnation", "Ratio & polarity verified", "Post-rewind full test"],
    applications: ["Burnt-out units", "Voltage / tap change requirement", "Capacity upgrade"],
    advantages: ["Restores as-new performance", "Cost-effective vs new build", "Original nameplate ratings"],
    specs: [
      { label: "Capacity", value: "Up to 5 MVA / 33 kV" },
      { label: "Winding type", value: "HV / LV / regulating" },
    ],
  },
  {
    slug: "transformer-servicing",
    name: "Transformer Servicing",
    short: "Preventive and predictive maintenance — oil filtration, DGA, insulation resistance, tan-delta and full test-bay service.",
    capacity: "Up to 75 MVA, 132 kV Class",
    image: img7,
    features: ["Oil filtration & BDV testing", "Silica gel replacement", "Bushing inspection", "IR & tan-delta test", "Trip circuit check", "Painting & tightening"],
    applications: ["Annual maintenance contracts", "Post-installation checks", "Statutory testing"],
    advantages: ["Extends transformer life", "Prevents catastrophic failure", "Detailed test reports"],
    specs: [
      { label: "Service class", value: "Up to 75 MVA / 132 kV" },
      { label: "Reports", value: "Digital PDF" },
    ],
  },
];

export const SERVICES = [
  { title: "Manufacturing", desc: "In-house manufacturing of Power, Distribution, Furnace and Dry-Type transformers up to 5 MVA in the 33 kV class." },
  { title: "Repairing", desc: "Complete overhaul and repair of any make of transformer at our Vadodara works — with warranty." },
  { title: "Rewinding", desc: "HV and LV coil rewinding using genuine copper conductor and vacuum impregnation." },
  { title: "On-Site Overhauling", desc: "On-site overhauling of large transformers up to 75 MVA in the 132 kV class." },
  { title: "Installation", desc: "Turnkey transformer installation — foundation, positioning, oil filling, connections." },
  { title: "Commissioning", desc: "Pre-commissioning tests, charging and load-trial in coordination with utility engineers." },
  { title: "Testing", desc: "In-house test bay for ratio, polarity, insulation resistance, no-load, load-loss and impulse tests." },
  { title: "Maintenance", desc: "Preventive maintenance visits — filtration, silica gel, IR / tan-delta, bushings, breather." },
  { title: "Leakage Repair", desc: "Specialised oil-leakage sealing and gasket replacement without transformer shutdown wherever feasible." },
  { title: "Annual Maintenance", desc: "AMC packages with scheduled visits, digital test reports and priority breakdown response." },
  { title: "Emergency Support", desc: "24×7 breakdown response for critical installations across Western India." },
];

export const INDUSTRIES = [
  { name: "Steel", desc: "Furnace transformers, LT feeders and repair services for integrated steel and re-rolling plants." },
  { name: "Chemical", desc: "Rectifier and converter transformers for electrolysis, plating and process plants." },
  { name: "Cement", desc: "ESP transformers, LT distribution and preventive maintenance for cement kilns and raw mills." },
  { name: "Power Plants", desc: "Auxiliary, station and unit transformers with on-site 132 kV class servicing." },
  { name: "Textile", desc: "Distribution and dry-type transformers for spinning, weaving and processing units." },
  { name: "Infrastructure", desc: "Compact dry-type transformers for metros, airports, high-rise buildings and data centres." },
  { name: "Oil & Gas", desc: "Explosion-proof compatible transformers for refineries, terminals and pipeline stations." },
  { name: "Government Projects", desc: "DISCOM feeders, rural electrification and public infrastructure transformer supply." },
  { name: "Manufacturing Industries", desc: "General purpose distribution and furnace transformers for the wider manufacturing sector." },
];

export const CLIENTS = [
  "Indian Oil Corporation", "Bharat Heavy Electricals Ltd (BHEL)",
  "GSECL", "Torrent Power", "Adani Group", "Reliance Industries",
  "Gujarat State Electricity", "L&T", "Tata Chemicals", "GAIL India",
  "NTPC", "Hindalco", "UltraTech Cement", "Ambuja Cements",
  "JSW Steel", "Vedanta", "ONGC",
];

export const TESTIMONIALS = [
  { name: "Plant Engineer, Ferro-Alloy Unit", quote: "Aarth Electricals repaired our 3 MVA furnace transformer in record time. Detailed test reports and clean workmanship." },
  { name: "Maintenance Head, Cement Plant", quote: "Their ESP transformer team is a call away — the on-site testing and turnaround has kept our ESP running through peak season." },
  { name: "Project Manager, Substation EPC", quote: "Dispatched dry-type 2 MVA units well ahead of schedule with full type-test certification." },
];

export const PROJECTS_GALLERY = [
  { src: img1, caption: "3 MVA, 11 kV Power Transformer — Final Assembly & Testing", category: "Oil Cooled", year: "2024" },
  { src: img2, caption: "3 MVA Transformer — Dispatch Ready for Site Delivery", category: "Oil Cooled", year: "2024" },
  { src: img3, caption: "2 MVA Dry Type Cast Resin Reactor — HTT Germany", category: "Dry Type", year: "2023" },
  { src: img4, caption: "2.5 MVA Dry Type Transformer — Repair & Rewinding", category: "Repair", year: "2024" },
  { src: img5, caption: "ESP Transformer — Full Assembly, 118 kVA Class", category: "ESP", year: "2024" },
  { src: img6, caption: "ESP Transformers — Batch Dispatch, Multi-Unit Order", category: "ESP", year: "2023" },
  { src: img7, caption: "On-Site ESP Transformer Testing & Commissioning", category: "Installation", year: "2024" },
];

export const FACILITIES = [
  { title: "Vacuum Casting Plant", desc: "Fully automated HEDRICH (Germany) vacuum casting plant for cast-resin dry-type coils." },
  { title: "HV Winding Machines", desc: "2 dedicated HV winding machines for precision disc and layer windings up to 33 kV class." },
  { title: "LV Winding Machines", desc: "2 LV winding machines for foil and helical windings with continuous copper conductor." },
  { title: "Cross-Over Winding", desc: "Dedicated cross-over winding machine for specialty coils and reactors." },
  { title: "Testing Laboratory", desc: "In-house test bay for ratio, no-load, load-loss, IR, HV, tan-delta and impulse verification." },
  { title: "Oil Filtration & Filling", desc: "High-vacuum oil filtration and dry-air filling equipment for oil-cooled units up to 5 MVA." },
];

export const FAQS = [
  { q: "What is the largest transformer you can manufacture in-house?", a: "We manufacture Power, Distribution, Furnace and Dry-Type transformers up to 5 MVA in the 33 kV class at our Vadodara works." },
  { q: "What is the largest transformer you can service on-site?", a: "We overhaul and service transformers up to 75 MVA in the 132 kV class at customer sites across Western India." },
  { q: "Do you repair transformers of other makes?", a: "Yes. Our engineers have 18+ years of experience repairing and rewinding transformers of every major Indian and international make." },
  { q: "How long does a typical repair take?", a: "Turnaround depends on scope. A standard rewind of a distribution transformer is usually completed within 2–3 weeks including testing." },
  { q: "Do you provide test reports and warranty?", a: "Every manufactured and repaired unit ships with a full pre-dispatch digital test report and a written warranty." },
  { q: "Which standards do you build to?", a: "We build to IS 2026 / IS 1180 for oil-cooled and IEC 60076-11 for dry-type transformers, with type-test certification available on request." },
  { q: "Do you accept AMC (annual maintenance) contracts?", a: "Yes. We offer scheduled preventive maintenance contracts with priority breakdown response for critical installations." },
  { q: "Where are you located?", a: "Our factory and office are at Aatmiya-2 Industrial Park, Village Manglej (near Por), Vadodara – 391243, Gujarat." },
];