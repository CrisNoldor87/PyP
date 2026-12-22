import { useState } from 'react';
import { Sparkles } from 'lucide-react';

export function CityDirectory({ cities = [], selectedSlug, onSelectCity }) {
  const [query, setQuery] = useState('');

  const filtered = cities.filter((c) => {
    const q = query.toLowerCase().trim();
    if (!q) return true;
    return (
      c.name.toLowerCase().includes(q) ||
      c.department.toLowerCase().includes(q) ||
      c.region.toLowerCase().includes(q)
    );
  });

  return (
    <section className="cities-section">
      <div className="cities-toolbar">
        <div>
          <h3 className="section-title">Ciudades de Colombia</h3>
          <p className="section-sub">
            Consulta rápida nacional con San Juan de Pasto como edición principal.
          </p>
        </div>

        <input
          type="search"
          className="search-input"
          placeholder="Buscar ciudad o departamento…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      <div className="city-grid">
        {filtered.map((city) => {
          const primary = city.todaySummary?.[0];
          const isActive = city.slug === selectedSlug;
          return (
            <button
              key={city.slug}
              type="button"
              className={`city-tile ${isActive ? 'active' : ''}`}
              onClick={() => onSelectCity(city.slug)}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
                <strong style={{ fontSize: 15 }}>{city.name}</strong>
                {city.isFeatured ? <Sparkles size={15} color="var(--neon-cyan)" /> : null}
              </div>
              <span style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
                {city.department}
              </span>
              <div style={{ marginTop: 4 }}>
                {primary?.applies && primary.restrictedDigits?.length ? (
                  <span className="badge badge-accent mono">
                    Hoy: {primary.restrictedDigits.join(' · ')}
                  </span>
                ) : (
                  <span className="badge badge-ok">{primary?.holiday ? 'Festivo' : 'Libre hoy'}</span>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
