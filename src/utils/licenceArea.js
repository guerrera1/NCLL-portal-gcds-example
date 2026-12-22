export function isValidCoordinate(point) {
  if (!point || point.lat === '' || point.lng === '') return false;

  const lat = Number(point.lat);
  const lng = Number(point.lng);

  return Number.isFinite(lat) &&
    Number.isFinite(lng) &&
    lat >= -90 &&
    lat <= 90 &&
    lng >= -180 &&
    lng <= 180;
}

export function getValidCoordinates(coordinates = []) {
  return coordinates
    .filter(isValidCoordinate)
    .map((point) => ({ lat: Number(point.lat), lng: Number(point.lng) }));
}

export function isCompleteBoundary(coordinates = []) {
  if (coordinates.length < 3 || !coordinates.every(isValidCoordinate)) return false;

  const uniqueCoordinates = new Set(
    coordinates.map((point) => `${Number(point.lat)},${Number(point.lng)}`),
  );

  return uniqueCoordinates.size >= 3;
}

export function formatCoordinate(value) {
  const coordinate = Number(value);
  return Number.isFinite(coordinate) ? coordinate.toFixed(6) : 'Not provided';
}
