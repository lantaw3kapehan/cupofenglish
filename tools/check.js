// Checks that every inline <script> in app.html is valid JavaScript, then writes version.txt.
const fs = require('fs'), vm = require('vm');
const file = process.argv[2], s = fs.readFileSync(file, 'utf8');
if (s.indexOf('COE_API') < 0 || s.length < 200000) { console.error('app.html looks incomplete'); process.exit(1); }
const re = /<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/g; let m, n = 0, bad = 0;
while ((m = re.exec(s))) { n++; try { new vm.Script(m[1], { filename: 'script-' + n + '.js' }); } catch (e) { bad++; console.error('Script ' + n + ': ' + e.message); } }
if (bad) process.exit(1);
// 1540 · the renewal rules (server/RULES-renewals.md) are tested on every release: a change that breaks one fails here
Promise.resolve(require('./renewal-suite.js')(file)).then((failed) => {   // 1546: the suite also runs async portal-hold cases
  if (failed) { console.error('Renewal test suite failed · see above'); process.exit(1); }
  if (require('./test-profit-label.js')(file)) { console.error('Profit label checks failed · see above'); process.exit(1); }   // 1995
  return Promise.resolve(require('./test-weekly-same-id.js')(file)).then(async (wk) => {   // 2052: an "I'm in" only on its own day (10 Nov, Jimmy)
    if (wk) { console.error('Weekly class check failed · an "I\'m in" shows on another day · see above'); process.exit(1); }
    if (require('./test-reason-who.js')(file)) { console.error('Reason check failed · see above'); process.exit(1); }   // 3565
    if (require('./test-pos-other-3620.js')(file)) { console.error('Other-book check failed · see above'); process.exit(1); }   // 3620
    if (require('./test-chat-find-3643.js')(file)) { console.error('Team Chat person search check failed · see above'); process.exit(1); }   // 3643
    if (await require('./test-net-strip.js')()) { console.error('Connection strip check failed · see above'); process.exit(1); }   // 3566
    if (await require('./test-ink-stays.js')()) { console.error('Drawings-stay check failed · see above'); process.exit(1); }   // 3567
    if (await require('./test-box-forget.js')(file)) { console.error('Box memory check failed · see above'); process.exit(1); }   // 3569
    if (require('./test-desk-clear.js')(file)) { console.error('Desk all-clear check failed · see above'); process.exit(1); }   // 3571
    if (require('./test-today-calm-3590.js')(file)) { console.error('Today calm check failed · see above'); process.exit(1); }   // 3590
    if (require('./test-quiet-3592.js')(file)) { console.error('Quiet setters check failed · see above'); process.exit(1); }   // 3592
    if (require('./test-teacher-3596.js')(file)) { console.error('Teacher 3596 check failed · see above'); process.exit(1); }   // 3596
    { const t3597 = require('./test-teacher-3597.js'); if (t3597(file) || t3597.winWork(file)) { console.error('Teacher 3597 check failed · see above'); process.exit(1); } }   // 3597 (Misty 14 Dec: "add the 3597 and 3599 tests to the checks")
    if (require('./test-quicknote-3599.js')(file)) { console.error('Quick note check failed · see above'); process.exit(1); }   // 3599
    if (require('./test-stall-3593.js')(file)) { console.error('Stall check failed · see above'); process.exit(1); }   // 3593
    if (require('./test-monitor-clean.js')(file)) { console.error('Monitor check failed · see above'); process.exit(1); }   // 3576
    if (require('./test-monitor-summary.js')(file)) { console.error('Monitor summary check failed · see above'); process.exit(1); }   // 3577
    if (require('./test-one-engine-3578.js')(file)) { console.error('One-engine check failed · see above'); process.exit(1); }   // 3578
    if (await require('./test-teacher-fast-open.js')(file)) { console.error('Teacher fast-open check failed · see above'); process.exit(1); }   // 3563
    if (await require('./test-ov-side.js')(file)) { console.error('Overview side column check failed · see above'); process.exit(1); }   // 3564
    if (await require('./test-deeplinks-3642.js')(file)) { console.error('Package numbers deep link check failed · see above'); process.exit(1); }   // 3642
    if (await require('./test-onecase-3646.js')(file)) { console.error('One case per payment check failed · see above'); process.exit(1); }   // 3646
    if (await require('./test-teacher-nav-3650.js')(file)) { console.error('Teacher phone bar check failed · see above'); process.exit(1); }   // 3650
    if (await require('./test-timein-3651.js')(file)) { console.error('Time-in window check failed · see above'); process.exit(1); }   // 3651
    if (await require('./test-students-filters-3652.js')(file)) { console.error('My students filter check failed · see above'); process.exit(1); }   // 3652
    if (await require('./test-teacher-msgs-3653.js')(file)) { console.error('Teacher messages check failed · see above'); process.exit(1); }   // 3653–3654
    if (await require('./test-ask-ops-3656.js')(file)) { console.error('Ask Operations check failed · see above'); process.exit(1); }   // 3656
    if (await require('./test-account-copies-3658.js')(file)) { console.error('Account copies check failed · see above'); process.exit(1); }   // 3658
    if (await require('./test-class-note-3659.js')(file)) { console.error('Class note check failed · see above'); process.exit(1); }   // 3659
    if (await require('./test-two-packages-3661.js')(file)) { console.error('Two packages check failed · see above'); process.exit(1); }   // 3661
    if (await require('./test-swr-same-3662.js')(file)) { console.error('Same-answer check failed · see above'); process.exit(1); }   // 3662
    if (await require('./test-teacher-audit-3665.js')(file)) { console.error('Teacher audit batch 2 check failed · see above'); process.exit(1); }   // 3665–3668
    if (await require('./test-hw-url-3669.js')(file)) { console.error('Homework address / games check failed · see above'); process.exit(1); }   // 3669–3670
    if (await require('./test-more-3676.js')(file)) { console.error('More menu check failed · see above'); process.exit(1); }   // 3676
    if (await require('./test-timein-header-3679.js')(file)) { console.error('Header time-in check failed · see above'); process.exit(1); }   // 3679
    if (await require('./test-todo-3694.js')(file)) { console.error('To do check failed · see above'); process.exit(1); }   // 3694–3696
    if (await require('./test-ops-home-3697.js')(file)) { console.error('Operations Overview check failed · see above'); process.exit(1); }   // 3697 Celine freeze
    if (await require('./test-src-3698.js')(file)) { console.error('Source names check failed · see above'); process.exit(1); }   // 3698
    if (await require('./test-dlg-3699.js')(file)) { console.error('Question box check failed · see above'); process.exit(1); }   // 3699
    if (await require('./test-paychip-3701.js')(file)) { console.error('Pay chip check failed · see above'); process.exit(1); }   // 3701
    if (await require('./test-payest-3702.js')(file)) { console.error('Pay estimate check failed · see above'); process.exit(1); }   // 3702
    if (await require('./test-copy-3707.js')(file)) { console.error('Saved-copy check failed · see above'); process.exit(1); }   // 3707
    if (await require('./test-held-3708.js')(file)) { console.error('On-hold check failed · see above'); process.exit(1); }   // 3708
    if (await require('./test-lfwarn-3709.js')(file)) { console.error('Month-fix warning check failed · see above'); process.exit(1); }   // 3709
    if (await require('./test-leftfix-3710.js')(file)) { console.error('Left-fix check failed · see above'); process.exit(1); }   // 3710
    if (await require('./test-credit-3713.js')(file)) { console.error('Credit line check failed · see above'); process.exit(1); }   // 3713
    if (await require('./test-renewwait-3715.js')(file)) { console.error('Renewal wait check failed · see above'); process.exit(1); }   // 3715
    if (await require('./test-pkpick-3716.js')(file)) { console.error('Package picker check failed · see above'); process.exit(1); }   // 3716
    if (await require('./test-ownpkg-3718.js')(file)) { console.error('Own package check failed · see above'); process.exit(1); }   // 3718
    if (await require('./test-twopkg-3719.js')(file)) { console.error('Two packages check failed · see above'); process.exit(1); }   // 3719
    if (await require('./test-mgmtfix-3720.js')(file)) { console.error('Management fixes check failed · see above'); process.exit(1); }   // 3720–3723
    if (await require('./test-pkcok-3724.js')(file)) { console.error('Package check OK check failed · see above'); process.exit(1); }   // 3724
    if (await require('./test-teachver-3725.js')(file)) { console.error('Teacher version check failed · see above'); process.exit(1); }   // 3725
    if (await require('./test-pin-3728.js')(file)) { console.error('Pinned colour check failed · see above'); process.exit(1); }   // 3728
    if (await require('./test-rcreads-3729.js')(file)) { console.error('Read memory check failed · see above'); process.exit(1); }   // 3729
    if (await require('./test-late-cancel-3733.js')(file)) { console.error('Late cancellation check failed · see above'); process.exit(1); }   // 3733
    if (!process.env.GITHUB_ACTIONS && require('./test-applied-list-3734.js')()) { console.error('Change list check failed · see above'); process.exit(1); }   // 3734
    if (await require('./test-my13-3735.js')(file)) { console.error('My 13th month check failed · see above'); process.exit(1); }   // 3735
    if (await require('./test-mypay-lines-3736.js')(file)) { console.error('My pay lines check failed · see above'); process.exit(1); }   // 3736
    if (await require('./test-sub-row-3737.js')(file)) { console.error('Substitute row check failed · see above'); process.exit(1); }   // 3737
    if (await require('./test-face-3786.js')(file)) { console.error('Lesson Summary design check failed · see above'); process.exit(1); }   // 3786
    if (await require('./test-class-picture-3787.js')(file)) { console.error('Class picture check failed · see above'); process.exit(1); }   // 3787
    if (await require('./test-valid-3790.js')(file)) { console.error('Valid until check failed · see above'); process.exit(1); }   // 3790
    if (await require('./test-class-windows-3791.js')(file)) { console.error('Class windows check failed · see above'); process.exit(1); }   // 3791
    if (await require('./test-valid-slots-3792.js')(file)) { console.error('Validity page and open slots check failed · see above'); process.exit(1); }   // 3792
    if (await require('./test-todo-lines-3793.js')(file)) { console.error('To Do lines check failed · see above'); process.exit(1); }   // 3793
    if (await require('./test-todo-next-3816.js')(file)) { console.error('To Do next steps check failed · see above'); process.exit(1); }   // 3816
    if (await require('./test-training-video-3825.js')(file)) { console.error('Training video check failed · see above'); process.exit(1); }   // 3825
    if (await require('./test-sessions-3794.js')(file)) { console.error('Interviews check failed · see above'); process.exit(1); }   // 3794
    if (await require('./test-interview-board-3795.js')()) { console.error('Interview board check failed · see above'); process.exit(1); }   // 3795
    if (await require('./test-teacher-3800.js')(file)) { console.error('Teacher screens check failed · see above'); process.exit(1); }   // 3800
    if (await require('./test-teacher-notices-3801.js')(file)) { console.error('Teacher notices check failed · see above'); process.exit(1); }   // 3801
    if (await require('./test-teacher-pay-3802.js')(file)) { console.error('Teacher pay check failed · see above'); process.exit(1); }   // 3802
    if (await require('./test-teacher-growth-3804.js')(file)) { console.error('Teacher growth check failed · see above'); process.exit(1); }   // 3804
    if (await require('./test-cuppy-loop-3805.js')(file)) { console.error('Cuppy loop check failed · see above'); process.exit(1); }   // 3805
    if (await require('./test-teacher-still-3806.js')(file)) { console.error('Teacher stillness check failed · see above'); process.exit(1); }   // 3806
    if (await require('./test-teacher-windows-3808.js')(file)) { console.error('Teacher windows check failed · see above'); process.exit(1); }   // 3808
    if (await require('./test-teacher-trainings-contract-3809.js')(file)) { console.error('Teacher trainings check failed · see above'); process.exit(1); }   // 3809
    if (await require('./test-teacher-activity-books-chat-3810.js')(file)) { console.error('Teacher activity check failed · see above'); process.exit(1); }   // 3810
    if (await require('./test-one-clock-3811.js')(file)) { console.error('Class clock check failed · see above'); process.exit(1); }   // 3811
    if (await require('./test-saved-copy-3812.js')(file)) { console.error('Saved copy check failed · see above'); process.exit(1); }   // 3812
    if (await require('./test-lists-3814.js')(file)) { console.error('Speaking, Games, Story Time, Guides check failed · see above'); process.exit(1); }   // 3814
    if (await require('./test-enquiry-still-3738.js')(file)) { console.error('Enquiries still check failed · see above'); process.exit(1); }   // 3738
    if (await require('./test-one-state-3739.js')(file)) { console.error('One state check failed · see above'); process.exit(1); }   // 3739
    if (await require('./test-bookpick-3740.js')(file)) { console.error('Book list check failed · see above'); process.exit(1); }   // 3740
    if (await require('./test-coursebook-3741.js')(file)) { console.error('Coursebook check failed · see above'); process.exit(1); }   // 3741
    if (await require('./test-button-words-3742.js')(file)) { console.error('Button words check failed · see above'); process.exit(1); }   // 3742
    if (await require('./test-no-loop-3743.js')(file)) { console.error('Restart loop check failed · see above'); process.exit(1); }   // 3743
    if (await require('./test-adult-card-3745.js')(file)) { console.error('Adult card check failed · see above'); process.exit(1); }   // 3745
    if (await require('./test-reader-clear-3746.js')()) { console.error('Reader pages check failed · see above'); process.exit(1); }   // 3746
    if (await require('./test-office-chip-3747.js')(file)) { console.error('Time-in chip check failed · see above'); process.exit(1); }   // 3747
    if (await require('./test-student-screen-3750.js')(file)) { console.error('Student screen check failed · see above'); process.exit(1); }   // 3750
    if (await require('./test-book-covers-3751.js')(file)) { console.error('Course Books check failed · see above'); process.exit(1); }   // 3751
    if (await require('./test-teacher-week-3752.js')(file)) { console.error('Teacher week check failed · see above'); process.exit(1); }   // 3752
    if (await require('./test-compensation-3753.js')(file)) { console.error('Compensation check failed · see above'); process.exit(1); }   // 3753
    if (await require('./test-shared-total-3755.js')(file)) { console.error('Shared total check failed · see above'); process.exit(1); }   // 3755
    if (await require('./test-saved-box-3756.js')(file)) { console.error('Saved box check failed · see above'); process.exit(1); }   // 3756
    if (await require('./test-check-waits-3759.js')(file)) { console.error('Check waits test failed · see above'); process.exit(1); }   // 3759
    if (await require('./test-open-fast-3761.js')(file)) { console.error('Fast opening check failed · see above'); process.exit(1); }   // 3761
    if (await require('./test-desk-3762.js')(file)) { console.error('New Overview and To Do check failed · see above'); process.exit(1); }   // 3762
    if (await require('./test-closed-rest-3765.js')(file)) { console.error('Closed screens check failed · see above'); process.exit(1); }   // 3765
    if (await require('./test-day-3764.js')(file)) { console.error('New Schedule, Monitor and Deadlines check failed · see above'); process.exit(1); }   // 3764
    if (await require('./test-students-3767.js')(file)) { console.error('New Students check failed · see above'); process.exit(1); }   // 3767
    if (await require('./test-trials-3771.js')(file)) { console.error('Trials check failed · see above'); process.exit(1); }   // 3771
    if (await require('./test-teachers-3773.js')(file)) { console.error('Teachers check failed · see above'); process.exit(1); }   // 3773
    if (await require('./test-notices-3774.js')(file)) { console.error('Notices check failed · see above'); process.exit(1); }   // 3774
    if (await require('./test-one-3775.js')(file)) { console.error('One page check failed · see above'); process.exit(1); }   // 3775
    if (await require('./test-two-packages-3776.js')(file)) { console.error('Two packages check failed · see above'); process.exit(1); }   // 3776
    if (await require('./test-last-3781.js')(file)) { console.error('Last screens check failed · see above'); process.exit(1); }   // 3781-3784
    if (await require('./test-finance-3779.js')(file)) { console.error('Finance check failed · see above'); process.exit(1); }   // 3779
    if (await require('./test-windows-3817.js')(file)) { console.error('Management windows check failed · see above'); process.exit(1); }   // 3817
    if (await require('./test-celebrate-3780.js')(file)) { console.error('Celebrate check failed · see above'); process.exit(1); }   // 3780
    if (await require('./test-portal-summary-3844.js')(file)) { console.error('Portal summary check failed · see above'); process.exit(1); }   // 3844
    if (await require('./test-tools-open-3838.js')(file)) { console.error('Tools open check failed · see above'); process.exit(1); }   // 3838
    if (await require('./test-open-saved-first-3850.js')()) { console.error('Opening check failed · see above'); process.exit(1); }   // 3850
    if (await require('./test-save-bar-3853.js')(file)) { console.error('Save bar check failed · see above'); process.exit(1); }   // 3853
    if (await require('./test-cert-sent-3834.js')(file)) { console.error('Certificate check failed · see above'); process.exit(1); }   // 3834
    if (await require('./test-mock-3777.js')(file)) { console.error('Mock class check failed · see above'); process.exit(1); }   // 3777
    if (await require('./test-address-3771.js')(file)) { console.error('Address check failed · see above'); process.exit(1); }   // 3771
    if (await require('./test-tnote.js')(file)) { console.error('For the teacher check failed · see above'); process.exit(1); }   // 3562
    if (await require('./test-repeat-every.js')(file)) { console.error('Repeat-every check failed · see above'); process.exit(1); }   // 3561
    if (await require('./test-db-twice.js')(file)) { console.error('Database-twice check failed · see above'); process.exit(1); }   // 3559
    if (await require('./test-google-off-fast.js')(file)) { console.error('Google-off speed check failed · see above'); process.exit(1); }   // 3558
    if (await require('./test-visit-save.js')(file)) { console.error('Class visit save check failed · see above'); process.exit(1); }   // 3557
    if (await require('./test-class-pin.js')(file)) { console.error('Class pin check failed · see above'); process.exit(1); }   // 3553
    if (await require('./test-proof-week.js')(file)) { console.error('Class picture week check failed · see above'); process.exit(1); }   // 3552
    if (await require('./test-nav-mark.js')(file)) { console.error('Phone tab mark check failed · see above'); process.exit(1); }   // 3551
    if (require('./test-no-hover-move.js')(file)) { console.error('Hover check failed · see above'); process.exit(1); }   // 3387
    try { require('child_process').execFileSync('node', [require('path').join(__dirname, 'check-pictext.js')], { stdio: 'inherit' }); } catch (e) { process.exit(1); }   // 3406: one picture text engine
    try { require('child_process').execFileSync('python3', [require('path').join(__dirname, 'qa', 'run_layout.py')], { stdio: ['ignore', 'pipe', 'inherit'], timeout: 900000 }); console.log('Layout check OK · every class screen, 3 laptop sizes, top and end of page'); } catch (e) { console.error(String(e.stdout || '')); console.error('Layout check FAILED · see above (ui/layoutcheck.js)'); process.exit(1); }   // 3408: one layout check
    if (require('./test-no-repeats.js')(file)) { console.error('No-repeats check failed · a removed repeat came back · see above'); process.exit(1); }   // 2055
    return require('./test-arrangers.js')(file);   // 2025: no screen may keep rearranging itself (9 Nov freeze)
  });
}).then((loop) => {
  if (loop) { console.error('Loop check failed · a screen keeps rearranging itself · see above'); process.exit(1); }
  return require('./test-today-still.js')(file);   // 3538: an open class row on Today never empties or folds by itself
}).then((still) => {
  if (still) { console.error('Today-still check failed · an open class row emptied or folded by itself · see above'); process.exit(1); }
  return require('./test-todo-still.js')(file);   // 3544: To do rows and lanes never move by themselves
}).then((still2) => {
  if (still2) { console.error('To do-still check failed · rows moved by themselves · see above'); process.exit(1); }
  const v = (s.match(/const COE_V = (\d+);/) || [])[1];
  if (!v) { console.error('COE_V not found'); process.exit(1); }
  fs.writeFileSync('version.txt', v + '\n');
  console.log('OK · ' + n + ' scripts checked · version ' + v);
}, (e) => { console.error('Renewal test suite crashed: ' + (e && e.message)); process.exit(1); });
