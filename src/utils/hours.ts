import { BUSINESS } from '../data/business';

export type DayGroupId = 'weekdays' | 'saturday' | 'sunday';

export interface ScheduleRow {
  id: DayGroupId;
  label: string;
  hoursLabel: string;
  days: number[]; // 0 = Sun, 1 = Mon, ..., 6 = Sat
  openHour: number;
  closeHour: number;
}

export const SCHEDULE_ROWS: ScheduleRow[] = [
  {
    id: 'weekdays',
    label: 'Segunda a sexta',
    hoursLabel: '09h às 19h',
    days: [1, 2, 3, 4, 5],
    openHour: 9,
    closeHour: 19,
  },
  {
    id: 'saturday',
    label: 'Sábado',
    hoursLabel: '08h às 19h',
    days: [6],
    openHour: 8,
    closeHour: 19,
  },
  {
    id: 'sunday',
    label: 'Domingo',
    hoursLabel: '09h às 12h',
    days: [0],
    openHour: 9,
    closeHour: 12,
  },
];

const WEEKDAY_MAP: Record<string, number> = {
  sun: 0,
  mon: 1,
  tue: 2,
  wed: 3,
  thu: 4,
  fri: 5,
  sat: 6,
};

const DAY_NAMES_PT: Record<number, string> = {
  0: 'domingo',
  1: 'segunda-feira',
  2: 'terça-feira',
  3: 'quarta-feira',
  4: 'quinta-feira',
  5: 'sexta-feira',
  6: 'sábado',
};

export interface BusinessStatus {
  isOpen: boolean;
  dayOfWeek: number;
  dayName: string;
  activeGroup: DayGroupId;
  currentTimeLabel: string;
  shortLabel: 'Aberto' | 'Fechado';
  detailLabel: string;
  nextOpeningText: string;
}

function getScheduleForDay(dayOfWeek: number): ScheduleRow {
  if (dayOfWeek === 6) return SCHEDULE_ROWS[1];
  if (dayOfWeek === 0) return SCHEDULE_ROWS[2];
  return SCHEDULE_ROWS[0];
}

function formatHour(hour: number): string {
  return `${String(hour).padStart(2, '0')}h`;
}

export function getSaoPauloTimeParts(date: Date = new Date()): {
  dayOfWeek: number;
  hour: number;
  minute: number;
} {
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone: BUSINESS.timezone,
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  });

  const parts = formatter.formatToParts(date);
  const weekdayStr = (parts.find((p) => p.type === 'weekday')?.value || 'Mon')
    .slice(0, 3)
    .toLowerCase();
  const rawHour = Number(parts.find((p) => p.type === 'hour')?.value ?? '0');
  const minute = Number(parts.find((p) => p.type === 'minute')?.value ?? '0');

  return {
    dayOfWeek: WEEKDAY_MAP[weekdayStr] ?? 1,
    hour: rawHour === 24 ? 0 : rawHour,
    minute,
  };
}

export function getBusinessStatus(date: Date = new Date()): BusinessStatus {
  const { dayOfWeek, hour, minute } = getSaoPauloTimeParts(date);
  const todaySchedule = getScheduleForDay(dayOfWeek);
  const currentMinutes = hour * 60 + minute;
  const openMinutes = todaySchedule.openHour * 60;
  const closeMinutes = todaySchedule.closeHour * 60;
  const isOpen = currentMinutes >= openMinutes && currentMinutes < closeMinutes;

  const currentTimeLabel = `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`;
  const dayName = DAY_NAMES_PT[dayOfWeek] ?? 'segunda-feira';

  if (isOpen) {
    return {
      isOpen: true,
      dayOfWeek,
      dayName,
      activeGroup: todaySchedule.id,
      currentTimeLabel,
      shortLabel: 'Aberto',
      detailLabel: `Aberto agora • Fecha às ${formatHour(todaySchedule.closeHour)}`,
      nextOpeningText: `Aberto hoje até ${formatHour(todaySchedule.closeHour)}`,
    };
  }

  // Closed right now: determine next opening
  let nextOpeningText: string;
  if (currentMinutes < openMinutes) {
    nextOpeningText = `Abre hoje às ${formatHour(todaySchedule.openHour)}`;
  } else {
    const nextDay = (dayOfWeek + 1) % 7;
    const nextSchedule = getScheduleForDay(nextDay);
    const nextDayName = DAY_NAMES_PT[nextDay];
    nextOpeningText = `Abre ${nextDayName} às ${formatHour(nextSchedule.openHour)}`;
  }

  return {
    isOpen: false,
    dayOfWeek,
    dayName,
    activeGroup: todaySchedule.id,
    currentTimeLabel,
    shortLabel: 'Fechado',
    detailLabel: `Fechado agora • ${nextOpeningText}`,
    nextOpeningText,
  };
}
