export type Product = {
  slug: string;
  name: string;
  tonnage: string;
  category:
    | "Cold Chamber"
    | "Hot Chamber"
    | "Brass / Gravity"
    | "Aluminum"
    | "Magnesium"
    | "Low Pressure";
  applications: string[];
  description: string;
  image: string;
};

export const products: Product[] = [
  {
    slug: "1600t-cold-chamber-aluminium",
    name: "1600T Cold Chamber Aluminium Die Casting Machine",
    tonnage: "1600 Ton",
    category: "Cold Chamber",
    applications: ["Power transformer accessories", "Heavy structural castings"],
    description:
      "Heavy-duty 1600-ton cold chamber machine engineered for large aluminium castings such as power transformer housings and structural components. Robust toggle clamping with high-precision shot control.",
    image: "",
  },
  {
    slug: "1300t-cold-chamber-aluminium",
    name: "1300T Cold Chamber Aluminium Pressure Die Casting Machine",
    tonnage: "1300 Ton",
    category: "Cold Chamber",
    applications: ["Automotive parts", "Engine blocks", "Gearbox housings"],
    description:
      "1300-ton cold chamber pressure die casting machine designed for automotive component manufacturing — engine blocks, gearbox housings, and transmission parts in aluminium alloys.",
    image: "",
  },
  {
    slug: "1000t-aluminum-cookware",
    name: "1000T Aluminium Die Casting Machine for Cookware",
    tonnage: "1000 Ton",
    category: "Cold Chamber",
    applications: ["Aluminium cookware sets", "Pressure cooker bodies"],
    description:
      "High-efficiency 1000-ton metal casting machinery suited for aluminium cookware manufacturing. Optimised cycle times for medium-batch production lines.",
    image: "",
  },
  {
    slug: "900t-led-aluminium",
    name: "900T Aluminium Die Casting Machine for LED Lights",
    tonnage: "900 Ton",
    category: "Cold Chamber",
    applications: ["LED lighting bodies", "Heat sinks"],
    description:
      "900-ton aluminium injection die casting machine engineered for LED light housings and large heat sink castings with tight dimensional tolerances.",
    image: "",
  },
  {
    slug: "800t-motor-manufacturing",
    name: "800T Aluminium Pressure Die Casting Machine for Motors",
    tonnage: "800 Ton",
    category: "Cold Chamber",
    applications: ["Motor housings", "Rotor castings", "Industrial motor parts"],
    description:
      "Automatic 800-ton aluminium pressure die casting machine optimised for motor manufacturing — stator and rotor housings, end shields, and frame castings.",
    image: "",
  },
  {
    slug: "550t-door-handle",
    name: "550T Aluminium Alloy Die Casting Machine",
    tonnage: "550 Ton",
    category: "Cold Chamber",
    applications: ["Door handles", "Hardware fittings", "Decorative aluminium parts"],
    description:
      "Semi-automatic 550-ton aluminium alloy metal die casting machine for hardware production — door handles, locks, and architectural fittings.",
    image: "",
  },
  {
    slug: "450t-led-bulb",
    name: "450T High Pressure Aluminium Casting Machine",
    tonnage: "450 Ton",
    category: "Cold Chamber",
    applications: ["LED bulb bases", "Lighting hardware"],
    description:
      "Industrial 450-ton high-pressure aluminium die casting machine purpose-built for LED bulb manufacturing and small lighting components.",
    image: "",
  },
  {
    slug: "300t-brass-gas-stove",
    name: "300T Brass Gravity Die Casting Machine",
    tonnage: "300 Ton",
    category: "Brass / Gravity",
    applications: ["Gas stove brass valves", "Plumbing fittings"],
    description:
      "Automatic 300-ton brass gravity casting machine for valves, gas stove components, and brass fittings. Stable temperature control for consistent brass output.",
    image: "",
  },
  {
    slug: "220t-aluminium-fan",
    name: "220T Aluminium Alloy Die Casting Machine",
    tonnage: "220 Ton",
    category: "Cold Chamber",
    applications: ["Fan components", "Electric motor parts", "Small appliance housings"],
    description:
      "220-ton aluminium injection moulding machine for electric fan bodies, motor end shields, and small aluminium alloy parts.",
    image: "",
  },
  {
    slug: "160t-fire-hydrant",
    name: "160T Aluminium Injection Casting Machine",
    tonnage: "160 Ton",
    category: "Cold Chamber",
    applications: ["Fire hydrant bodies", "Small industrial parts"],
    description:
      "160-ton aluminium injection machine for fire hydrant casings and small structural castings. Compact footprint with reliable shot performance.",
    image: "",
  },
  {
    slug: "130t-firefighting-accessories",
    name: "130T Aluminium Die Casting Machine",
    tonnage: "130 Ton",
    category: "Cold Chamber",
    applications: ["Firefighting accessories", "Small metal castings"],
    description:
      "Automatic 130-ton aluminium die casting machine for firefighting accessories, valve bodies, and small precision aluminium parts.",
    image: "",
  },
  {
    slug: "88t-faucet-handle",
    name: "88T Aluminium Press Casting Machine",
    tonnage: "88 Ton",
    category: "Cold Chamber",
    applications: ["Faucet handles", "Sanitaryware fittings", "Small castings"],
    description:
      "Fully automatic 88-ton aluminium casting machine ideal for faucet handles, sanitaryware components, and small-format aluminium die castings.",
    image: "",
  },
];

export const productCategories = Array.from(
  new Set(products.map((p) => p.category)),
);

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}
