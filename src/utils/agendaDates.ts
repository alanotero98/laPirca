const timeZone = "America/Argentina/Buenos_Aires";
const formatter = (options: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat("es-AR", { timeZone, ...options });
const weekday = formatter({ weekday: "long" });
const number = formatter({ day: "2-digit" });
const time = formatter({ hour: "2-digit", minute: "2-digit", hourCycle: "h23" });
const range = formatter({ day: "numeric", month: "long" });
const fullDate = formatter({ weekday: "long", day: "numeric", month: "long" });

export function formatAgendaDate(date: Date) {
  return { weekday: weekday.format(date), number: number.format(date), time: time.format(date) };
}

export function formatAgendaRange(first: Date, last: Date) {
  return range.formatRange(first, last);
}

export function formatReservationDate(date: Date) {
  return `${fullDate.format(date)} · ${time.format(date)} h`;
}
