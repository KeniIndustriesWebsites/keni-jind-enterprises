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
    image: "https://sc04.alicdn.com/kf/H3e07780ee0c34d7daf24110a09fc8fe60.png",
  },
  {
    slug: "1300t-cold-chamber-aluminium",
    name: "1300T Cold Chamber Aluminium Pressure Die Casting Machine",
    tonnage: "1300 Ton",
    category: "Cold Chamber",
    applications: ["Automotive parts", "Engine blocks", "Gearbox housings"],
    description:
      "1300-ton cold chamber pressure die casting machine designed for automotive component manufacturing — engine blocks, gearbox housings, and transmission parts in aluminium alloys.",
    image: "https://sc04.alicdn.com/kf/H06ffe4e4506f4e9ebc26140444af85a1f.jpg",
  },
  {
    slug: "1000t-aluminum-cookware",
    name: "1000T Aluminium Die Casting Machine for Cookware",
    tonnage: "1000 Ton",
    category: "Cold Chamber",
    applications: ["Aluminium cookware sets", "Pressure cooker bodies"],
    description:
      "High-efficiency 1000-ton metal casting machinery suited for aluminium cookware manufacturing. Optimised cycle times for medium-batch production lines.",
    image: "https://sc04.alicdn.com/kf/H97d71936eadf4e238ab6fd64e5c81549n.png",
  },
  {
    slug: "900t-led-aluminium",
    name: "900T Aluminium Die Casting Machine for LED Lights",
    tonnage: "900 Ton",
    category: "Cold Chamber",
    applications: ["LED lighting bodies", "Heat sinks"],
    description:
      "900-ton aluminium injection die casting machine engineered for LED light housings and large heat sink castings with tight dimensional tolerances.",
    image: "https://sc04.alicdn.com/kf/H6286ee19885f4b4d8435522dbf8390dbR.png",
  },
  {
    slug: "800t-motor-manufacturing",
    name: "800T Aluminium Pressure Die Casting Machine for Motors",
    tonnage: "800 Ton",
    category: "Cold Chamber",
    applications: ["Motor housings", "Rotor castings", "Industrial motor parts"],
    description:
      "Automatic 800-ton aluminium pressure die casting machine optimised for motor manufacturing — stator and rotor housings, end shields, and frame castings.",
    image: "https://sc04.alicdn.com/kf/Hfc4138486f064f89a6c8609cda18dd596.png",
  },
  {
    slug: "550t-door-handle",
    name: "550T Aluminium Alloy Die Casting Machine",
    tonnage: "550 Ton",
    category: "Cold Chamber",
    applications: ["Door handles", "Hardware fittings", "Decorative aluminium parts"],
    description:
      "Semi-automatic 550-ton aluminium alloy metal die casting machine for hardware production — door handles, locks, and architectural fittings.",
    image: "https://sc04.alicdn.com/kf/H08253768ff3848fa83ef7014d8576ff2d.png",
  },
  {
    slug: "450t-led-bulb",
    name: "450T High Pressure Aluminium Casting Machine",
    tonnage: "450 Ton",
    category: "Cold Chamber",
    applications: ["LED bulb bases", "Lighting hardware"],
    description:
      "Industrial 450-ton high-pressure aluminium die casting machine purpose-built for LED bulb manufacturing and small lighting components.",
    image: "https://sc04.alicdn.com/kf/H4b786ce735ba4d85843ce70203292484j.jpg",
  },
  {
    slug: "300t-brass-gas-stove",
    name: "300T Brass Gravity Die Casting Machine",
    tonnage: "300 Ton",
    category: "Brass / Gravity",
    applications: ["Gas stove brass valves", "Plumbing fittings"],
    description:
      "Automatic 300-ton brass gravity casting machine for valves, gas stove components, and brass fittings. Stable temperature control for consistent brass output.",
    image: "https://shopcdnpro.grainajz.com/category/25361/3355/a16f867b7b54379f108778bf68df68f3/%E7%94%BB%E6%9D%BF%201%20%E6%8B%B7%E8%B4%9D%202.png",
  },
  {
    slug: "220t-aluminium-fan",
    name: "220T Aluminium Alloy Die Casting Machine",
    tonnage: "220 Ton",
    category: "Cold Chamber",
    applications: ["Fan components", "Electric motor parts", "Small appliance housings"],
    description:
      "220-ton aluminium injection moulding machine for electric fan bodies, motor end shields, and small aluminium alloy parts.",
    image: "https://sc04.alicdn.com/kf/H8f4903a0da9f4366920dcd247e034aab4.jpg",
  },
  {
    slug: "160t-fire-hydrant",
    name: "160T Aluminium Injection Casting Machine",
    tonnage: "160 Ton",
    category: "Cold Chamber",
    applications: ["Fire hydrant bodies", "Small industrial parts"],
    description:
      "160-ton aluminium injection machine for fire hydrant casings and small structural castings. Compact footprint with reliable shot performance.",
    image: "https://sc04.alicdn.com/kf/H228b9c80074c4bad824cb4d2d13ce8634.png",
  },
  {
    slug: "130t-firefighting-accessories",
    name: "130T Aluminium Die Casting Machine",
    tonnage: "130 Ton",
    category: "Cold Chamber",
    applications: ["Firefighting accessories", "Small metal castings"],
    description:
      "Automatic 130-ton aluminium die casting machine for firefighting accessories, valve bodies, and small precision aluminium parts.",
    image: "https://sc04.alicdn.com/kf/Hdb3fe565a83a46619578d52dc58cc6f8m.png",
  },
  {
    slug: "88t-faucet-handle",
    name: "88T Aluminium Press Casting Machine",
    tonnage: "88 Ton",
    category: "Cold Chamber",
    applications: ["Faucet handles", "Sanitaryware fittings", "Small castings"],
    description:
      "Fully automatic 88-ton aluminium casting machine ideal for faucet handles, sanitaryware components, and small-format aluminium die castings.",
    image: "https://sc04.alicdn.com/kf/H68fd386f70aa439e8eb62e17d970e91cX.png",
  },
];

export const productCategories = Array.from(
  new Set(products.map((p) => p.category)),
);

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}
