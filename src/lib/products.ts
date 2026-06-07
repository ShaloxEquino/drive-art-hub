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
import m8 from "@/assets/posters/BMW_M5.asset.json";
import f812 from "@/assets/posters/Ferrari_812_Competizione_Prompt_A_202606042209_1.asset.json";
import focusRs from "@/assets/posters/Ford_Focus_RS_MK3_Prompt_202606042206.asset.json";
import sterratoSnow from "@/assets/posters/Lamborghini_Hurac__n_Sterrato.asset.json";
import sterratoDesert from "@/assets/posters/Lamborghini_Hurac__n_Sterrato_des_202606042107.asset.json";
import defender from "@/assets/posters/Land_Rover_Defender_110.asset.json";
import mclaren from "@/assets/posters/McLaren_765LT.asset.json";
import evo9 from "@/assets/posters/Mitsubishi_Lancer_Evolution_IX.asset.json";
import supra from "@/assets/posters/mk4.asset.json";
import gtrNismo from "@/assets/posters/Nissan_GT-R_R35_Nismo.asset.json";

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
  {
    id: "p-m8", slug: "m8-glacier",
    title: "M8 / Glacier", model: "M8 Competition", brand: "BMW",
    era: "Modern", style: "Cinematic", palette: "Ice Blue",
    price: 55, image: m8.url, featured: true,
    blurb: "Matte Performance-Blue against a thousand-year glacier. Twin-turbo silence.",
    specs: [
      { label: "Engine", value: "4.4L Twin-Turbo V8" },
      { label: "Power", value: "625 HP / 460 kW" },
      { label: "0–100 KM/H", value: "3.2 seconds" },
      { label: "Drive", value: "M xDrive" },
    ],
  },
  {
    id: "p-f812", slug: "812-competizione-canyon",
    title: "V12 / Canyon", model: "812 Competizione", brand: "Ferrari",
    era: "Modern", style: "Editorial", palette: "Rosso",
    price: 65, image: f812.url, featured: true, limited: true,
    blurb: "Naturally aspirated V12 against ancient sandstone. 9,500 RPM redline.",
    specs: [
      { label: "Engine", value: "6.5L NA V12" },
      { label: "Power", value: "830 CV @ 9,250 RPM" },
      { label: "0–100 KM/H", value: "2.85 seconds" },
      { label: "Production", value: "812 Units" },
    ],
  },
  {
    id: "p-focus-rs", slug: "focus-rs-ice",
    title: "RS / Ice Circuit", model: "Focus RS MK3", brand: "Ford",
    era: "Modern", style: "Brutalist", palette: "Nitrous Blue",
    price: 45, image: focusRs.url,
    blurb: "Nitrous Blue cracking the ice. Ford Performance AWD, drift mode armed.",
    specs: [
      { label: "Engine", value: "2.3L EcoBoost I4" },
      { label: "Power", value: "350 HP / 350 lb-ft" },
      { label: "0–100 KM/H", value: "4.7 seconds" },
      { label: "Drive", value: "Ford Performance AWD" },
    ],
  },
  {
    id: "p-sterrato-snow", slug: "sterrato-snow",
    title: "V10 / Snow Drift", model: "Huracán Sterrato", brand: "Lamborghini",
    era: "Modern", style: "Off-Road", palette: "Verde Pino",
    price: 55, image: sterratoSnow.url, limited: true,
    blurb: "Verde matte through alpine pine. All-terrain tires in fresh powder.",
    specs: [
      { label: "Engine", value: "5.2L V10 Aspirato" },
      { label: "Power", value: "610 CV (449 kW)" },
      { label: "Torque", value: "560 Nm" },
      { label: "Drive", value: "AWD" },
    ],
  },
  {
    id: "p-sterrato-desert", slug: "sterrato-desert",
    title: "V10 / Desert", model: "Huracán Sterrato", brand: "Lamborghini",
    era: "Modern", style: "Off-Road", palette: "Dune",
    price: 55, image: sterratoDesert.url,
    blurb: "Golden hour over the dunes. Five point two liters of dust and disbelief.",
    specs: [
      { label: "Engine", value: "5.2L V10" },
      { label: "Power", value: "610 CV @ 8,000 RPM" },
      { label: "0–100 KM/H", value: "3.4 seconds" },
      { label: "Top Speed", value: "260 km/h" },
    ],
  },
  {
    id: "p-defender", slug: "defender-110-rainforest",
    title: "D110 / Rainforest", model: "Defender 110", brand: "Land Rover",
    era: "Modern", style: "Editorial", palette: "Tasman Blue",
    price: 49, image: defender.url, featured: true,
    blurb: "Tasman Blue, ferns, rain. 900mm wading and nowhere to be.",
    specs: [
      { label: "Engine", value: "P300 / D250 / P400 / P525" },
      { label: "Gearbox", value: "8-Speed Automatic" },
      { label: "Wading Depth", value: "900 mm" },
      { label: "Drive", value: "All-Wheel Drive" },
    ],
  },
  {
    id: "p-765lt", slug: "765lt-dusk",
    title: "765LT / Dusk", model: "765LT", brand: "McLaren",
    era: "Modern", style: "Cinematic", palette: "Lantana Purple",
    price: 59, image: mclaren.url, featured: true, limited: true,
    blurb: "Lantana Purple against a Mojave sunset. Carbon Monocage II-S, 1,229 kg.",
    specs: [
      { label: "Engine", value: "4.0L Twin-Turbo V8" },
      { label: "Power", value: "755 BHP (765 PS)" },
      { label: "0–100 KM/H", value: "2.7 seconds" },
      { label: "Dry Weight", value: "1,229 kg" },
    ],
  },
  {
    id: "p-evo9", slug: "evo-ix-autumn",
    title: "EVO 9 / Autumn Run", model: "Lancer Evolution IX", brand: "Mitsubishi",
    era: "Classic", style: "JDM", palette: "Rally Red",
    price: 45, image: evo9.url,
    blurb: "4G63T at full song through aspen leaves. Rally spec, road legal.",
    specs: [
      { label: "Engine", value: "2.0L 4G63T MIVEC I4" },
      { label: "Power", value: "286 HP @ 6,500 RPM" },
      { label: "Transmission", value: "6-Speed Manual" },
      { label: "Drive", value: "S-AWC" },
    ],
  },
  {
    id: "p-supra-mk4", slug: "supra-mk4-wisteria",
    title: "SUPRA / Wisteria", model: "Supra MK4 (A80)", brand: "Toyota",
    era: "Classic", style: "JDM", palette: "Wisteria",
    price: 49, image: supra.url, featured: true,
    blurb: "JZA80 silver on a stone bridge, wisteria overhead. The 2JZ-GTE lives.",
    specs: [
      { label: "Engine", value: "2JZ-GTE 3.0L Twin-Turbo I6" },
      { label: "Power", value: "320 HP @ 5,600 RPM" },
      { label: "Transmission", value: "Getrag 6-Speed (V160)" },
      { label: "Chassis", value: "A80" },
    ],
  },
  {
    id: "p-gtr-nismo", slug: "gtr-r35-nismo-alps",
    title: "GT-R / Alps", model: "GT-R R35 Nismo", brand: "Nissan",
    era: "Modern", style: "Brutalist", palette: "Pearl White",
    price: 55, image: gtrNismo.url,
    blurb: "Pearl white perched above the Alps. NISMO-tuned VR38DETT, carbon aero.",
    specs: [
      { label: "Engine", value: "3.8L Twin-Turbo V6" },
      { label: "Power", value: "600 HP @ 6,800 RPM" },
      { label: "0–60 MPH", value: "2.7 seconds" },
      { label: "Drive", value: "6-Speed DCT AWD" },
    ],
  },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const featured = () => products.filter((p) => p.featured);
