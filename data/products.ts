export interface Product {
  id: string;
  name: string;
  subName: string;
  price: string;
  description: string;
  folderPath: string;
  themeColor: string;
  gradient: string;
  features: string[];
  stats: { label: string; val: string }[];
  section1: { title: string; subtitle: string };
  section2: { title: string; subtitle: string };
  section3: { title: string; subtitle: string };
  section4: { title: string; subtitle: string };
  detailsSection: { title: string; description: string; imageAlt: string };
  freshnessSection: { title: string; description: string };
  buyNowSection: {
    price: string;
    unit: string;
    processingParams: string[];
    deliveryPromise: string;
    returnPolicy: string;
  };
}

export const products: Product[] = [
  {
    id: "chocolate",
    name: "Cream Chocolate",
    subName: "Protein that you can spread.",
    price: "₹149",
    description: "8g Protein - Zero Guilt - 100% Indulgence",
    folderPath: "/images/chocolate",
    themeColor: "#C4521A",
    gradient: "linear-gradient(135deg, #3E1F0A 0%, #C4521A 100%)",
    features: ["8g Protein", "No Preservatives", "100% Natural"],
    stats: [{ label: "Sugar", val: "3g" }, { label: "Protein", val: "8g" }, { label: "Pulp", val: "100%" }],
    section1: { title: "Cream Chocolate.", subtitle: "Protein that you can spread." },
    section2: { title: "Indulgence, upgraded.", subtitle: "Rich cashew nut butter blended with premium cocoa and coconut sugar for a spread that works as hard as you do." },
    section3: { title: "8 grams of protein.", subtitle: "A natural energy hit that fuels your body without the chalky shakes or cardboard bars." },
    section4: { title: "Made from nuts, not compromises.", subtitle: "" },
    detailsSection: {
      title: "The Spread Revolution",
      description: "Cool Stuff uses only hand-picked cashew nuts, rolled oats, and coconut sugar — cold-blended to preserve every enzyme and nutrient. No heat treatment. No fillers. No guilt. Each jar is a liquid gold experience in spreadable form.",
      imageAlt: "Cool Stuff Chocolate Spread Jar"
    },
    freshnessSection: {
      title: "Farm to Jar",
      description: "We believe in absolute transparency. Our cashews are sourced direct from Goa, our cocoa from sustainable farms. Cold-blending ensures zero oxidation and maximum flavor. HPP treatment keeps it safe and fresh without destroying the vital nutrients your body craves."
    },
    buyNowSection: {
      price: "₹149",
      unit: "per 300g jar",
      processingParams: ["Cold Blended", "Never Heated", "HPP Treated"],
      deliveryPromise: "Next-day delivery in metro cities. Insulated packaging keeps it perfect in transit.",
      returnPolicy: "100% Satisfaction Guarantee. Not happy? We'll replace it, no questions asked."
    }
  },
  {
    id: "dark",
    name: "Dark Chocolate",
    subName: "Velvety smooth. Deeply rich.",
    price: "₹159",
    description: "72% Cocoa - Almond Base - Plant Protein",
    folderPath: "/images/dark",
    themeColor: "#5D4037",
    gradient: "linear-gradient(135deg, #1A0A05 0%, #5D4037 100%)",
    features: ["72% Cocoa", "Almond Base", "Plant Protein"],
    stats: [{ label: "Dairy", val: "0%" }, { label: "Protein", val: "10g" }, { label: "Cocoa", val: "72%" }],
    section1: { title: "Dark Chocolate.", subtitle: "Velvety smooth. Deeply rich." },
    section2: { title: "Decadence redefined.", subtitle: "72% ethically sourced cocoa blended with almond butter for a spread that feels sinful but isn't." },
    section3: { title: "Plant-powered fuel.", subtitle: "10g of plant protein packed into every spoonful. Your 2 AM craving just got an upgrade." },
    section4: { title: "Indulgence without compromise.", subtitle: "" },
    detailsSection: {
      title: "Ethically Sourced Cocoa",
      description: "Our dark cocoa comes from fair-trade farms in Ghana. Blended cold with house-made almond butter, this spread delivers a silky texture that rivals any European chocolate — but with zero cholesterol and 100% plant-based ingredients. This is what guilt-free actually tastes like.",
      imageAlt: "Cool Stuff Dark Chocolate Spread Jar"
    },
    freshnessSection: {
      title: "Cold-Crafted Perfection",
      description: "Heat destroys cocoa's precious flavonoids. That's why we blend our Dark Chocolate cold, every single batch. Our almond butter is pressed fresh daily, never stored. The result is a clean, intense chocolate hit that's heavy on flavor but light on your conscience."
    },
    buyNowSection: {
      price: "₹159",
      unit: "per 300g jar",
      processingParams: ["Plant Based", "Cold Blended", "Dairy Free"],
      deliveryPromise: "Shipped in insulated eco-friendly coolers. Stays perfect for 48 hours in transit.",
      returnPolicy: "Taste the difference or get your money back."
    }
  },
  {
    id: "hazelnut",
    name: "Hazelnut Cocoa",
    subName: "Your midnight bestie.",
    price: "₹169",
    description: "Heart Healthy - Cold Pressed - Immunity Booster",
    folderPath: "/images/hazelnut",
    themeColor: "#C8A84B",
    gradient: "linear-gradient(135deg, #3E2A00 0%, #C8A84B 100%)",
    features: ["Real Hazelnuts", "Cold Pressed", "No Palm Oil"],
    stats: [{ label: "Palm Oil", val: "0%" }, { label: "Protein", val: "9g" }, { label: "Nuts", val: "100%" }],
    section1: { title: "Hazelnut Cocoa.", subtitle: "Your midnight bestie." },
    section2: { title: "The spread you grew up wanting.", subtitle: "Real roasted hazelnuts and premium cocoa — the childhood dream, reinvented for grown-up macros." },
    section3: { title: "Zero palm oil. All heart.", subtitle: "Packed with healthy fats and antioxidants. Spread it wide, spread it guilt-free." },
    section4: { title: "Pure nuts, pure love.", subtitle: "" },
    detailsSection: {
      title: "The Gold Standard",
      description: "Each jar contains over 40% real roasted hazelnuts — nothing else comes close. We cold-press our hazelnuts to extract maximum flavor without destroying their natural oils. No palm oil, no artificial stabilizers, no compromise. Just the spread you always wished Nutella was.",
      imageAlt: "Cool Stuff Hazelnut Cocoa Spread Jar"
    },
    freshnessSection: {
      title: "Roasted Fresh, Pressed Cold",
      description: "Our hazelnuts are roasted in small batches and pressed within hours. The cold-press process preserves the delicate hazelnut oils that give this spread its signature golden richness. We bottle immediately after blending to lock in the aroma and flavor that makes this truly special."
    },
    buyNowSection: {
      price: "₹169",
      unit: "per 300g jar",
      processingParams: ["Cold Pressed", "No Palm Oil", "Small Batch"],
      deliveryPromise: "Direct from our kitchen to your door. Guaranteed fresh on arrival.",
      returnPolicy: "Damaged in transit? Instant replacement, no questions asked."
    }
  }
];
