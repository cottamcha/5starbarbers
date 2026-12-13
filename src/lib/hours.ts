import { shop, weekly, holidays, weekdays, type Hours } from '../data/shop.ts';

const local = new Intl.DateTimeFormat('en-GB', {
  timeZone: shop.timezone,
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
});
const shortDate = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'short',
  timeZone: 'UTC',
});
export function schedule(now = new Date(), exceptions = holidays, regular = weekly) {
  const parts = Object.fromEntries(local.formatToParts(now).map((p) => [p.type, p.value]));
  const clock = parts.hour + ':' + parts.minute;
  // Step through calendar dates in UTC after extracting the London date.
  const date = new Date(parts.year + '-' + parts.month + '-' + parts.day + 'T00:00:00Z');
  function day(offset: number) {
    const d = new Date(date.getTime() + offset * 86400000);
    const key = d.toISOString().slice(0, 10);
    const index = (d.getUTCDay() + 6) % 7;
    const special = Object.hasOwn(exceptions, key);
    const hours: Hours = special ? exceptions[key] : regular[index];
    return { key, special, hours, name: weekdays[index], label: shortDate.format(d) };
  }
  const week = Array.from({ length: 7 }, (_, i) => day(i));
  const today = week[0].hours;
  if (today && clock >= today[0] && clock < today[1])
    return { week, open: true, note: 'Closes at ' + today[1] };
  for (let i = 0; i < 7 + Object.keys(exceptions).length + 1; i++) {
    const { hours, name, label } = day(i);
    if (!hours || (!i && clock >= hours[0])) continue;
    const when = i === 0 ? 'today' : i === 1 ? 'tomorrow' : i < 7 ? name : label;
    return { week, open: false, note: 'Opens ' + when + ' at ' + hours[0] };
  }
  return { week, open: false, note: 'Call for hours' };
}
