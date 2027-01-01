export type MaterialCategory = "Non-Ferrous Metals" | "Ferrous Metals" | "Industrial Scrap";

export type Material = {
  name: string;
  category: MaterialCategory;
  description: string;
  image: string;
  fallbackImage: string;
};

const image = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=960&q=82`;

const industrial = image("photo-1516937941344-00b4e0337589");
const recycling = image("photo-1516937941344-00b4e0337589");
const metal = image("photo-1567789884554-0b844b597180");
const copper = image("photo-1504917595217-d4dc5ebe6122");
const machinery = image("photo-1581091226825-a6a2a5aee158");
const cable = image("photo-1558618666-fcd25c85cd64");

export const materials: Material[] = [
  { name: "Copper Scrap", category: "Non-Ferrous Metals", description: "Copper offcuts, wire and recyclable copper material.", image: copper, fallbackImage: metal },
  { name: "Aluminium Scrap", category: "Non-Ferrous Metals", description: "Clean aluminium scrap from production and fabrication.", image: image("photo-1530124566582-a618bc2615dc"), fallbackImage: recycling },
  { name: "Brass Scrap", category: "Non-Ferrous Metals", description: "Brass components, turnings and mixed brass scrap.", image: metal, fallbackImage: copper },
  { name: "Bronze Scrap", category: "Non-Ferrous Metals", description: "Bronze parts and recoverable non-ferrous material.", image: copper, fallbackImage: metal },
  { name: "Zinc Scrap", category: "Non-Ferrous Metals", description: "Zinc offcuts and suitable industrial zinc scrap.", image: image("photo-1530124566582-a618bc2615dc"), fallbackImage: recycling },
  { name: "Lead Scrap", category: "Non-Ferrous Metals", description: "Lead-bearing scrap handled for responsible recovery.", image: metal, fallbackImage: recycling },
  { name: "Stainless Steel Scrap", category: "Non-Ferrous Metals", description: "Stainless steel offcuts, sections and components.", image: industrial, fallbackImage: metal },
  { name: "Iron Scrap", category: "Ferrous Metals", description: "Iron scrap from industrial use, fabrication and dismantling.", image: recycling, fallbackImage: industrial },
  { name: "Mild Steel Scrap", category: "Ferrous Metals", description: "Mild steel sheets, sections, trimmings and offcuts.", image: industrial, fallbackImage: metal },
  { name: "Heavy Melting Scrap (HMS)", category: "Ferrous Metals", description: "Prepared heavy ferrous scrap for bulk movement and recovery.", image: metal, fallbackImage: industrial },
  { name: "Cast Iron Scrap", category: "Ferrous Metals", description: "Cast iron parts and foundry-grade recyclable material.", image: recycling, fallbackImage: metal },
  { name: "Steel Scrap", category: "Ferrous Metals", description: "Industrial steel scrap, plate, sections and cuttings.", image: industrial, fallbackImage: recycling },
  { name: "Electrical Cable Scrap", category: "Industrial Scrap", description: "Electrical cables and insulated wire from industrial sites.", image: cable, fallbackImage: machinery },
  { name: "Electric Motor Scrap", category: "Industrial Scrap", description: "End-of-life electric motors and related assemblies.", image: machinery, fallbackImage: industrial },
  { name: "Machinery Scrap", category: "Industrial Scrap", description: "Retired industrial machinery and metal assemblies.", image: machinery, fallbackImage: industrial },
  { name: "Metal Components", category: "Industrial Scrap", description: "Surplus and end-of-life metal parts and components.", image: metal, fallbackImage: recycling },
  { name: "Industrial Metal Waste", category: "Industrial Scrap", description: "Metal waste streams collected for responsible recovery.", image: recycling, fallbackImage: industrial },
];
