**Status: Draft, built ahead of approval** on the owner's instruction of 17 Nov 2026 ("build the remaining features"). The owner has not read this spec; see the log. Depends on 002, 004 and 005.

# 006 — A group's real trip

## Why

The app shows an invented trip. A group needs its own: the organiser enters it once, everyone sees it on Today and Plan, offline.

## Goals

1. An admin sets up the group's trip: a name, the first day and the last day.
2. An admin adds, changes and deletes entries of four kinds: **flight, hotel, transport, appointment**.
3. Every member sees the trip on Today and Plan, built by the existing trip-plan logic, from the phone's stored copy when there is no network.
4. Only the group's members can read its trip and only its admins can change it, enforced by the database and proven by tests.

## Non-goals

- Documents and files; travellers who have no phone; live flight status; reminders and notifications; more than one trip per group; importing a trip. Each is a later spec.
- No change to accounts, groups, or the trip-plan logic itself.

## What is stored

| Where | What | Who reads | Who writes |
|---|---|---|---|
| `groups/{id}/trip/main` | name, first day, last day | Members | Admins |
| `groups/{id}/items/{itemId}` | one entry (fields below) | Members | Admins |

An entry: kind (flight, hotel, transport, appointment), title, who it is for ("Everyone" or one member's name), start, end, place, notes; for a flight also the flight number, the two airports and a status.

- **Times are clock strings with no zone** (`2027-01-11T16:00`). A flight's times are local to each airport; everything else is Makkah time. The viewer's phone zone is never used.
- **Sizes are checked by the database:** title up to 80 characters, place 120, notes 500; dates and times in the exact pattern; airports must be three capital letters; nothing but the listed fields.
- **At most 200 entries per trip.** The database cannot count, so this limit is the app's; it is stated here so nobody takes it for a guarantee.

## Rules

- A guest, and a group with no trip yet, see the **sample trip**, labelled as a sample. An admin of such a group also sees one button: **Set up your trip**. A member sees "Your organiser has not added the trip yet."
- Once a trip exists, the sample is never shown to that group.
- **The last day cannot be before the first.** An entry's end cannot be before its start. A flight needs both airports and both times. A hotel needs a check-in and a check-out day.
- **Flight status** is "As planned" or "Cancelled", set by an admin, and shown with the words "Marked by your organiser" until live status exists.
- **One tap, one change:** an entry's identity is fixed before it is first saved, so saving twice (a double tap, a retry) saves once.
- **No connection:** changes are refused with the usual plain message; nothing is queued silently.
- **Deleting** an entry or the whole trip asks first. Deleting a trip deletes its entries.
- **Deleting an account or a group** deletes that group's trip first, as part of the resumable deletion from spec 002.
- Members never see the controls for adding, changing or deleting.

## Screens

- **Plan** (admins): an "Add to the plan" button; tapping an entry opens it for changing. Members: the same plan, no controls.
- **Trip set-up:** name, first day, last day. Reached from the sample's button and, later, from "Trip details" on Plan.
- **Entry form:** first a choice of four kinds, each with an icon and a word; then only the fields that kind needs. Dates and times use the phone's own picker. Airports are chosen from a list that can be searched by city or code.
- **Today:** unchanged in layout; it now shows the group's trip.

All of it follows the rules for every age in spec 004 (48-point targets, words with icons, one filled button per screen).

## Edge cases

- The trip is set up but has no entries: Plan shows the days with "No fixed plans" and the Add button; Today says nothing is planned.
- Today is before the first day or after the last: Today says so and shows when the trip starts or that it has ended.
- A member is removed from the group while looking at the trip: the trip disappears and the sample returns.
- A member whose name was used in "who it is for" leaves or is renamed: the entry keeps the name it was saved with.
- An admin on a phone set to another country's time zone enters 4:00 pm: it is saved and shown as 4:00 pm.

## Acceptance criteria

1. An admin sets up a trip and adds one entry of each kind; a second member's phone shows them on Today and Plan.
2. A member cannot add, change or delete, in the app or directly against the database.
3. A person outside the group cannot read the trip or its entries.
4. The database refuses an entry with an unknown field, an over-long title, a malformed time or airport.
5. With the network off, the trip still shows; a change is refused with the plain message.
6. Saving the same new entry twice stores one entry.
7. A cancelled flight is struck through and red on Today and Plan, and says who marked it.
8. Times entered on a phone in another zone are stored and shown unchanged.
9. Deleting an account removes its own group's trip and entries.
10. All earlier tests pass.

## Test plan

- Unit: validation of a trip and of each kind of entry; turning stored entries into the plan's items.
- Database rules: criteria 2, 3 and 4, one test per sentence.
- Screens, against the in-memory server: criteria 1, 5, 6, 7, and the member's view.
- By hand on the iPhone with the local emulators: criteria 1 and 8 with two accounts.

## Open questions for the owner

1. Is "Everyone or one member" enough for "who it is for", or do entries need several named people now?
2. Should members be able to add entries too, or only admins (as written)?
3. Is a fixed Makkah time zone acceptable, or do you expect trips that include other countries (a stop in Turkey, for example)?
