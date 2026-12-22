export function formatCop(value, decimals = 0) {
  if (value === null || value === undefined || !Number.isFinite(Number(value))) {
    return '—';
  }
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(Number(value));
}

export function formatUsd(value, decimals = 0) {
  if (value === null || value === undefined || !Number.isFinite(Number(value))) {
    return '—';
  }
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(Number(value));
}

export function formatShortDate(dateStr) {
  if (!dateStr) return '';
  const [y, m, d] = dateStr.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return new Intl.DateTimeFormat('es-CO', {
    day: '2-digit',
    month: 'short',
    timeZone: 'UTC',
  }).format(dt);
}

export function formatWeekdayShort(dateStr) {
  if (!dateStr) return '';
  const [y, m, d] = dateStr.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return new Intl.DateTimeFormat('es-CO', {
    weekday: 'short',
    timeZone: 'UTC',
  })
    .format(dt)
    .replace('.', '');
}

export function statusBadgeClass(statusCode) {
  if (statusCode === 'ACTIVE_NOW') return 'badge badge-accent';
  if (statusCode === 'UPCOMING_TODAY') return 'badge badge-warn';
  if (statusCode === 'EXEMPT_HOLIDAY' || statusCode === 'EXEMPT_WEEKEND' || statusCode === 'NO_RESTRICTION') {
    return 'badge badge-ok';
  }
  return 'badge badge-info';
}
