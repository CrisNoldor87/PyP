import { useState } from 'react';
import { formatShortDate, formatWeekdayShort } from '../utils/format.js';

export function WeeklySchedule({ upcoming = [], rules = [] }) {
  const [selectedType, setSelectedType] = useState(rules[0]?.vehicleType || 'particular');
  const activeType = rules.some((r) => r.vehicleType === selectedType)
    ? selectedType
    : rules[0]?.vehicleType;

  return (
    <section className="card">
      <div className="card-header" style={{ flexWrap: 'wrap' }}>
        <div>
          <h3 className="section-title">Próximos 7 días</h3>
          <p className="section-sub">
            Rotación proyectada con detección automática de festivos nacionales.
          </p>
        </div>

        <div className="vehicle-pills">
          {rules.map((r) => (
            <button
              key={r.vehicleType}
              type="button"
              className={`pill-btn ${activeType === r.vehicleType ? 'active' : ''}`}
              onClick={() => setSelectedType(r.vehicleType)}
            >
              {r.vehicleLabel}
            </button>
          ))}
        </div>
      </div>

      <div className="schedule-grid">
        {upcoming.map((day, idx) => {
          const entry = day.items.find((i) => i.vehicleType === activeType) || day.items[0];
          const isToday = idx === 0;

          return (
            <div key={day.date} className={`day-card ${isToday ? 'today' : ''}`}>
              <span className="day-name" style={{ textTransform: 'capitalize' }}>
                {isToday ? 'Hoy' : formatWeekdayShort(day.date)}
              </span>
              <span className="day-date mono">{formatShortDate(day.date)}</span>
              {entry?.applies && entry.restrictedDigits?.length ? (
                <span className="day-digits mono">{entry.restrictedDigits.join(' · ')}</span>
              ) : (
                <span style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--ok)' }}>
                  {entry?.holiday ? 'Festivo' : 'Libre'}
                </span>
              )}
              {entry?.holiday ? (
                <span style={{ fontSize: 10.5, color: 'var(--ok)' }}>{entry.holiday}</span>
              ) : null}
            </div>
          );
        })}
      </div>
    </section>
  );
}
