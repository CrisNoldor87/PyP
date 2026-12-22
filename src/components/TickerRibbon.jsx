import { formatCop, formatUsd } from '../utils/format.js';

export function TickerRibbon({ economy, weather, cityName }) {
  const trm = economy?.trm;
  const eur = economy?.currencies?.find((c) => c.code === 'EUR');
  const btc = economy?.crypto?.find((c) => c.symbol === 'BTC');

  return (
    <div className="ticker-bar">
      <div className="container ticker-inner">
        <span className="ticker-item">
          <span className="ticker-label">TRM</span>
          <span className="ticker-val mono">{trm?.value ? formatCop(trm.value, 2) : 'Cargando…'}</span>
          {trm?.changePct ? (
            <span className={trm.changePct >= 0 ? 'ticker-up mono' : 'ticker-down mono'}>
              {trm.changePct >= 0 ? '+' : ''}
              {trm.changePct}%
            </span>
          ) : null}
        </span>

        {eur?.valueInCop ? (
          <span className="ticker-item">
            <span className="ticker-label">EUR/COP</span>
            <span className="ticker-val mono">{formatCop(eur.valueInCop, 0)}</span>
          </span>
        ) : null}

        {btc?.valueUsd ? (
          <span className="ticker-item">
            <span className="ticker-label">BTC</span>
            <span className="ticker-val mono">{formatUsd(btc.valueUsd, 0)}</span>
            {btc.change24hPct !== null ? (
              <span className={btc.change24hPct >= 0 ? 'ticker-up mono' : 'ticker-down mono'}>
                {btc.change24hPct >= 0 ? '+' : ''}
                {btc.change24hPct}%
              </span>
            ) : null}
          </span>
        ) : null}

        {weather?.current ? (
          <span className="ticker-item">
            <span className="ticker-label">{cityName}</span>
            <span className="ticker-val mono">{weather.current.temperature}°C</span>
            <span className="ticker-label">· {weather.current.condition}</span>
          </span>
        ) : null}

        <span className="ticker-item">
          <span className="ticker-label">Multa C.14</span>
          <span className="ticker-val mono">15 SMLDV</span>
        </span>
      </div>
    </div>
  );
}
