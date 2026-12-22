const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:4000/api';

async function request(path) {
  const response = await fetch(`${API_BASE}${path}`);
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.error || `Error HTTP ${response.status}`);
  }
  return data;
}

export const api = {
  getCities: () => request('/cities'),
  getCityDetail: (slug) => request(`/cities/${encodeURIComponent(slug)}`),
  checkPlate: (slug, plate, vehicleType) =>
    request(
      `/cities/${encodeURIComponent(slug)}/check?plate=${encodeURIComponent(plate)}&vehicleType=${encodeURIComponent(vehicleType)}`
    ),
  getEconomy: () => request('/economy'),
  getWeather: (slug) => request(`/weather/${encodeURIComponent(slug)}`),
};
