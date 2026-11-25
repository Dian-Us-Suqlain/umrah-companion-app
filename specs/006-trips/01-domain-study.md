# 006 — A group's real trip: domain study

Written 17 Nov 2026. Short, because most of the ground was covered by the family web app (which ran a real trip) and by earlier studies in this repository. Facts from outside are labelled **Confirmed**, **Reported** or **Not found** as before.

## 1. Bottom line

- The app has shown an invented sample trip since spec 001. Every later feature (alerts, flights, documents, Urdu) needs a real one. This is the next thing to build.
- The trip-plan logic already exists and is tested (`src/core/trip-plan.ts`, ported from the web app): it turns a list of items into days, finds gaps (a night with no hotel, a city change with no transport) and handles cancelled flights. This spec gives it real data.
- It fits Firebase's free plan: text only, small documents, read by the people in one group.
- **Documents (passport scans and the like) are deliberately not in this spec.** Shared files need Firebase's storage, which is not on the free plan (`docs/tech-stack.md`), and strangers' passport scans carry duties the app is not ready for (study 003, section 9).

## 2. What the family trip taught (the web app)

| Lesson | Consequence here |
|---|---|
| One organiser entered everything; everyone else only read | Admins add and change; members read |
| Four kinds of entry covered the whole trip: flight, hotel, transport, and "something at a time and place" | Those four, no more |
| Times typed as local clock times, flights local to each airport | Stored as plain clock strings with no zone, exactly as `CLAUDE.md` requires |
| People kept the app open offline in the Haram and on planes | Everything shown comes from the phone's stored copy |
| A cancelled flight had to change every screen | Kept; until live status exists (its own spec) the organiser marks a flight cancelled by hand, and the screen says who said so |

## 3. Outside facts

| Fact | Label |
|---|---|
| Firestore's free plan allows 50,000 document reads and 20,000 writes a day, and 1 GiB stored | Reported (recorded in `docs/tech-stack.md` on 11 Oct 2026; not re-read today) |
| A trip of 60 entries read by 50 people a few times a day is a few thousand reads | My arithmetic |
| Firestore security rules cannot count the documents in a collection | General knowledge of the rules language; the cap on entries is therefore enforced in the app and stated as such |
| A date and time picker that uses each phone's own control exists for Expo (`@react-native-community/datetimepicker`), free | Reported (Expo's documentation lists it); it adds a native library |

## 4. Options considered

| Question | Options | Choice and reason |
|---|---|---|
| Where the trip lives | Inside the group document; or its own documents under the group | **Its own documents.** The group document is rewritten on every membership change and checked by rules that are already intricate; entries change often and independently |
| Who an entry is for | Free text; a member of the group; "Everyone" | **"Everyone" or one member**, stored as the name shown at the time. Travellers without a phone come with the documents spec |
| Entering dates and times | Typed text; the phone's own picker | **The phone's picker.** Typed dates are the commonest source of errors, worst for the least technical users |
| Trip time zone | Chosen by the organiser; fixed | **Fixed to Makkah time (Asia/Riyadh)** for everything except flights. Every Umrah trip is there; a choice is one more thing to get wrong |
| A group with no trip yet | Empty screens; the sample trip | **The sample trip, clearly labelled, with one button for the admin to set up the real one** |

## 5. Risks

1. **Deleting a group must delete its trip.** The database cannot cascade; the app deletes the entries first. An interrupted delete could leave entries nobody can read. They hold no personal data beyond names, and the resumable delete from spec 002 is extended to cover them.
2. **Two admins editing at once:** last save wins, per entry. Acceptable at family scale; noted for the operator console.
3. **Free-plan limits** are far away at pilot size; they are a reason to watch usage, not to design around.

## Sources
- `docs/tech-stack.md` in this repository (free-plan limits, read 11 Oct 2026).
- The family web app's entry forms: `public/js/core.js` in the `umrah-companion` repository.
- Expo's list of supported libraries for the date and time picker: https://docs.expo.dev/versions/latest/sdk/date-time-picker/
