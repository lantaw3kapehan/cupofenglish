# Teacher portal audit 17 Dec 2026 · T01–T05 on a review branch

Branch: `review/2026-12-17-teacher-audit` (from main 3085). It is not merged and not released, as the brief asked.
Every finding was reproduced on build 3085 with a synthetic teacher before anything was changed. Each fix has a browser test in `tools/check.js`; every test fails on 3085 and passes on the branch.
Nothing was changed in the database, attendance, messages, access, contracts or pay.

| ID | Before (3085) | After (branch) | Test | Commit |
|---|---|---|---|---|
| T01 | 9 items in the phone bar; Story Time ended at x=391 on 320–390 px screens; Pay was 23 px wide | 5 equal places: Today, Schedule, Students, Messages, More. Messages = Notices + Team Chat with their own counts. More = Teach / My work / Help. The laptop side menu is unchanged | test-teacher-nav-3650.js (8 screen sizes) | fbd3e46 |
| T02 | A teal "Time in" button was enabled 45 min before the first class | "Opens 15:20 · Due 15:30 · First class 16:00". The button reads "Opens 15:20" until then; tapping it only explains, as before. "Open Time-in chat" shows after the time-in. The lateness rule is unchanged | test-timein-3651.js (four boundary times) | e191849 |
| T03 | Ending soon turned "All 29" into "All 3" and "later today 9" into 2, and hid "No class note yet". A search with no results hid every filter | Counts come from the whole roster. "Showing 3 of 29". A no-result search keeps every filter and offers "Show all". The menu badge reads "N reports to write" and opens that list | test-students-filters-3652.js | 8650771 |
| T04 | "Management" (which includes Operations) vs "Management only" | "Operations + Management" / "Management only", and the Send button names who gets it. Server checked 17 Dec: "Management only" goes to the President, and Operations' lists leave it out | test-teacher-msgs-3653.js | 18419ba |
| T05 | Needs you 18, badge 10, All 47, with no units | "Needs you · 3 conversations · 2 unread messages · 2 awaiting your acknowledgement". The badge reads "N unread messages" | test-teacher-msgs-3653.js | 18419ba |

**Known flake:** `test-ov-side.js` ("changes at rest") fails in 2 of 4 runs on main 3085 as well. It is timing, not these changes; every other check passes.

## Not done or not verified
- **T02:** header, class detail, Activity log and Monitor do not yet read one shared time-in state. Not tested: clock skew, cancelled or rescheduled first class, leave, offline retry, duplicate taps.
- **T01:** large text, open keyboard, safe area and installed iOS/Android not tested on real phones.
- **T04:** a dedicated Operations-only option needs a policy decision. Not built: "Tell Ops" from a record, offline resend, and the two-second delivery measurement.
- **T05:** Today's "Needs You" is not yet labelled, and there is no single shared count source yet.
- **T06–T26:** untested; listed in `review/teacher-coverage-2026-12-17.csv`.

## Decisions needed
1. **T10:** is Talk of the Day a separate warm-up (3–5 min), or does the 2–3 minute free-talk cap apply?
2. **T04:** should teachers have an "Operations only" option?
3. **Release:** the five-place phone bar is a new teacher-facing layout, so it needs your look at the mock first. Your earlier rule was also that teacher changes go out together.

## Rollback
`git revert` the commit for each item; nothing else changed.

## Released 17 Dec 16:20 (Misty 15:49: "okay go ahead"; T10 = 2–3 min; Operations only = yes)
- **App 3086** on main (a5fc5d5) includes T01–T05, 3655 "Operations only" and T10. Teachers pick it up on their next open; there is no forced refresh.
- **T10:** Talk of the Day now says "first 2–3 minutes" (the free-talk limit) on Today, the Talk page and the Talk library. The Guides pictures were not changed.
- **3655 · Operations only:**
  - The teacher's new message has a third choice, "Operations only", and its Send button reads "Send to Operations only".
  - Database (migration p3655): writes_msgs maps 'ops' to Operations, true to President, and anything else to Management. coe_teacher_waiting now says who each conversation was for. coe_ops_queue never lists "Management only" messages; before this, Celine's Ops Desk could show their first 140 characters.
  - The old definitions are saved in archive.fn_backup_3655.
  - It was checked live in a rolled-back transaction, and no test rows were left.
  - coe v77 keeps "Operations only" out of the President's Notices. coe-ops v42 keeps it out of the President's view of Operations. Calls after the deploys answer 200.
- **Rollback:**
  - App: `git revert a5fc5d5`, plus the teacher commits if needed.
  - Server: redeploy coe v76 (8455f510) and coe-ops v41 (d8db39d1).
  - Database: run each definition in archive.fn_backup_3655.
- **Note:** Monitor still logs that a teacher sent a message (the "Message" activity), without the text.
