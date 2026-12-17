# President audit 17 Dec 2026 · P0 work on a review branch

Branch: `review/2026-12-17-president-audit` (not merged; `main` publishes the app on push, so nothing here is live).
Base: live build 3084 (`version.txt`). The audit was done on an earlier build; 3084 is what was tested here.
Boundaries kept: no production deploy, no database writes, no messages sent. The live database was only read (function definitions, the App health document, background-job timings, advisor list).

## P0-03 · Package numbers to check → wrong screen · FIXED ON BRANCH (3642)
**Reproduced** (build 3084, browser, synthetic data): `Finance › Sales` set `location.hash = '#payroll'`, so it always opened Payroll, whatever tab came before. `Packages` set `#active-students`, which the app folds into the plain Students list.
**Cause:** hard-coded destinations in script `b3447` (`ec3452`). It was not a saved-tab problem.
**Change:**
- `Review payment` opens Finance › Transactions with Sales only, the payment's month, and its reference searched.
  - If the reference is not in that month, it searches all months.
  - If it is not found at all, it shows Sales for that month and says so.
- `Compare packages` opens Package Check and outlines the matching row, or adds a note that the payment is not listed there.
- An item with a student code opens that student.
- Someone who moves on while Transactions loads is not pulled back.
- Nothing is saved by these buttons.

**Test:** `tools/test-deeplinks-3642.js` (added to `tools/check.js`).
- It covers 5 prior tabs, a not-found payment, a student item, moving on mid-load, Package Check, and the labels.
- It runs at 1280 px and 390 px.
- It fails on 3084 and passes on the branch. The full `tools/check.js` passes.

**Not verified:** which field of a real engine item holds the invoice number or payment date. The code tries `x.inv`, then the receipt name, and falls back gracefully. Retest with two real cases on a staging copy.

**Separate (not changed):** Overview's one unmatched payment and Package Check's four possible renewals are different checks. Merging them into one case with several reasons is a design change, listed under policy questions.

## P0-01 · President ↔ Operations chat · CAUSE FOUND, PARTLY ADDRESSED (3643)
**Cause** (deployed coe-chat v26 imports `server/coe-chat.ts`):
- Management accounts (CupOfEnglish, Celine) are deliberately left out of the Direct list (`skip` includes `mg`).
- Every `dm:<person>` thread is shared by all management (`members = [...mg, person]`).
- So no President–Operations thread exists to find. "Misty" matched because her teacher account is a teacher Direct chat.
- Find a person searched only the names of existing Direct chats.

**Branch change (client only):**
- Find a person also matches team and designation.
- A search with no match now explains that management has no private thread with each other.
- It also names the group the message box still sends to, which addresses the wrong-group risk.

**Not done (needs a server deploy and your decision):** a private pair thread (e.g. `mm:cupofenglish|celine`) visible only to those two, pinned on both homes. Also not done: Ask Operations / Request decision from records, task states, and delivery timing.

**Privacy note:** today every teacher's Direct chat with "Management" is read by both the President and Operations. That may be intended, but teachers may not know it.

## P0-02 · App health 3 of 47 · TRIAGED, NOTHING CHANGED
1. **"Database closed to the public · open: coe_pkg_restore_now_trg".**
   - PUBLIC has EXECUTE on a SECURITY DEFINER *trigger* function. Postgres will not run a trigger function outside a trigger, so no data is exposed.
   - The Supabase advisor flags the same item. There are no ERROR-level security findings.
   - A one-line revoke is prepared, not applied: `server/proposed/3644-revoke-trigger-fn-public.sql`.
2. **"Background jobs over 20 min in the last hour".**
   - In the last 2 hours, no single cron run took over 72 s (longest: `coe-uncounted-watch`), and none failed.
   - The warning probably counts total time, not one job, but the check's source was not found in this pass. Open item.
3. **"Pam screen loop (v3073)".**
   - Her app was on an older build (live is 3084).
   - 3639 (released today) makes loop reports name the real page watcher.
   - Next: read tonight's report before changing code.

**Also seen:** several `cls` loads hit the 10 s limit, and two `boot` loads took 16–18 s (14:12–14:18). These match 3640's "next" item (opening a student card).

## Coverage ledger
`review/coverage-ledger-2026-12-17.csv` has 485 rows (role × route × state × viewport). Only 4 rows have results; 481 are Untested.
- No Operations or teacher staging logins were available.
- No real iOS/Android devices were available.
- No write workflows were run.
- Rows are not counted as passed from clicks.

## Policy questions for Misty
1. Should a private President–Operations thread exist that future management members cannot read? Should teachers be told that their Direct chats are seen by all management?
2. Should "Review payment" / "Compare packages" be merged into one case with several reasons (payment date, old/new dates, lessons before/after)?
3. Should the trigger-function revoke be run (low risk)?
4. When this branch merges, `app.min.html`/`appm.html` must be rebuilt by the pre-commit hook (not installed in this session).

## Follow-up · Misty's decisions 17 Dec 14:35 ("yes" to all three)
- **Database fix applied (3644):** `revoke execute on coe_pkg_restore_now_trg from public, anon, authenticated` is live. It now reads `{postgres=X, service_role=X}`, and its trigger is unchanged. This clears the App health "Database open" item on its next run.
- **3645 · Private President–Operations chat (branch, not live):**
  - The server (`server/coe-chat.ts`) adds an `mm:<a>+<b>` thread that only those two management accounts can see.
  - Its lock-screen alert says only "New private message".
  - The app pins it at the top of Direct with a "Private" label, and Overview gets "Message Celine".
  - Every message box says who can read the chat. For teachers it reads: "Everyone in CupOfEnglish management can read it."
  - Release order: the server (coe-chat) first, then the app.
- **3646 · One case per payment (branch, not live):**
  - A payment flagged on Overview and in Package Check is now one case listing both reasons.
  - Package Check rows that Overview did not have are added, so the counts agree.
  - Labels read "Payment #1792 · Michael" instead of the file name.
  - Nothing is changed from Overview; units change only through Renew, which shows a preview first.
- **3642b:** real Overview items carry only the invoice file name (live item: PaymentConfirmation1792_Michael). "Review payment" now finds it as #1792 in its month.

## Released 17 Dec (Misty: "Release now")
- **Chat server:** coe-chat v27 was deployed at 14:50 (Supabase version 31). Its source is server/coe-chat.ts @ b6704d0, recorded in server/coe-chat-v27/.
  - Calls after the deploy answer 200.
  - The private thread `mm:celine+cupofenglish` was created in the live database by the first management chat open.
- **App:** build 3085 is on main (812780f, then version.txt in 1002a9c). app.min.html and appm.html were rebuilt.
  - The full tools/check.js passed. One earlier run failed the Overview side-column check once on timing, and it passed 3 of 3 when run alone.
  - Teachers pick up 3085 on their next open; there is no forced refresh.
- **Not checked from here:** the live site itself, because this session cannot reach app.cupofenglishatph.com.
- **Rollback:**
  - App: `git revert 1002a9c 812780f 5218960 b6704d0 72b306e 58bbb38` on main.
  - Chat server: redeploy v26 (import @ f0888282).
  - Database: `grant execute on function public.coe_pkg_restore_now_trg() to public`.

## Rollback
Each change is its own commit; `git revert <commit>` undoes it. No database or server change was made.
