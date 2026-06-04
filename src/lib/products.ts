import r8 from "@/assets/posters/A_professional_16_9_minimalist_automotive_202606042108.asset.json";
import avant from "@/assets/posters/A_professional_16_9_minimalist_automotive_202606042111.asset.json";
import gt3 from "@/assets/posters/A_professional_16_9minimalist_automotive_graphic_202606042108.asset.json";
import sti from "@/assets/posters/A_professional_16_9minimalist_automotive_graphic_202606042144.asset.json";
import targa from "@/assets/posters/A_professional_24x36_minimalist_automotive_202606042108.asset.json";
import m4 from "@/assets/posters/M4_f.asset.json";
import v10 from "@/assets/posters/Prompt_A_professional_16_9_minimalist_202606042107.asset.json";
import r34 from "@/assets/posters/Prompt_A_professional_16_9minimalist_automotive_202606042107.asset.json";
import m5 from "@/assets/posters/Prompt_A_professional_24x36_minimalist_202606042108.asset.json";
import v60 from "@/assets/posters/Volvo_V60_Polestar.asset.json";

export type Product = {
  id: string;
  slug: string;
  title: string;
  model: string;
  brand: string;
  era: string;
  style: "Cinematic" | "Editorial" | "Brutalist" | "JDM" | "Off-Road";
  palette: string;
  price: number;
  image: string;
  blurb: string;
  specs: { label: string; value: string }[];
  featured?: boolean;
  limited?: boolean;
};

export const products: Product[] = [
  {
    id: "p-r8", slug: "r8-frozen-quattro",
    title: "R8 / Frozen Quattro", model: "R8 V10 Performance", brand: "Audi",
    era: "Modern", style: "Cinematic", palette: "Ice Blue",
    price: 49, image: r8.url, featured: true,
    blurb: "Ten cylinders meet a thousand year ice sheet. Captured at Lake Torneträsk.",
    specs: [
      { label: "Engine", value: "5.2L V10 FSI" },
      { label: "Power", value: "612 HP @ 8,100 RPM" },
      { label: "0–60 MPH", value: "3.1 seconds" },
      { label: "Drive", value: "Quattro AWD" },
    ],
  },
  {
    id: "p-avant", slug: "rs6-forest-run",
    title: "AVANT / Forest Run", model: "RS6 Avant", brand: "Audi",
    era: "Modern", style: "Editorial", palette: "Olive",
    price: 49, image: avant.url, featured: true,
    blurb: "Twin-turbo V8 swallowed by Pacific pine. The fastest grocery getter ever made.",
    specs: [
      { label: "Engine", value: "4.0L V8 Twin-Turbo" },
      { label: "Power", value: "591 HP" },
      { label: "0–60 MPH", value: "3.6 seconds" },
      { label: "Drive", value: "Quattro AWD" },
    ],
  },
  {
    id: "p-gt3", slug: "gt3-lava",
    title: "GT3 / Lava Field", model: "911 GT3 RS", brand: "Porsche",
    era: "Modern", style: "Cinematic", palette: "Ember",
    price: 59, image: gt3.url, featured: true, limited: true,
    blurb: "Flat-six at nine thousand RPM. Black on basalt. Embers airborne.",
    specs: [
      { label: "Engine", value: "4.0L Flat-Six" },
      { label: "Power", value: "515 HP @ 8,500 RPM" },
      { label: "0–60 MPH", value: "3.0 seconds" },
      { label: "Drive", value: "RWD" },
    ],
  },
  {
    id: "p-22b", slug: "22b-meadow",
    title: "22B / Meadow Dusk", model: "Impreza 22B STi", brand: "Subaru",
    era: "Classic", style: "Editorial", palette: "Gold",
    price: 45, image: sti.url, featured: true,
    blurb: "Four hundred and twenty four units. World Rally royalty in bloom.",
    specs: [
      { label: "Engine", value: "2.2L EJ22 Turbo" },
      { label: "Power", value: "280 HP" },
      { label: "0–100 KM/H", value: "5.3 seconds" },
      { label: "Drive", value: "AWD" },
    ],
  },
  {
    id: "p-911", slug: "911-redwood",
    title: "911 / Redwood", model: "911 Targa", brand: "Porsche",
    era: "Modern", style: "Editorial", palette: "Gold",
    price: 49, image: targa.url, featured: true,
    blurb: "Sunlight cuts the redwoods. The 911 is sixty-one years old and not slowing down.",
    specs: [
      { label: "Engine", value: "3.0L Twin-Turbo Boxer" },
      { label: "Power", value: "472 HP" },
      { label: "0–60 MPH", value: "3.6 seconds" },
      { label: "Transmission", value: "8-Speed PDK" },
    ],
  },
  {
    id: "p-m4", slug: "m4-autumn",
    title: "M4 / Autumn Bend", model: "M4 Competition", brand: "BMW",
    era: "Modern", style: "Brutalist", palette: "Orange",
    price: 45, image: m4.url, featured: true,
    blurb: "Wet leaves, white paint, M power. The cleanest brutalist comp on record.",
    specs: [
      { label: "Engine", value: "3.0L I6 TwinPower Turbo" },
      { label: "Power", value: "510 HP" },
      { label: "0–100 KM/H", value: "3.0 seconds" },
      { label: "Drive", value: "RWD" },
    ],
  },
  {
    id: "p-v10", slug: "v10-sterrato",
    title: "V10 / Sterrato", model: "Huracán Sterrato", brand: "Lamborghini",
    era: "Modern", style: "Off-Road", palette: "Sand",
    price: 55, image: v10.url, limited: true,
    blurb: "A supercar with snorkels. Five point two liters of dust and disbelief.",
    specs: [
      { label: "Engine", value: "5.2L V10" },
      { label: "Power", value: "610 CV (449 kW)" },
      { label: "0–100 KM/H", value: "3.4 seconds" },
      { label: "Drive", value: "AWD + RWS" },
    ],
  },
  {
    id: "p-r34", slug: "r34-shibuya",
    title: "R34 / Shibuya Bloom", model: "Skyline GT-R", brand: "Nissan",
    era: "Classic", style: "JDM", palette: "Neon Pink",
    price: 49, image: r34.url, featured: true,
    blurb: "Midnight Purple under sakura. RB26 idling against neon and lantern light.",
    specs: [
      { label: "Engine", value: "RB26DETT Twin-Turbo L6" },
      { label: "Power", value: "280 HP @ 6,800 RPM" },
      { label: "Transmission", value: "6-Speed Getrag" },
      { label: "Chassis", value: "BNR34" },
    ],
  },
  {
    id: "p-m5", slug: "m5-highlands",
    title: "M5 / Highlands", model: "M5 Competition F90", brand: "BMW",
    era: "Modern", style: "Editorial", palette: "Heather",
    price: 49, image: m5.url,
    blurb: "Six twenty-five horsepower through a Scottish heather field. Calm, terrifying.",
    specs: [
      { label: "Engine", value: "4.4L Twin-Turbo V8" },
      { label: "Power", value: "625 HP" },
      { label: "0–100 KM/H", value: "2.7 seconds" },
      { label: "Drive", value: "M xDrive" },
    ],
  },
  {
    id: "p-v60", slug: "v60-polestar",
    title: "V60 / Polestar", model: "V60 Polestar", brand: "Volvo",
    era: "Modern", style: "Editorial", palette: "Ice Blue",
    price: 45, image: v60.url,
    blurb: "Lofoten ice highway. Öhlins, Brembo, Polestar blue against the Atlantic.",
    specs: [
      { label: "Engine", value: "2.0L Twin-Charged I4" },
      { label: "Power", value: "267 HP" },
      { label: "0–100 KM/H", value: "4.8 seconds" },
      { label: "Drive", value: "AWD" },
    ],
  },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const featured = () => products.filter((p) => p.featured);
