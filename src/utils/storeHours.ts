import { useEffect, useState } from 'react';

export interface StoreStatus {
  isOpen: boolean;
  /** Short status label: "Aberto agora" or "Fechado agora" */
  label: string;
  /** Contextual timing info: e.g. "Fecha às 19h" or "Abre segunda às 08h" */
  detail: string;
  /** Combined status string for inline indicators */
  fullText: string;
  /** Current weekday name in Portuguese */
  weekdayPt: string;
  /** Current time formatted HH:MM in America/Sao_Paulo */
  currentTimeLabel: string;
}

const WEEKDAY_MAP: Record<string, { index: number; pt: string }> = {
  Sun: { index: 0, pt: 'domingo' },
  Mon: { index: 1, pt: 'segunda-feira' },
  Tue: { index: 2, pt: 'terça-feira' },
  Wed: { index: 3, pt: 'quarta-feira' },
  Thu: { index: 4, pt: 'quinta-feira' },
  Fri: { index: 5, pt: 'sexta-feira' },
  Sat: { index: 6, pt: 'sábado' },
};

/**
 * Computes Rabitto Pet Store live open/closed state in America/Sao_Paulo timezone.
 * Hours: Monday to Saturday, 08:00 to 19:00. Sunday: Closed.
 */
export function getStoreStatus(now: Date = new Date()): StoreStatus {
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Sao_Paulo',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  });

  const parts = formatter.formatToParts(now);
  const weekdayRaw = parts.find((p) => p.type === 'weekday')?.value ?? 'Mon';
  const hourRaw = Number(parts.find((p) => p.type === 'hour')?.value ?? '8');
  const minuteRaw = Number(parts.find((p) => p.type === 'minute')?.value ?? '0');

  const dayInfo = WEEKDAY_MAP[weekdayRaw] ?? WEEKDAY_MAP.Mon;
  const dayIndex = dayInfo.index; // 0 = Sun, 1 = Mon ... 6 = Sat
  const totalMinutes = hourRaw * 60 + minuteRaw;

  const openMinutes = 8 * 60; // 08:00
  const closeMinutes = 19 * 60; // 19:00

  const pad = (n: number) => String(n).padStart(2, '0');
  const currentTimeLabel = `${pad(hourRaw)}:${pad(minuteRaw)}`;

  const isWorkday = dayIndex >= 1 && dayIndex <= 6;
  const isOpen = isWorkday && totalMinutes >= openMinutes && totalMinutes < closeMinutes;

  if (isOpen) {
    return {
      isOpen: true,
      label: 'Aberto agora',
      detail: 'Fecha às 19h',
      fullText: 'Aberto agora · Fecha às 19h',
      weekdayPt: dayInfo.pt,
      currentTimeLabel,
    };
  }

  let nextOpen = 'Abre segunda às 08h';
  if (dayIndex === 0) {
    // Sunday -> opens Monday 08h
    nextOpen = 'Abre segunda às 08h';
  } else if (totalMinutes < openMinutes) {
    // Mon–Sat before 08:00
    nextOpen = 'Abre hoje às 08h';
  } else if (dayIndex === 6) {
    // Saturday >= 19:00 -> opens Monday 08h
    nextOpen = 'Abre segunda às 08h';
  } else {
    // Mon–Fri >= 19:00 -> opens tomorrow 08h
    nextOpen = 'Abre amanhã às 08h';
  }

  return {
    isOpen: false,
    label: 'Fechado agora',
    detail: nextOpen,
    fullText: `Fechado agora · ${nextOpen}`,
    weekdayPt: dayInfo.pt,
    currentTimeLabel,
  };
}

/** React hook synced to America/Sao_Paulo and refreshed every 30 seconds */
export function useStoreStatus(): StoreStatus {
  const [status, setStatus] = useState<StoreStatus>(() => getStoreStatus());

  useEffect(() => {
    const update = () => setStatus(getStoreStatus());
    const interval = window.setInterval(update, 30_000);
    return () => window.clearInterval(interval);
  }, []);

  return status;
}
