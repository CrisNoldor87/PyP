import { Cloud, Droplets, Wind, CloudRain, Sun } from 'lucide-react';
import { formatWeekdayShort } from '../utils/format.js';

function WeatherIcon({ code, size = 26 }) {
  if (code === 0 || code === 1) return <Sun size={size} color="var(--warn)" />;
  if (code >= 51 && code <= 99) return <CloudRain size={size} color="var(--info)" />;
  return <Cloud size={size} color="var(--info)" />;
}

export function WeatherCard({ city, weather }) {
  const current = weather?.current;

  return (
    <section className="card">
      <div className="card-header">
        <div>
          <h3 className="section-title">Clima en {city?.name || 'la ciudad'}</h3>
          <p className="section-sub">Fuente: {weather?.source || 'Open-Meteo'}</p>
        </div>
        {current ? <WeatherIcon code={current.weatherCode} size={30} /> : null}
      </div>

      {!current ? (
        <p style={{ color: 'var(--text-secondary)', fontSize: 13.5, marginTop: 18 }}>
          Clima temporalmente no disponible. Verifica tu conexión o el servicio Open-Meteo.
        </p>
      ) : (
        <>
          <div className="weather-main">
            <div>
              <div className="weather-temp mono">{current.temperature}°C</div>
              <div style={{ fontSize: 13.5, color: 'var(--text-secondary)', marginTop: 4 }}>
                {current.condition} · Sensación {current.apparentTemperature}°C
              </div>
            </div>
          </div>

          <div className="weather-metrics">
            <div className="metric-chip">
              <span>
                <Droplets size={11} /> Humedad
              </span>
              <strong className="mono">{current.humidity}%</strong>
            </div>
            <div className="metric-chip">
              <span>
                <Wind size={11} /> Viento
              </span>
              <strong className="mono">{current.windSpeed} km/h</strong>
            </div>
            <div className="metric-chip">
              <span>Lluvia</span>
              <strong className="mono">{current.precipitation} mm</strong>
            </div>
          </div>

          <div className="forecast-row">
            {(weather.daily || []).slice(0, 5).map((d, idx) => (
              <div key={d.date} className="forecast-item">
                <div style={{ fontWeight: 700, textTransform: 'capitalize', marginBottom: 4 }}>
                  {idx === 0 ? 'Hoy' : formatWeekdayShort(d.date)}
                </div>
                <WeatherIcon code={d.weatherCode} size={18} />
                <div className="mono" style={{ marginTop: 4, fontWeight: 700 }}>
                  {d.tempMax}°
                </div>
                <div className="mono" style={{ color: 'var(--text-muted)', fontSize: 10.5 }}>
                  {d.tempMin}°
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </section>
  );
}
