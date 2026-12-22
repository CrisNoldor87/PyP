import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
} from 'recharts';
import { TrendingUp, TrendingDown, Globe2, Landmark } from 'lucide-react';
import { formatCop, formatUsd, formatShortDate } from '../utils/format.js';

export function EconomyPanel({ economy }) {
  const trm = economy?.trm;
  const isUp = (trm?.change ?? 0) >= 0;

  return (
    <section className="card economy-section">
      <div className="card-header" style={{ flexWrap: 'wrap' }}>
        <div>
          <span className="eyebrow">
            <Globe2 size={13} /> Pulso económico
          </span>
          <h3 className="section-title" style={{ marginTop: 4 }}>
            TRM oficial, divisas e indicadores clave
          </h3>
          <p className="section-sub">
            {trm?.source || 'Superintendencia Financiera (datos.gov.co)'}
          </p>
        </div>
        {trm?.validFrom ? (
          <span className="badge badge-info mono">Vigencia {trm.validFrom}</span>
        ) : null}
      </div>

      <div className="economy-grid">
        <div>
          <div className="trm-headline">
            <span className="trm-value mono">
              {trm?.value ? formatCop(trm.value, 2) : 'Sin dato'}
            </span>
            {trm?.value ? (
              <span className={`badge ${isUp ? 'badge-accent' : 'badge-ok'} mono`}>
                {isUp ? <TrendingUp size={13} /> : <TrendingDown size={13} />}
                {isUp ? '+' : ''}
                {trm.change} ({isUp ? '+' : ''}
                {trm.changePct}%)
              </span>
            ) : null}
          </div>

          <div className="chart-wrap">
            {trm?.history?.length ? (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={trm.history} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="trmFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#35e8ff" stopOpacity={0.34} />
                      <stop offset="55%" stopColor="#9b6bff" stopOpacity={0.14} />
                      <stop offset="95%" stopColor="#9b6bff" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis
                    dataKey="date"
                    tickFormatter={formatShortDate}
                    tick={{ fontSize: 11, fill: 'var(--text-muted)' }}
                    axisLine={false}
                    tickLine={false}
                    minTickGap={28}
                  />
                  <YAxis
                    domain={['auto', 'auto']}
                    hide
                  />
                  <Tooltip
                    contentStyle={{
                      background: 'rgba(12, 16, 24, 0.86)',
                      backdropFilter: 'blur(14px)',
                      border: '1px solid rgba(53, 232, 255, 0.4)',
                      borderRadius: 12,
                      fontSize: 12,
                      color: '#eef2f8',
                    }}
                    formatter={(val) => [formatCop(val, 2), 'TRM']}
                    labelFormatter={(lbl) => `Fecha: ${lbl}`}
                  />
                  <Area
                    type="monotone"
                    dataKey="value"
                    stroke="#35e8ff"
                    strokeWidth={2.4}
                    fillOpacity={1}
                    fill="url(#trmFill)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <div
                style={{
                  height: '100%',
                  display: 'grid',
                  placeItems: 'center',
                  border: '1px dashed var(--glass-border-strong)',
                  borderRadius: 14,
                  color: 'var(--text-muted)',
                  fontSize: 13,
                }}
              >
                Histórico de TRM disponible al conectar el backend con datos.gov.co
              </div>
            )}
          </div>
        </div>

        <div style={{ display: 'grid', gap: 14 }}>
          <div>
            <div className="eyebrow" style={{ marginBottom: 8 }}>
              Divisas y cripto en vivo
            </div>
            <div className="mini-stats-grid">
              {(economy?.currencies || []).slice(0, 2).map((c) => (
                <div key={c.code} className="stat-box">
                  <div className="stat-box-label">
                    {c.code} / COP · {c.name}
                  </div>
                  <div className="stat-box-val mono">
                    {c.valueInCop ? formatCop(c.valueInCop, 0) : '—'}
                  </div>
                  <div className="stat-box-sub">{c.source}</div>
                </div>
              ))}
              {(economy?.crypto || []).map((cr) => (
                <div key={cr.symbol} className="stat-box">
                  <div className="stat-box-label">
                    {cr.name} ({cr.symbol})
                  </div>
                  <div className="stat-box-val mono">
                    {cr.valueUsd ? formatUsd(cr.valueUsd, 0) : '—'}
                  </div>
                  <div className="stat-box-sub">
                    {cr.change24hPct !== null
                      ? `24h: ${cr.change24hPct >= 0 ? '+' : ''}${cr.change24hPct}%`
                      : cr.source}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="eyebrow" style={{ marginBottom: 8 }}>
              <Landmark size={12} /> Nacionales y commodities
            </div>
            <div className="mini-stats-grid">
              {(economy?.nationalIndicators || []).slice(0, 2).map((item) => (
                <div key={item.code} className="stat-box">
                  <div className="stat-box-label">{item.name}</div>
                  <div className="stat-box-val" style={{ fontSize: 13.5 }}>
                    {item.value}
                  </div>
                  <div className="stat-box-sub">{item.source}</div>
                </div>
              ))}
              {(economy?.globalIndicators || []).slice(0, 2).map((item) => (
                <div key={item.code} className="stat-box">
                  <div className="stat-box-label">{item.name}</div>
                  <div className="stat-box-val" style={{ fontSize: 13.5 }}>
                    {item.value}
                  </div>
                  <div className="stat-box-sub">{item.source}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
