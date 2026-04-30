export type ProductSpec = { label: string; value: string };

export type Product = {
  slug: string;
  name: string;
  tonnage: string;
  category: "Cold Chamber" | "Hot Chamber" | "Hydraulic" | "Used Machines";
  model?: string;
  price?: string;
  applications: string[];
  description: string;
  specs?: ProductSpec[];
  image: string;
};

export const products: Product[] = [
  {
    slug: "120t-zinc-hot-chamber",
    name: "120 Ton Technical Zinc Die Casting Machine",
    tonnage: "120 Ton",
    category: "Hot Chamber",
    price: "Approx. ₹14,00,000 / Unit",
    applications: ["Zinc components", "Automotive small parts", "Electronics housings", "Metal pouring"],
    description:
      "120-ton hot chamber die casting machine for zinc alloy components. Engineered for automotive, electronics, and metal pouring applications with simple operation, strong productivity, and dedicated control panel.",
    specs: [
      { label: "Material to be Cast", value: "Zinc" },
      { label: "Machine Type", value: "Hot Chamber" },
      { label: "Die Locking Force", value: "120 Ton" },
      { label: "Max Casting Area", value: "50–100 cm²" },
      { label: "Country of Origin", value: "Made in India" },
      { label: "Grade", value: "Technical" },
    ],
    image: "https://4.imimg.com/data4/XL/MR/MY-6466527/die-casting-machine-for-zinc-500x500.jpg",
  },
  {
    slug: "120t-hydraulic-pressure",
    name: "120 Ton Hydraulic Pressure Die Casting Machine",
    tonnage: "120 Ton",
    category: "Hydraulic",
    price: "Approx. ₹14,00,000 / Unit",
    applications: ["Aluminium parts", "Zinc parts", "General industrial casting"],
    description:
      "Hydraulic pressure die casting machine with 80–200 ton locking range, MS/SS body, and a 650×650 mm die platen. Designed for aluminium and zinc casting in industrial environments where hydraulic precision matters.",
    specs: [
      { label: "Machine Type", value: "Hydraulic" },
      { label: "Material", value: "Aluminium, Zinc, etc." },
      { label: "Die Locking Force", value: "80–200 Ton" },
      { label: "Body", value: "MS / SS" },
      { label: "Die Platen", value: "650 × 650 mm" },
      { label: "Tie Bar Distance", value: "428 × 428 mm" },
      { label: "Die Height", value: "200–450 mm" },
    ],
    image: "https://4.imimg.com/data4/SH/YF/MY-6466527/hydraulic-die-casting-machine-500x500.jpg",
  },
  {
    slug: "120t-high-pressure",
    name: "120 Ton High Pressure Die Casting Machine",
    tonnage: "120 Ton",
    category: "Cold Chamber",
    price: "Approx. ₹14,00,000 / Piece",
    applications: ["Aluminium castings", "Zinc castings", "High-volume parts"],
    description:
      "Versatile high pressure die casting machine available in hot and cold chamber configurations. Hydraulic-powered, suited for aluminium and zinc, with 120-ton standard capacity and options up to 400 ton.",
    specs: [
      { label: "Type of Machine", value: "Hot and Cold Chamber" },
      { label: "Power", value: "Hydraulic" },
      { label: "Material", value: "Iron" },
      { label: "Material to be Cast", value: "Aluminium, Zinc" },
      { label: "Capacity", value: "120 ton (also 180 / 250 / 400 ton)" },
    ],
    image: "https://5.imimg.com/data5/SELLER/Default/2024/1/381736636/SC/WM/VH/6466527/high-pressure-die-casting-machine-1000x1000.jpeg",
  },
  {
    slug: "rm80-120t-automatic",
    name: "120 Ton Automatic Pressure Die Casting Machine (RM-80)",
    tonnage: "120 Ton",
    category: "Cold Chamber",
    model: "RM-80",
    price: "Approx. ₹14,00,000 / Unit",
    applications: ["Automated production lines", "Aluminium components", "Repeat-cycle castings"],
    description:
      "Fully automatic 80-ton locking force die casting machine with 7.5 kW motor, 45 LPM hydraulic pump, and 950 g shot capacity. Ideal for automated production with consistent cycle times.",
    specs: [
      { label: "Automation Grade", value: "Automatic" },
      { label: "Locking Force", value: "80 Ton" },
      { label: "Model", value: "RM-80" },
      { label: "Motor", value: "7.5 kW" },
      { label: "Hydraulic Pump", value: "45 lit/min (Vane)" },
      { label: "Shot Capacity", value: "950 g" },
      { label: "Die Mounting Plates", value: "520 × 520 mm" },
      { label: "Tie Bar Spacing", value: "330 × 330 mm" },
      { label: "Machine Weight", value: "3.5 Ton" },
    ],
    image: "https://5.imimg.com/data5/SELLER/Default/2024/1/381737980/BE/SH/ZU/6466527/rm80-automatic-pressure-die-casting-machine-1000x1000.jpeg",
  },
  {
    slug: "rm120-120t-pressure",
    name: "120 Ton Pressure Die Casting Machine (RM120)",
    tonnage: "120 Ton",
    category: "Cold Chamber",
    model: "RM120",
    price: "Approx. ₹14,00,000 / Unit",
    applications: ["Automobile products", "Home appliances", "General aluminium castings"],
    description:
      "Cold chamber RM120 die casting machine with 11 kW motor, 30/60 LPM dual-flow pump, and 1500 g shot capacity. Built for automobile and home-appliance casting with semi or fully automatic operation.",
    specs: [
      { label: "Model", value: "RM120" },
      { label: "Pattern Type", value: "Cold Chamber" },
      { label: "Locking Force", value: "120 Ton" },
      { label: "Motor", value: "11 kW" },
      { label: "Hydraulic Pump", value: "30/60 LPM (Vane)" },
      { label: "Shot Capacity", value: "1500 g" },
      { label: "Die Mounting Plates", value: "650 × 650 mm" },
      { label: "Tie Bar Spacing", value: "428 × 428 mm" },
      { label: "Machine Weight", value: "4.6 Ton" },
    ],
    image: "",
  },
  {
    slug: "120t-used-pressure",
    name: "120 Ton Used Pressure Die Casting Machine",
    tonnage: "120 Ton",
    category: "Used Machines",
    price: "Approx. ₹9,00,000 / Piece",
    applications: ["Aluminium die casting", "Cost-effective entry capacity"],
    description:
      "Refurbished 120-ton aluminium pressure die casting machine, three-phase, ideal for buyers looking for a cost-effective entry into die casting capacity with proven performance.",
    specs: [
      { label: "Type of Machine", value: "Used Die Casting Machine" },
      { label: "Phase", value: "Three Phase" },
      { label: "Material", value: "Aluminium" },
      { label: "Locking Force", value: "120 Ton" },
      { label: "Country of Origin", value: "Made in India" },
    ],
    image: "",
  },
  {
    slug: "180t-pressure-die-cast",
    name: "180 Ton Pressure Die Cast Machine",
    tonnage: "180 Ton",
    category: "Cold Chamber",
    price: "Approx. ₹19,50,000 / Piece",
    applications: ["Industrial aluminium casting", "New and second-hand fitment"],
    description:
      "Semi-automatic 180-ton aluminium pressure die casting machine, hydraulically powered. Available as new or refurbished, supplied along with die casting machine components and spares.",
    specs: [
      { label: "Type of Machine", value: "Hot and Cold Chamber" },
      { label: "Power", value: "Hydraulic" },
      { label: "Material", value: "Aluminium" },
      { label: "Locking Force", value: "180 Ton" },
      { label: "Automation Grade", value: "Semi Automatic" },
      { label: "Deal Type", value: "New and Second Hand" },
    ],
    image: "https://5.imimg.com/data5/SELLER/Default/2024/8/446723628/TZ/UN/IC/6466527/pressure-die-cast-machine-1000x1000.jpg",
  },
  {
    slug: "180t-hydraulic-pressure",
    name: "180 Ton Hydraulic Pressure Die Casting Machine",
    tonnage: "180 Ton",
    category: "Hydraulic",
    price: "Approx. ₹19,50,000 / Piece",
    applications: ["Aluminium components", "Industrial automated lines"],
    description:
      "Hydraulic 180-ton automatic pressure die casting machine for aluminium components, supplied with die casting machine components for ongoing production support.",
    specs: [
      { label: "Type of Machine", value: "Hot and Cold Chamber" },
      { label: "Power", value: "Hydraulic" },
      { label: "Material", value: "Aluminium" },
      { label: "Automation Grade", value: "Automatic" },
      { label: "Usage", value: "Industrial" },
    ],
    image: "https://5.imimg.com/data5/SELLER/Default/2024/8/446741519/LJ/TY/CQ/6466527/hydraulic-die-casting-machines-1000x1000.jpg",
  },
  {
    slug: "400t-chamber-pressure",
    name: "400 Ton Chamber Pressure Die Casting Machine",
    tonnage: "400 Ton",
    category: "Cold Chamber",
    price: "Approx. ₹37,00,000 / Unit",
    applications: ["Large aluminium castings", "Zinc castings", "Heavy industrial parts"],
    description:
      "400-ton chamber pressure die casting machine, hydraulically driven, automatic and semi-automatic operation. Precision-engineered for low maintenance and longer working life.",
    specs: [
      { label: "Type of Machine", value: "Hot and Cold Chamber" },
      { label: "Locking Force", value: "400 Ton" },
      { label: "Material to be Cast", value: "Aluminium, Zinc" },
      { label: "Power", value: "Hydraulic" },
      { label: "Voltage", value: "380 V" },
      { label: "Max Bending Radius", value: "100–150 mm" },
      { label: "Automation Grade", value: "Automatic, Semi-Automatic" },
    ],
    image: "https://5.imimg.com/data5/TF/QB/MY-6466527/chamber-die-casting-machine-500x500.png",
  },
];

export const productCategories = Array.from(
  new Set(products.map((p) => p.category)),
);

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}
