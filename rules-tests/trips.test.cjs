// Proves the trip rules in firestore.rules: acceptance criteria 2, 3 and 4 of spec 006, sentence by sentence.
// Invented people only: A is the admin of a group, B a member of it, X outside it.
const { assertFails, assertSucceeds, initializeTestEnvironment } = require('@firebase/rules-unit-testing');
const { collection, deleteDoc, doc, getDoc, getDocs, setDoc, updateDoc } = require('firebase/firestore');
const { readFileSync } = require('node:fs');
const { after, before, beforeEach, describe, test } = require('node:test');

let env;
const db = (uid) => env.authenticatedContext(uid, { email: `${uid}@example.com`, email_verified: true }).firestore();
const anon = () => env.unauthenticatedContext().firestore();

const TRIP = { name: 'Khan family Umrah', depart: '2027-01-09', return: '2027-01-15' };
const VISIT = { kind: 'appointment', title: 'Ziyarah tour', who: 'Everyone', start: '2027-01-11T16:00', end: '2027-01-11T18:30', place: 'Meet in the lobby' };
const HOTEL = { kind: 'hotel', title: 'Sample Towers Makkah', who: 'Everyone', start: '2027-01-09', end: '2027-01-12' };
const FLIGHT = { kind: 'flight', title: 'ZZ 201', who: 'Everyone', flightNo: 'ZZ 201', from: 'KHI', to: 'JED', start: '2027-01-09T09:30', end: '2027-01-09T12:05' };
const TRAIN = { kind: 'transport', title: 'Train to Madinah', who: 'Everyone', start: '2027-01-12T14:00' };

const trip = (d) => doc(d, 'groups/own_a/trip/main');
const item = (d, id = 'i1') => doc(d, `groups/own_a/items/${id}`);

before(async () => {
  // Its own project name, so this file's data never mixes with the other rules tests'.
  env = await initializeTestEnvironment({ projectId: 'demo-umrah-trips', firestore: { rules: readFileSync('firestore.rules', 'utf8') } });
});
after(() => env.cleanup());
beforeEach(async () => {
  await env.clearFirestore();
  await env.withSecurityRulesDisabled(async (ctx) => {
    const d = ctx.firestore();
    await setDoc(doc(d, 'groups/own_a'), { name: 'Khan family', createdBy: 'a', members: { a: { name: 'A' }, b: { name: 'B' } }, memberIds: ['a', 'b'], admins: ['a'] });
    await setDoc(trip(d), TRIP);
    await setDoc(item(d), VISIT);
  });
});

describe('reading a trip', () => {
  test('every member reads the trip and its entries', async () => {
    for (const who of ['a', 'b']) {
      await assertSucceeds(getDoc(trip(db(who))));
      await assertSucceeds(getDocs(collection(db(who), 'groups/own_a/items')));
    }
  });
  test('someone outside the group, or not signed in, reads nothing', async () => {
    for (const d of [db('x'), anon()]) {
      await assertFails(getDoc(trip(d)));
      await assertFails(getDoc(item(d)));
      await assertFails(getDocs(collection(d, 'groups/own_a/items')));
    }
  });
});

describe('changing a trip', () => {
  test('an admin sets up, changes and deletes the trip', async () => {
    await assertSucceeds(setDoc(trip(db('a')), { ...TRIP, name: 'Umrah 2027' }));
    await assertSucceeds(deleteDoc(trip(db('a'))));
  });
  test('an admin adds one entry of each kind, changes one and deletes one', async () => {
    await assertSucceeds(setDoc(item(db('a'), 'h1'), HOTEL));
    await assertSucceeds(setDoc(item(db('a'), 'f1'), FLIGHT));
    await assertSucceeds(setDoc(item(db('a'), 't1'), TRAIN));
    await assertSucceeds(updateDoc(item(db('a'), 'f1'), { cancelled: true }));
    await assertSucceeds(deleteDoc(item(db('a'), 'h1')));
  });
  test('a member cannot add, change or delete the trip or an entry', async () => {
    await assertFails(setDoc(trip(db('b')), TRIP));
    await assertFails(deleteDoc(trip(db('b'))));
    await assertFails(setDoc(item(db('b'), 'new'), VISIT));
    await assertFails(updateDoc(item(db('b')), { title: 'Changed' }));
    await assertFails(deleteDoc(item(db('b'))));
  });
  test('someone outside the group, or not signed in, cannot write', async () => {
    for (const d of [db('x'), anon()]) {
      await assertFails(setDoc(trip(d), TRIP));
      await assertFails(setDoc(item(d, 'new'), VISIT));
      await assertFails(deleteDoc(item(d)));
    }
  });
});

describe('what the database refuses', () => {
  const refuse = (id, data) => assertFails(setDoc(item(db('a'), id), data));
  test('a trip with a missing or extra field, a malformed day, or its last day before its first', async () => {
    await assertFails(setDoc(trip(db('a')), { name: 'Trip', depart: '2027-01-09' }));
    await assertFails(setDoc(trip(db('a')), { ...TRIP, zone: 'Europe/London' }));
    await assertFails(setDoc(trip(db('a')), { ...TRIP, depart: '9 Jan 2027' }));
    await assertFails(setDoc(trip(db('a')), { ...TRIP, return: '2027-01-08' }));
    await assertFails(setDoc(trip(db('a')), { ...TRIP, name: 'x'.repeat(61) }));
  });
  test('an entry with an unknown field or an unknown kind', async () => {
    await refuse('n1', { ...VISIT, passportNumber: 'AB1234567' });
    await refuse('n2', { ...VISIT, kind: 'document' });
  });
  test('an entry with no title, or an over-long title, place or note', async () => {
    await refuse('n1', { ...VISIT, title: '' });
    await refuse('n2', { ...VISIT, title: 'x'.repeat(81) });
    await refuse('n3', { ...VISIT, place: 'x'.repeat(121) });
    await refuse('n4', { ...VISIT, notes: 'x'.repeat(501) });
  });
  test('a malformed time, a time with a zone, or an end before the start', async () => {
    await refuse('n1', { ...VISIT, start: '11/01/2027 16:00' });
    await refuse('n2', { ...VISIT, start: '2027-01-11T16:00:00Z' });
    await refuse('n3', { ...VISIT, end: '2027-01-11T15:00' });
    await refuse('n4', { ...HOTEL, start: '2027-01-09T14:00' });
    await refuse('n5', { ...HOTEL, end: '2027-01-08' });
  });
  test('a flight with a malformed or repeated airport, or missing its number or landing time', async () => {
    await refuse('n1', { ...FLIGHT, from: 'khi' });
    await refuse('n2', { ...FLIGHT, to: 'KHI' });
    await refuse('n3', { ...FLIGHT, to: 'JEDDAH' });
    const { flightNo, ...noNumber } = FLIGHT;
    await refuse('n4', noNumber);
    const { end, ...noLanding } = FLIGHT;
    await refuse('n5', noLanding);
    await refuse('n6', { ...FLIGHT, cancelled: 'yes' });
  });
  test('flight details on something that is not a flight', async () => {
    await refuse('n1', { ...VISIT, from: 'KHI', to: 'JED' });
    await refuse('n2', { ...HOTEL, cancelled: true });
  });
  test('an entry whose identifier is over-long', async () => {
    await refuse('x'.repeat(41), VISIT);
  });
});
