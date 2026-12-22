import { Calendar, Clock, ExternalLink, ShieldAlert, Sparkles } from 'lucide-react';
import { statusBadgeClass } from '../utils/format.js';

export function CityHeroCard({ city, today = [], now }) {
  if (!city) return null;

  const primaryRule = today[0];
  const holiday = primaryRule?.holiday;

  return (
    <section className="card card-hero">
      <div className="card-header">
        <div>
          <span className="eyebrow">
            {city.isFeatured ? <Sparkles size={13} /> : <Calendar size={13} />}
            {city.isFeatured ? 'Ciudad protagonista · ' : ''}
            {city.department} · {city.region}
          </span>
          <h2 className="hero-title">{city.name}</h2>
          <p className="hero-sub">
            {primaryRule?.humanDate || 'Hoy'}
            {now?.timeStr ? ` · ${now.timeStr} (hora Colombia)` : ''}
            {city.altitudeMeters ? ` · ${city.altitudeMeters} m s. n. m.` : ''}
          </p>
        </div>

        {holiday ? (
          <span className="badge badge-ok">Festivo: {holiday}</span>
        ) : primaryRule ? (
          <span className={statusBadgeClass(primaryRule.statusCode)}>{primaryRule.statusLabel}</span>
        ) : null}
      </div>

      <div className="rule-list">
        {today.map((rule) => (
          <div key={rule.vehicleType} className="rule-row">
            <div className="rule-meta">
              <h3>{rule.vehicleLabel}</h3>
              <p style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                <Clock size={12} />
                {rule.timeWindows?.length
                  ? rule.timeWindows.map((w) => `${w.start}–${w.end}`).join(' y ')
                  : 'Horario según decreto'}
                <span>·</span>
                <span>
                  {rule.digitPosition === 'first' ? 'Primer dígito' : 'Último dígito'}
                </span>
                {rule.saturdayMirrorsMonday ? <span>· Sábado repite lunes</span> : null}
              </p>
            </div>

            <div className="digit-group">
              {rule.applies && rule.restrictedDigits?.length ? (
                rule.restrictedDigits.map((digit) => (
                  <span key={digit} className="digit-tile mono">
                    {digit}
                  </span>
                ))
              ) : (
                <span className="digit-none">{rule.statusLabel}</span>
              )}
            </div>
          </div>
        ))}
      </div>

      {primaryRule?.notes ? (
        <div
          style={{
            display: 'flex',
            gap: 10,
            padding: '12px 14px',
            borderRadius: 12,
            background: 'var(--surface-muted)',
            fontSize: 12.5,
            color: 'var(--text-secondary)',
          }}
        >
          <ShieldAlert size={16} style={{ flexShrink: 0, marginTop: 1, color: 'var(--warn)' }} />
          <span>{primaryRule.notes}</span>
        </div>
      ) : null}

      <div className="hero-footer">
        <span>
          Fuente oficial: <strong>{city.authorityName || 'Secretaría de Movilidad'}</strong>
          {primaryRule?.decreeCode ? ` · ${primaryRule.decreeCode}` : ''}
        </span>
        {city.officialUrl ? (
          <a
            className="link-inline"
            href={city.officialUrl}
            target="_blank"
            rel="noreferrer"
          >
            Consultar portal oficial <ExternalLink size={13} />
          </a>
        ) : null}
      </div>
    </section>
  );
}
