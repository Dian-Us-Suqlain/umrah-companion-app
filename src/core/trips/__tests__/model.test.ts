import { buildDays } from '../../trip-plan';
import { clockString, entryProblem, isDate, isDateTime, MAX_ENTRIES, roomForMore, tidyEntry, toItems, toTrip, tripProblem, type Entry } from '../model';

const flight: Entry = { id: 'f1', kind: 'flight', title: '', who: 'Everyone', flightNo: 'zz 201', from: 'khi', to: 'JED', start: '2027-01-09T09:30', end: '2027-01-09T12:05' };
const hotel: Entry = { id: 'h1', kind: 'hotel', title: 'Sample Towers Makkah', who: 'Everyone', start: '2027-01-09', end: '2027-01-12' };
const visit: Entry = { id: 'a1', kind: 'appointment', title: 'Ziyarah tour', who: 'Everyone', start: '2027-01-11T16:00', end: '2027-01-11T18:30', place: 'Meet in the lobby' };

describe('a trip', () => {
  test('needs a name and two real dates in order', () => {
    expect(tripProblem({ name: 'Khan family Umrah', depart: '2027-01-09', return: '2027-01-15' })).toBeNull();
    expect(tripProblem({ name: '  ', depart: '2027-01-09', return: '2027-01-15' })).toBe('name-missing');
    expect(tripProblem({ name: 'x'.repeat(61), depart: '2027-01-09', return: '2027-01-15' })).toBe('too-long');
    expect(tripProblem({ name: 'Trip', depart: '', return: '2027-01-15' })).toBe('date-missing');
    expect(tripProblem({ name: 'Trip', depart: '2027-02-30', return: '2027-03-01' })).toBe('date-malformed');
    expect(tripProblem({ name: 'Trip', depart: '2027-01-15', return: '2027-01-09' })).toBe('ends-before-start');
  });
  test('a one-day trip is allowed', () => {
    expect(tripProblem({ name: 'Trip', depart: '2027-01-09', return: '2027-01-09' })).toBeNull();
  });
});

describe('dates and times', () => {
  test('the shape and the calendar are both checked', () => {
    expect(isDate('2027-01-09')).toBe(true);
    expect(isDate('2027-1-9')).toBe(false);
    expect(isDate('2027-13-01')).toBe(false);
    expect(isDateTime('2027-01-09T16:00')).toBe(true);
    expect(isDateTime('2027-01-09T24:00')).toBe(false);
    expect(isDateTime('2027-01-09T16:60')).toBe(false);
    expect(isDateTime('2027-01-09')).toBe(false);
    expect(isDateTime('2027-01-09T16:00:00Z')).toBe(false); // no seconds, no zone: a clock, not an instant
  });
  test('what a picker shows is what is saved, whatever zone the phone is in', () => {
    expect(clockString(2027, 1, 11, 16, 0)).toBe('2027-01-11T16:00');
    expect(clockString(2027, 1, 9)).toBe('2027-01-09');
  });
});

describe('an entry', () => {
  test('one of each kind passes', () => {
    for (const e of [flight, hotel, visit, { ...visit, id: 't1', kind: 'transport' as const, title: 'Train to Madinah' }]) expect(entryProblem(e)).toBeNull();
  });
  test('a flight is tidied: codes in capitals, and known by its number when it has no title', () => {
    expect(tidyEntry(flight)).toEqual({ id: 'f1', kind: 'flight', title: 'ZZ 201', who: 'Everyone', flightNo: 'ZZ 201', from: 'KHI', to: 'JED', start: '2027-01-09T09:30', end: '2027-01-09T12:05' });
  });
  test('a flight needs two different known airports and both times', () => {
    expect(entryProblem({ ...flight, to: '' })).toBe('airports-missing');
    expect(entryProblem({ ...flight, to: 'QQQ' })).toBe('airport-unknown');
    expect(entryProblem({ ...flight, to: 'KHI' })).toBe('airports-same');
    expect(entryProblem({ ...flight, end: undefined })).toBe('flight-times-missing');
  });
  test('a flight may land "before" it leaves on paper: its two times are on two clocks', () => {
    expect(entryProblem({ ...flight, from: 'JED', to: 'KHI', start: '2027-01-15T23:50', end: '2027-01-15T23:40' })).toBeNull();
  });
  test('a hotel needs two days, as dates', () => {
    expect(entryProblem({ ...hotel, end: undefined })).toBe('hotel-days-missing');
    expect(entryProblem({ ...hotel, start: '2027-01-09T14:00' })).toBe('date-malformed');
    expect(entryProblem({ ...hotel, end: '2027-01-08' })).toBe('ends-before-start');
  });
  test('everything else needs a title and a start, and cannot end before it starts', () => {
    expect(entryProblem({ ...visit, title: ' ' })).toBe('title-missing');
    expect(entryProblem({ ...visit, start: '' })).toBe('date-missing');
    expect(entryProblem({ ...visit, end: '2027-01-11T15:00' })).toBe('ends-before-start');
    expect(entryProblem({ ...visit, end: undefined })).toBeNull();
    expect(entryProblem({ ...visit, notes: 'x'.repeat(501) })).toBe('too-long');
  });
  test('fields a kind does not use are dropped, and an empty "who" means everyone', () => {
    expect(tidyEntry({ ...visit, who: ' ', flightNo: 'ZZ 1', from: 'KHI', cancelled: true, place: '  ' })).toEqual({ id: 'a1', kind: 'appointment', title: 'Ziyarah tour', who: 'Everyone', start: '2027-01-11T16:00', end: '2027-01-11T18:30' });
  });
  test('the app stops at 200 entries', () => {
    expect(roomForMore(MAX_ENTRIES - 1)).toBe(true);
    expect(roomForMore(MAX_ENTRIES)).toBe(false);
  });
});

describe('stored entries become the plan', () => {
  test('a cancelled flight is cancelled in the plan, and the days run from the first day to the last', () => {
    const entries = [flight, hotel, visit, { ...flight, id: 'f2', flightNo: 'ZZ 310', from: 'JED', to: 'MED', start: '2027-01-11T21:40', end: '2027-01-11T22:45', cancelled: true }].map(tidyEntry);
    const plan = buildDays(toItems(entries), toTrip({ name: 'Trip', depart: '2027-01-09', return: '2027-01-15' }));
    expect(plan.days.length).toBe(7);
    expect(plan.days[0].city).toBe('Makkah');
    const day3 = plan.days[2].rows;
    expect(day3.map((r) => r.title)).toEqual(['Ziyarah tour', 'ZZ 310 · Jeddah → Madinah']);
    expect(day3[1].status).toBe('cancelled');
  });
});
