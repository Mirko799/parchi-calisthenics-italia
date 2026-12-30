type Coordinates = { latitude: number; longitude: number };

export function hasCoordinates({ latitude, longitude }: Coordinates) {
  return (
    Number.isFinite(latitude) &&
    Math.abs(latitude) <= 90 &&
    Number.isFinite(longitude) &&
    Math.abs(longitude) <= 180
  );
}

const modes = [
  ["Indicazioni", ""],
  ["A piedi", "walking"],
  ["In auto", "driving"],
  ["Mezzi", "transit"],
] as const;

export function directions(point: Coordinates) {
  if (!hasCoordinates(point)) return [];
  const url = `https://www.google.com/maps/dir/?api=1&destination=${point.latitude},${point.longitude}`;
  return modes.map(([label, mode]) => ({
    label,
    href: mode ? `${url}&travelmode=${mode}` : url,
  }));
}
