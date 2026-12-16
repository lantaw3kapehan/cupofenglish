# 3633 · A renewal books the classes in the same save · 16 Dec 2026

Misty 13:16: "make booking happen instantly since we have to send these details right away to parents, make it centralized".

Before: set-aside classes (coe_classes_trim) came back only at the 10-minute job (coe-trim-restore), so Harry ST-2026-099's renewal at 13:08 showed 7 classes until 13:13.

Database (all applied as migrations):
1. `coe_cls_trim_restore_code(p_code)` — the same rules as coe_cls_trim_restore (incl. 3630 "schedule changed"), for one student.
2. Both restore functions: the "time taken" check only looks at classes from the day before (was every earlier class); the "new schedule booked" count uses the code index. Same answers.
3. Index `writes_tsetmeet_code` on writes (upper(args->>1)) where fn = 'tSetMeet'. The meeting-ID trigger (coe_meet_follows_teacher) on every class insert read all of writes per class: 1 s per class → 0.016 s. Harry's full booking: 31–55 s → 1.2 s. Every class add / move / book is faster.
4. Trigger `zz_coe_pkg_restore_now` on coe_packages (after insert, or update of enrolled / carry / gift / active / removed_at when they change): books that student's set-aside classes in the same save. Errors go to coe_trigger_errors and never stop the save. The 10-minute job stays as the safety net.

Test (rolled back): Harry's 66 restored classes put back aside → +0.5 lesson on his package → 7 → 74 classes booked in 1.23 s, in the same save.

Undo: `drop trigger zz_coe_pkg_restore_now on coe_packages;` (the index and the faster checks can stay).
