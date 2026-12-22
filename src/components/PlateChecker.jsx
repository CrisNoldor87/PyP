import { useState, useEffect } from 'react';
import { Search, CheckCircle2, AlertTriangle } from 'lucide-react';
import { api } from '../services/api.js';

export function PlateChecker({ city, rules = [] }) {
  const [plate, setPlate] = useState('');
  const [vehicleType, setVehicleType] = useState(rules[0]?.vehicleType || 'particular');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    setVehicleType(rules[0]?.vehicleType || 'particular');
    setResult(null);
    setError('');
  }, [city?.slug, rules.length]);

  async function handleCheck(e) {
    e.preventDefault();
    if (!plate.trim()) {
      setError('Escribe tu placa (ej. ABC123 o XYZ45G).');
      return;
    }
    setLoading(true);
    setError('');
    try {
      const data = await api.checkPlate(city.slug, plate.trim(), vehicleType);
      setResult(data);
    } catch (err) {
      setError(err.message);
      setResult(null);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="card plate-card">
      <div>
        <span className="eyebrow">Verificador rápido</span>
        <h3 className="section-title" style={{ marginTop: 4 }}>
          ¿Mi placa circula hoy?
        </h3>
        <p className="section-sub">
          Evaluamos automáticamente la regla de {city?.name || 'la ciudad'} y festivos nacionales.
        </p>
      </div>

      <form onSubmit={handleCheck} style={{ display: 'grid', gap: 14 }}>
        <div className="plate-input-shell">
          <div className="plate-country">COLOMBIA</div>
          <input
            className="plate-input mono"
            type="text"
            maxLength={7}
            placeholder="ABC123"
            value={plate}
            onChange={(e) => setPlate(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, ''))}
          />
        </div>

        <div className="vehicle-pills">
          {rules.map((r) => (
            <button
              key={r.vehicleType}
              type="button"
              className={`pill-btn ${vehicleType === r.vehicleType ? 'active' : ''}`}
              onClick={() => setVehicleType(r.vehicleType)}
            >
              {r.vehicleLabel}
            </button>
          ))}
        </div>

        <button className="btn-primary" type="submit" disabled={loading}>
          <Search size={16} />
          {loading ? 'Consultando…' : 'Verificar placa'}
        </button>
      </form>

      {error ? (
        <div className="verdict-box verdict-bad">
          <div className="verdict-title" style={{ color: 'var(--accent)' }}>
            <AlertTriangle size={16} /> Atención
          </div>
          <div>{error}</div>
        </div>
      ) : null}

      {result ? (
        <div className={`verdict-box ${result.isRestricted ? 'verdict-bad' : 'verdict-ok'}`}>
          <div
            className="verdict-title"
            style={{ color: result.isRestricted ? 'var(--accent)' : 'var(--ok)' }}
          >
            {result.isRestricted ? <AlertTriangle size={17} /> : <CheckCircle2 size={17} />}
            {result.plate} · {result.verdict}
          </div>
          <div style={{ color: 'var(--text-secondary)', fontSize: 12.5 }}>
            Dígito evaluado ({result.digitPosition === 'first' ? 'primero' : 'último'}):{' '}
            <strong className="mono">{result.digitEvaluated}</strong> · {result.evaluation.statusLabel}
          </div>
          {result.isRestricted ? (
            <div style={{ marginTop: 6, fontSize: 12, color: 'var(--text-secondary)' }}>
              {result.penaltyEstimate.note}
            </div>
          ) : result.nextRestrictedDate ? (
            <div style={{ marginTop: 6, fontSize: 12, color: 'var(--text-secondary)' }}>
              Próxima restricción estimada:{' '}
              <strong>
                {result.nextRestrictedDate.humanDate} (en {result.nextRestrictedDate.daysAway}{' '}
                {result.nextRestrictedDate.daysAway === 1 ? 'día' : 'días'})
              </strong>
            </div>
          ) : null}
        </div>
      ) : (
        <p style={{ margin: 0, fontSize: 12, color: 'var(--text-muted)' }}>
          No almacenamos tu placa. Próximamente podrás guardar tus vehículos favoritos en la Fase 2.
        </p>
      )}
    </section>
  );
}
