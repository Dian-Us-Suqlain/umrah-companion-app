# 003 — Commercial product: domain study and feasibility

**Status: Draft, awaiting the owner's read.** No spec and no code follow until the open questions in section 9 are answered.

Written 13 Nov 2026. Outside facts were read on that date from the linked pages. Each is labelled **Confirmed** (primary source or several independent sources), **Reported** (one secondary source) or **Not found**.

## 1. What changed

Until now this app was "free, spend nothing until there is an audience". The owner now wants it to become a full native product that earns revenue. This study asks: who would pay, who else is already selling to them, what it costs to be allowed to charge, and what to build first.

## 2. Bottom line

- **The demand is large and Pakistan is at the top of it.** Over 18 million people came to Saudi Arabia from abroad for Umrah in 2025, and Pakistan was among the three largest sources.
- **The space is not empty.** At least six products launched or grew in 2026 that offer group location and SOS for pilgrims, and one already sells agency plans in the App Store. The idea is validated; being first is no longer available.
- **Our difference is the trip itself.** None of the competitors I read combines the day-by-day plan, live flight status, each traveller's documents and offline use with the group safety features. Most are a tracker, a guide, or a booking marketplace.
- **Revenue is feasible but modest at first.** The visible price point is roughly one US dollar per pilgrim per trip. Meaningful income needs operators, not only families.
- **Charging requires lifting the "nothing paid" rule.** The minimum is the Apple Developer Program and the Play Console. Without Apple's programme there is no App Store listing and no push notifications on iPhone, which means no SOS alerts on iPhone.
- **Recommendation:** keep building the core (it is the same for every payer), aim first at Pakistani Umrah operators with an Urdu-and-English product paid by bank transfer, and prove it with two pilot operators before spending on anything beyond the two store accounts.

## 3. Demand

| Fact | Figure | Label |
|---|---|---|
| Umrah performers arriving from abroad, 2025 | 18.03 million | Confirmed (Saudi ministry figure, carried by several outlets) |
| Largest sources of Umrah visa arrivals, 2025 | Pakistan, Indonesia, Egypt | Reported (Saudi report) |
| Pakistani Umrah pilgrims per year | Between about 1.1 and 2.1 million, depending on the season quoted | Reported; sources conflict and several are undated |
| Umrah operators approved by Pakistan's religious affairs ministry | 113 (list of Sept 2025) | Reported |
| Operator counts for the UK, Indonesia, Malaysia | — | Not found |
| The official Nusuk app | Free, and required for permits | Reported |

Reading: the Pakistani operator list is short enough to contact every one of them. It is also small enough that Pakistan alone will not make this a large business; the growth path after Pakistan is the diaspora (UK, Gulf, North America) and then Indonesia and Malaysia.

## 4. Who else is doing this

| Product | What it is | Price | What it lacks compared with ours |
|---|---|---|---|
| **Nusuk** (Saudi government) | Permits and official services | Free | Not a group or trip tool. A complement: every pilgrim has it anyway. |
| **UmrahAi** | Guide with counters, map, AI assistant; groups by QR code with live locations, meeting point, group SOS; a panel for agencies with their logo | "Most of the app is free"; paid parts not stated | No trip plan, flights or documents seen. **The strongest overlap.** |
| **Umrah Family Tracker** | Location logs and SOS for families and agencies | In-app: family plans 7 to 24 USD (5 to 20 people); agency plans 35 to 135 USD (52 to 150 pilgrims) | Tracker only. No ratings yet, so demand is unproven. |
| **Yalla Hajji** (India) | Marketplace for packages, with tools for field agents: live map, SOS, group chat | Free to list; takes a commission on bookings | Built around booking through them; India only. |
| **Smart Umrah Platform** (Digiware, India) | Operator command centre and pilgrim app | "Request pricing"; early-access stage | Not generally available yet. |
| **The Traveller Umrah** (Maldives) | One operator's own branded app: bookings, documents, offline audio guides, "I am lost" button | Free to its customers | Proves operators want an app under their own name. Not for sale to others. |
| **Umrahsmart.my** (Malaysia) | Wearable GPS device plus app, with an agency package | Not stated | Needs hardware. |
| Free guide apps | Steps, duas, counters | Free | No group features. One review notes no complete Urdu guide app. |

All rows are **Reported** from each product's own page or store listing. "Lacks" means I did not see it on the pages read, not that it is certain to be absent.

What this tells us:
1. **The price anchor is about 0.60 to 0.90 USD per pilgrim for agencies and 1 to 1.80 USD per person for families**, per trip.
2. **Location and SOS alone are now a commodity.** Selling only that would be entering late.
3. **The open position** is the organiser's whole trip in one place: plan, flights that update themselves, documents, announcements, and safety, working offline, in Urdu. That is what the family web app already proved on a real trip.

## 5. Who would pay, and how the stores treat it

| Payer | How they would pay | Store rule | Label |
|---|---|---|---|
| **A family or friends group** | In-app purchase per trip | Apple guideline 3.1.1 requires in-app purchase to unlock features, and 3.1.3(c) says "Consumer, single user, or family sales must use in-app purchase". Apple keeps 15% under its Small Business Program. | Confirmed (guideline text); 15% Reported |
| **An operator** buying for its groups | Invoice and bank transfer, outside the app | Apple guideline 3.1.3(c) allows access to subscriptions bought elsewhere when the app is "only sold directly by you to organizations or groups for their employees or students". | Confirmed text, **uncertain fit**: pilgrims are an operator's customers, not employees. A mixed model (operators outside the app, families in-app) may be challenged in review. |
| **An operator wanting its own branded app** | A setup fee plus a yearly fee | Each branded app is its own store listing under the operator's account. | General knowledge |

Getting paid from Pakistan:
- **Bank transfer in rupees from Pakistani operators needs no payment company at all.** This is the simplest first revenue.
- **Stripe:** most sources say it does not open accounts for Pakistani businesses; one says it does. **Not confirmed** on Stripe's own page.
- **Merchant-of-record services** (they sell on your behalf and pay you out): Paddle lists Pakistan for sales; Polar lists Pakistan for payouts. Paddle payouts to Pakistan: **Not found**.
- **App Store and Play payouts to a Pakistani bank:** Play merchant accounts were opened to Pakistan in 2014 (old report). Current status for both stores: **Not confirmed**; must be checked before choosing in-app purchase.

## 6. What must change to go commercial

| Item | Today | Needed | Cost |
|---|---|---|---|
| Apple Developer Program | Not joined | App Store listing, push on iPhone (SOS and admin alerts), TestFlight for pilot users | 99 USD a year |
| Google Play Console | Not joined | Play listing. New personal accounts also need 12 testers for 14 days before going public. | About 25 USD once |
| Weather (Open-Meteo) | Free plan, non-commercial only | A paid plan or another source once the app earns | To be priced in the spec |
| Flight status (FlightAware free tier) | 500 lookups a month; commercial use not stated | Confirm terms; the next tier is 25 USD a month | 0 to 25 USD a month at first |
| Firebase free plan | No server code, no shared file storage | Likely the pay-as-you-go plan once documents are shared in groups | Small at pilot size; needs a card |
| Project rule "No paid services" | In `CLAUDE.md` | Rewritten to say what may be bought and when | — |
| Public repository | Everything visible, including this study and any pricing | Owner's choice: stay open, or go private (which also ends free build minutes) | See question 3 |
| Privacy and safety | Family use | A privacy policy, account deletion, clear wording that SOS is not an emergency service, and care with passport scans (UK and EU customers bring data-protection duties) | Time, not money |

Minimum cash to reach both stores: about 124 USD in the first year, plus a domain name.

## 7. Options

**A. Families first (consumer app, in-app purchase).** Free for one person; a group pays per trip.
- For: no selling; the store does the billing.
- Against: lowest price point, a free and richer competitor (UmrahAi) already courts this user, and store payouts to Pakistan are unconfirmed.

**B. Operators first (direct sale, bank transfer).** An operator pays per group or per pilgrim and hands the app to its travellers.
- For: one sale brings hundreds of users, payment is simple, the 113 Pakistani operators can each be contacted, Urdu is a real edge, and the operator's needs match what the family app already does.
- Against: it needs the owner to talk to operators; it needs an operator console; the store-rule fit is uncertain if families can also buy.

**C. Branded apps for single operators.** Build once, re-skin per operator for a fee.
- For: highest price per customer.
- Against: this is service work that does not scale for one person, and each listing must pass review.

## 8. Recommendation

**Option B, validated cheaply, with the family version free as the showcase.**

1. **Keep building the core now.** Accounts and groups (spec 002, already approved), then trip and documents, then the board and SOS, then locations. Every option needs all of it.
2. **Check one thing in spec 002 before coding:** an operator owns many groups at once. The approved design gives each account one group. It should be confirmed that the data layout can grow to "an organisation with many groups" without a rewrite.
3. **Validate before spending beyond the store fees.** Show the existing family web app to five Pakistani operators. The gate to continue toward a paid launch: two operators agree to run one real group on a pilot.
4. **Start at about 1 USD per pilgrim per trip**, in rupees by bank transfer, free for the pilot groups.
5. **Add family in-app purchase later**, only if payouts to Pakistan are confirmed and the review question in section 5 is settled.

Honest sizing, as an illustration and not a forecast: an operator sending 1,000 pilgrims a year at 1 USD each is 1,000 USD a year. Ten such operators is 10,000 USD. Reaching more than that means the diaspora and other countries.

Specs this would lead to, in order: 002 accounts and groups (approved) · trip and documents · board, alerts and SOS · locations · Urdu · operator console · store release and payments.

## 9. Risks

1. **A free competitor adds what we have.** UmrahAi already has groups, SOS and an agency panel. Mitigation: lead with the trip plan, flights, documents and Urdu; move quickly to a pilot.
2. **Selling to operators is slow and personal.** Mitigation: the two-pilot gate before further spend.
3. **Seasonality.** Demand peaks around Ramadan (roughly February to March 2027) and school holidays. A pilot must be ready before a peak to learn anything.
4. **Store review.** Background location and a mixed payment model both draw scrutiny.
5. **Trust and liability.** A missed SOS or a wrong flight status is serious once people pay. The design rules in `CLAUDE.md` already cover visibility of failed checks; a paid product also needs monitoring.
6. **Personal data.** Passport scans for strangers' groups are a much higher duty than for one family.
7. **Research gaps.** Operator counts outside Pakistan, competitor download numbers, store payouts to Pakistan and Stripe's status were not confirmed.

## 10. Open questions for the owner

1. **Spending:** may the "nothing paid" rule be lifted for the Apple programme (99 USD a year) and the Play Console (about 25 USD), and at what point: now, or after the two-pilot gate?
2. **Payer:** operators first (recommended), families first, or both from the start?
3. **Repository:** keep it public, or make it private now that pricing and strategy will live in it?
4. **Access to operators:** do you know any operator personally, for example the one who arranged your family's trip? Are you willing to do the five conversations?
5. **Receiving money:** as an individual or a registered business, and is rupee bank transfer acceptable for the first customers?
6. **First market:** Pakistan with Urdu and English (recommended), or English-only for the diaspora first?
7. **Build now:** shall spec 002 go ahead in parallel with the operator conversations, after the check in section 8, point 2?

## Sources

- Saudi 2025 arrivals: https://www.gdnonline.com/Details/1402486/195m-foreign-Hajj-pilgrims,-Umrah-performers-arrive-in-Saudi-in-2025 and https://www.tradearabia.com/News/466138/19.5m-foreign-Hajj-pilgrims-Umrah-performers-arrive-in-Saudi-in-2025/TTN
- Leading countries for Umrah visa arrivals, 2025: https://pep.gov.sa/en/news/1005
- Pakistani Umrah numbers (conflicting): https://www.trips.pk/news/how-many-pakistanis-perform-umrah-every-year and https://tribune.com.pk/story/1941058/1-1-million-pilgrims-pakistan-tops-countries-performing-umrah
- 113 approved Umrah operators: https://www.radio.gov.pk/16-09-2025/mora-releases-list-of-113-approved-umrah-tour-operators
- Nusuk requirement: https://halalbooking.com/en/umrah/plan/nusuk
- UmrahAi: https://umrahai.ai/en
- Umrah Family Tracker (prices): https://apps.apple.com/us/app/umrah-family-tracker/id6761077577
- Yalla Hajji: https://agent.yallahajji.com/
- Smart Umrah Platform: https://www.digiwareconnect.com/products/smart-umrah
- The Traveller Umrah: https://apps.apple.com/us/app/the-traveller-umrah/id6774572455
- Umrahsmart.my: https://umrahsmart.my/
- Urdu guide apps review: https://en.tohed.com/comparative-review-of-umrah-guide-apps-in-urdu-language/
- Apple App Review Guidelines (3.1.1, 3.1.3, 4.8): https://developer.apple.com/app-store/review/guidelines/
- Apple Small Business Program: https://developer.apple.com/app-store/small-business-program/
- Play testing requirement: https://support.google.com/googleplay/android-developer/answer/14151465?hl=en
- Stripe and Pakistan (conflicting): https://www.worldfirst.com/sasia/blog/business-banking-insights/stripe-guide-south-asia/ and https://learnwithhasan.com/payment-gateways/country/pakistan/
- Paddle supported countries: https://developer.paddle.com/concepts/sell/supported-countries-locales
- Polar payout countries: https://polar.sh/docs/merchant-of-record/supported-countries
- Free-plan limits already recorded in this repository: [docs/tech-stack.md](../../docs/tech-stack.md)
