import { Moon, Sun, MapPin } from 'lucide-react';

export function HeaderBar({ cities, selectedSlug, onSelectCity, theme, onToggleTheme }) {
  return (
    <header className="header">
      <div className="container header-inner">
        <div className="brand">
          <div className="brand-mark mono">PyP</div>
          <div className="brand-text">
            <h1>PyP Lounge</h1>
            <span>Pico y Placa Colombia · Énfasis Pasto</span>
          </div>
        </div>

        <div className="header-actions">
          <label style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <MapPin size={15} color="var(--neon-cyan)" />
            <select
              className="city-select"
              value={selectedSlug}
              onChange={(e) => onSelectCity(e.target.value)}
              aria-label="Seleccionar ciudad"
            >
              {cities.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.isFeatured ? `★ ${c.name}` : c.name}
                </option>
              ))}
            </select>
          </label>

          <button
            type="button"
            className="icon-btn"
            onClick={onToggleTheme}
            aria-label="Cambiar tema vidrio oscuro/plata"
            title={theme === 'dark' ? 'Cambiar a Plata Esmerilado' : 'Cambiar a Negro Glass Neón'}
          >
            {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
          </button>
        </div>
      </div>
    </header>
  );
}
