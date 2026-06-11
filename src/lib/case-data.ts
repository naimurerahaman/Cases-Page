export type ProductOption = {
  label: string;
  active?: boolean;
};

export type CaseStudy = {
  title: string;
  country: string;
  equipment: string;
  image: string;
  project?: string;
};

export const productOptions: ProductOption[] = [
  { label: "Excavator", active: true },
  { label: "Concrete Machinery" },
  { label: "Hoisting Machinery" },
  { label: "Road Machinery" },
  { label: "Port Machinery" },
  { label: "Heavy Truck" },
];

export const caseStudies: CaseStudy[] = [
  {
    title: "Manair Mid Manair water reservoir (Dam)",
    country: "India",
    project: "Manair Mid Manair water reservoir (Dam)",
    equipment: "5 units of SY210C",
    image: "/case-hero.webp",
  },
  {
    title: "The tabular foundation of living areas",
    country: "USA",
    equipment: "SY235C",
    image: "/case-foundation.webp",
  },
  {
    title: "Infrastructure construction",
    country: "Turkey",
    equipment: "6 excavators",
    image: "/case-infrastructure.webp",
  },
  {
    title: "Maldives International",
    country: "Maldives",
    equipment: "SY215, SY235, SY335LR",
    image: "/case-maldives.webp",
  },
  {
    title: "Rio Olympic Park",
    country: "Brazil",
    equipment: "SY215C",
    image: "/case-rio.webp",
  },
  {
    title: "Dutch field construction",
    country: "Netherlands",
    equipment: "SY750H",
    image: "/case-dutch.webp",
  },
  {
    title: "Sri Lanka southern railway",
    country: "Sri Lanka",
    equipment: "SY365H, SY750H",
    image: "/case-railway.webp",
  },
];

export const buildSlides = [
  {
    title: "Hong Kong Zhuhai Macao Bridge",
    image: "/case-railway.webp",
    eyebrow: "Bridge erection",
  },
  {
    title: "Green Point Stabilization Works",
    image: "/case-dutch.webp",
    eyebrow: "Heavy-duty performance",
  },
  {
    title: "Maldives International",
    image: "/case-maldives.webp",
    eyebrow: "Marine logistics",
  },
  {
    title: "Rio Olympic Park",
    image: "/case-rio.webp",
    eyebrow: "Urban earthworks",
  },
];

export const footerColumns = [
  {
    title: "Products",
    links: ["Concrete Machinery", "Excavator", "Crane", "Road Machinery", "Port Machinery", "Mining & Tunneling", "Truck"],
  },
  {
    title: "Solutions",
    links: ["Earthworks", "Urban Construction", "Mining", "Large Excavators", "Wind Farm Solutions"],
  },
  {
    title: "Cases",
    links: ["Excavator", "Concrete Machinery", "Hoisting Machinery", "Road Machinery", "Port Machinery"],
  },
  {
    title: "Service",
    links: ["Maintenance", "Parts", "Service Network", "Contact Support"],
  },
  {
    title: "About",
    links: ["About Us", "Milestones", "Leadership", "Innovation", "Sustainability", "Careers", "News"],
  },
];
