import data from "./data/parks.json";
export type Park = (typeof data)[number] & {
  image?: string;
  imageIsIllustrative?: boolean;
};
export const parks: Park[] = data;
export const regions = [
  ...new Map(parks.map((p) => [p.region_slug, p.region])).entries(),
];
export const cities = [
  ...new Map(parks.map((p) => [p.city_slug, p.city])).entries(),
];
export const labels: Record<string, string> = {
  "sbarre-trazioni": "Sbarre per trazioni",
  parallele: "Parallele",
  spalliera: "Spalliera",
  "panca-addominali": "Panca addominali",
  anelli: "Anelli",
  lighting: "Illuminazione",
  water_fountain: "Fontanella",
  rubber_floor: "Pavimento antitrauma",
  parking: "Parcheggio",
  shade: "Ombra",
};
export const available = (p: Park) => [
  ...p.equipment,
  ...Object.keys(p.features).filter(
    (k) => p.features[k as keyof Park["features"]],
  ),
];
