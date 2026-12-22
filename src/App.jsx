import { useEffect, useState } from 'react';
import { AlertCircle } from 'lucide-react';
import { api } from './services/api.js';
import { TickerRibbon } from './components/TickerRibbon.jsx';
import { HeaderBar } from './components/HeaderBar.jsx';
import { CityHeroCard } from './components/CityHeroCard.jsx';
import { PlateChecker } from './components/PlateChecker.jsx';
import { WeeklySchedule } from './components/WeeklySchedule.jsx';
import { WeatherCard } from './components/WeatherCard.jsx';
import { EconomyPanel } from './components/EconomyPanel.jsx';
import { CityDirectory } from './components/CityDirectory.jsx';
import { PastoPhaseTwoTeaser } from './components/PastoPhaseTwoTeaser.jsx';

export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('pyp-theme') || 'light');
  const [cities, setCities] = useState([]);
  const [selectedSlug, setSelectedSlug] = useState('pasto');
  const [detail, setDetail] = useState(null);
  const [economy, setEconomy] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('pyp-theme', theme);
  }, [theme]);

  useEffect(() => {
    let active = true;
    async function loadInitial() {
      try {
        const [citiesRes, econRes] = await Promise.all([api.getCities(), api.getEconomy()]);
        if (!active) return;
        setCities(citiesRes.cities || []);
        setEconomy(econRes);
        setError('');
      } catch (err) {
        if (!active) return;
        setError(
          `No se pudo conectar con la API en PyPBknd (${err.message}). Ejecuta "npm run dev" dentro de la carpeta PyPBknd.`
        );
      }
    }
    loadInitial();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    let active = true;
    async function loadDetail() {
      try {
        const res = await api.getCityDetail(selectedSlug);
        if (!active) return;
        setDetail(res);
      } catch (err) {
        if (!active) return;
        setError(`No se pudo cargar ${selectedSlug}: ${err.message}`);
      }
    }
    loadDetail();
    return () => {
      active = false;
    };
  }, [selectedSlug]);

  function handleSelectCity(slug) {
    setSelectedSlug(slug);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <div className="app-shell">
      <TickerRibbon
        economy={economy}
        weather={detail?.weather}
        cityName={detail?.city?.name || 'Pasto'}
      />

      <HeaderBar
        cities={cities}
        selectedSlug={selectedSlug}
        onSelectCity={handleSelectCity}
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))}
      />

      <main className="main container">
        {error ? (
          <div className="status-banner">
            <AlertCircle size={16} />
            <span>{error}</span>
          </div>
        ) : null}

        <div className="bento-top">
          <CityHeroCard city={detail?.city} today={detail?.today} now={detail?.now} />
          <PlateChecker city={detail?.city} rules={detail?.today} />
        </div>

        <div className="bento-mid">
          <WeeklySchedule upcoming={detail?.upcoming} rules={detail?.today} />
          <WeatherCard city={detail?.city} weather={detail?.weather} />
        </div>

        <EconomyPanel economy={economy} />

        <CityDirectory
          cities={cities}
          selectedSlug={selectedSlug}
          onSelectCity={handleSelectCity}
        />

        <PastoPhaseTwoTeaser />
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <span>
            <strong>PyP Lounge</strong> · Información orientativa. Verifica siempre los decretos
            vigentes en la Secretaría de Movilidad o Tránsito de tu ciudad.
          </span>
          <span>Clima: Open-Meteo · TRM: Superintendencia Financiera (datos.gov.co)</span>
        </div>
      </footer>
    </div>
  );
}
