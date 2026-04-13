import type { HoursRow, Locale } from '../types';

type HoursTableProps = {
  rows: HoursRow[];
  locale: Locale;
  dayLabels: Record<string, string>;
  todayLabel: string;
  closedLabel: string;
};

function getCurrentDayKey() {
  const currentDay = new Date().getDay();

  switch (currentDay) {
    case 0:
      return 'sunday';
    case 1:
      return 'monday';
    case 2:
      return 'tuesday';
    case 3:
      return 'wednesday';
    case 4:
      return 'thursday';
    case 5:
      return 'friday';
    default:
      return 'saturday';
  }
}

export function HoursTable({
  rows,
  dayLabels,
  todayLabel,
  closedLabel,
}: HoursTableProps) {
  const currentDay = getCurrentDayKey();

  return (
    <div className="hours-table reveal">
      {rows.map((row) => {
        const isToday = row.day === currentDay;
        const label = dayLabels[row.day];
        const times = row.isClosed
          ? closedLabel
          : row.windows.map((window) => `${window.opens} - ${window.closes}`).join(', ');

        return (
          <div key={row.day} className={`hours-row ${isToday ? 'is-today' : ''}`}>
            <div className="hours-day">
              <span>{label}</span>
              {isToday ? <span className="hours-today">{todayLabel}</span> : null}
            </div>
            <div className="hours-time">{times}</div>
          </div>
        );
      })}
    </div>
  );
}
