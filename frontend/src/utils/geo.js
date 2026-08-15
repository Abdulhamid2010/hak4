/** Haversine walk-time estimate (Yandex Maps style, no API key required). */
export function haversineKm(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const toRad = (d) => (d * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

/** Walking ~4.5 km/h in city */
export function walkMinutes(km) {
  return Math.max(3, Math.round((km / 4.5) * 60));
}

export function yandexMapsUrl(lat, lon, name = '') {
  const text = encodeURIComponent(name || 'Klinika');
  return `https://yandex.uz/maps/?pt=${lon},${lat}&z=15&l=map&text=${text}`;
}

export function getUserGeo(fallback = { lat: 41.3111, lon: 69.2797 }) {
  return new Promise((resolve) => {
    if (!navigator.geolocation) {
      resolve(fallback);
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => resolve({ lat: pos.coords.latitude, lon: pos.coords.longitude }),
      () => resolve(fallback),
      { timeout: 4000, maximumAge: 60000 }
    );
  });
}
