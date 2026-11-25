/* A group's trip as it is stored, and the checks every trip and entry must pass. Plain logic with no server
   in it: the screens use it to explain a problem before saving, and the database rules repeat the same checks. */
import { AIRPORTS } from '../airports';
import type { Item, Trip } from '../trip-plan';

/** Everything except flights is on Makkah's clock; a flight's times are local to each airport. */
export const TRIP_ZONE = 'Asia/Riyadh';
/** The app's own limit; the database cannot count entries, so this is not a guarantee. */
export const MAX_ENTRIES = 200;
export const EVERYONE = 'Everyone';
export const LIMITS = { name: 60, title: 80, place: 120, notes: 500, who: 60, flightNo: 10 } as const;

export type TripInfo = { name: string; depart: string; return: string };

export const ENTRY_KINDS = ['flight', 'hotel', 'transport', 'appointment'] as const;
export type EntryKind = (typeof ENTRY_KINDS)[number];

/** One line of the trip. Times are clock strings with no zone: "2027-01-11T16:00", or just a date for a hotel. */
export type Entry = {
  id: string;
  kind: EntryKind;
  title: string;
  /** "Everyone", or one member's name as it was when the entry was saved. */
  who: string;
  start: string;
  end?: string;
  place?: string;
  notes?: string;
  flightNo?: string;
  from?: string;
  to?: string;
  /** Set by an admin until live flight status exists. */
  cancelled?: boolean;
};

export type TripProblem =
  | 'name-missing'
  | 'too-long'
  | 'date-missing'
  | 'date-malformed'
  | 'ends-before-start'
  | 'title-missing'
  | 'who-missing'
  | 'airports-missing'
  | 'airport-unknown'
  | 'airports-same'
  | 'flight-times-missing'
  | 'hotel-days-missing'
  | 'too-many';

const DATE = /^\d{4}-\d{2}-\d{2}$/;
const DATE_TIME = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/;
/** A real calendar date, not just the right shape: 2027-02-30 is refused. */
const realDate = (s: string): boolean => {
  const d = new Date(`${s.slice(0, 10)}T00:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === s.slice(0, 10);
};
const realTime = (s: string): boolean => Number(s.slice(11, 13)) < 24 && Number(s.slice(14, 16)) < 60;
export const isDate = (s?: string): s is string => !!s && DATE.test(s) && realDate(s);
export const isDateTime = (s?: string): s is string => !!s && DATE_TIME.test(s) && realDate(s) && realTime(s);

const clean = (s?: string): string => (s ?? '').trim().replace(/\s+/g, ' ');

/** The trip as it will be saved: spaces tidied. */
export const tidyTrip = (t: TripInfo): TripInfo => ({ name: clean(t.name), depart: t.depart, return: t.return });

export function tripProblem(t: TripInfo): TripProblem | null {
  const name = clean(t.name);
  if (!name) return 'name-missing';
  if (name.length > LIMITS.name) return 'too-long';
  if (!t.depart || !t.return) return 'date-missing';
  if (!isDate(t.depart) || !isDate(t.return)) return 'date-malformed';
  if (t.return < t.depart) return 'ends-before-start';
  return null;
}

/** The entry as it will be saved: spaces tidied, empty fields dropped, and only the fields its kind uses. */
export function tidyEntry(e: Entry): Entry {
  const out: Entry = { id: e.id, kind: e.kind, title: clean(e.title), who: clean(e.who) || EVERYONE, start: e.start };
  if (e.end) out.end = e.end;
  if (clean(e.place)) out.place = clean(e.place);
  if ((e.notes ?? '').trim()) out.notes = (e.notes ?? '').trim();
  if (e.kind === 'flight') {
    out.flightNo = clean(e.flightNo).toUpperCase();
    out.from = clean(e.from).toUpperCase();
    out.to = clean(e.to).toUpperCase();
    if (e.cancelled) out.cancelled = true;
    if (!out.title) out.title = out.flightNo; // a flight is known by its number
  }
  return out;
}

export function entryProblem(raw: Entry): TripProblem | null {
  const e = tidyEntry(raw);
  if (!e.title) return 'title-missing';
  if (e.title.length > LIMITS.title || (e.place ?? '').length > LIMITS.place || (e.notes ?? '').length > LIMITS.notes || e.who.length > LIMITS.who || (e.flightNo ?? '').length > LIMITS.flightNo) return 'too-long';
  if (!e.who) return 'who-missing';
  if (e.kind === 'hotel') {
    if (!e.start || !e.end) return 'hotel-days-missing';
    if (!isDate(e.start) || !isDate(e.end)) return 'date-malformed';
  } else {
    if (e.kind === 'flight') {
      if (!e.from || !e.to) return 'airports-missing';
      if (!AIRPORTS[e.from] || !AIRPORTS[e.to]) return 'airport-unknown';
      if (e.from === e.to) return 'airports-same';
      if (!e.start || !e.end) return 'flight-times-missing';
    }
    if (!e.start) return 'date-missing';
    if (!isDateTime(e.start) || (e.end !== undefined && !isDateTime(e.end))) return 'date-malformed';
  }
  // A flight's two times are on two different clocks, so "lands before it leaves" on paper can be right.
  if (e.kind !== 'flight' && e.end !== undefined && e.end < e.start) return 'ends-before-start';
  return null;
}

/** Whether one more entry may be added. */
export const roomForMore = (count: number): boolean => count < MAX_ENTRIES;

/** Stored entries as the trip-plan logic wants them. */
export function toItems(entries: Entry[]): Item[] {
  return entries.map((e): Item => {
    const base = { id: e.id, person: e.who, title: e.title, place: e.place, date: e.start, end: e.end };
    switch (e.kind) {
      case 'flight':
        return { ...base, kind: 'booking', category: 'Flight', flightNo: e.flightNo, from: e.from, to: e.to, status: e.cancelled ? 'cancelled' : undefined };
      case 'hotel':
        return { ...base, kind: 'booking', category: 'Hotel', place: e.place || e.title };
      case 'transport':
        return { ...base, kind: 'booking', category: 'Transport' };
      case 'appointment':
        return { ...base, kind: 'appt' };
    }
  });
}

export const toTrip = (t: TripInfo): Trip => ({ name: t.name, depart: t.depart, return: t.return, zone: TRIP_ZONE });

/** What a phone's date picker gives, as a clock string. The numbers are taken as they were shown to the person:
    4:00 pm picked on a phone in any country is saved as 16:00. */
export function clockString(year: number, monthFromOne: number, day: number, hour?: number, minute?: number): string {
  const two = (n: number) => String(n).padStart(2, '0');
  const date = `${String(year).padStart(4, '0')}-${two(monthFromOne)}-${two(day)}`;
  return hour === undefined ? date : `${date}T${two(hour)}:${two(minute ?? 0)}`;
}
