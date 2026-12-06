# Class tools test suites (3357)

Run from this folder with Python 3 + Playwright + Google Chrome. They serve the repo on 127.0.0.1:8765 with fake server replies (no real data).

| file | what it checks |
|---|---|
| run_qa.py | Speaking layout on laptop and full screen (183) |
| run_act.py | Speaking bar clicks and keys (30) |
| run_fix.py | Speaking fixes and fit (156) |
| run_notes.py | Teacher Notes in Free Talk / IELTS (28) |
| run_story.py | Story Time bar and pages (32) |
| rd_act.py | Books class bar, every button and key (48) |
| rd_ink.py | Books drawing on the ONE shared engine ui/ink.js (3404): every tool, shape, colour, keys, undo/redo, Hide, Clear, zoom, board pages, Copy page includes drawings, undo turns back the page, fold, reload, old saved drawings come back (110) |
| every.py | **every control on every class screen** is reachable (or offered by the bar) and safe to press (62) — proven to catch the 5 Dec Teacher Notes miss |
| g_act.py | Class Games bar: single game, Trial Kit, every button, 4 screen sizes (60) |
| q_act.py | After-Class Quiz bar: start and question screens, Copy, Full Screen, 3 sizes (24) |
| w_act.py | Writing correction class bar: Translate, Look up, Copy, Full Screen, leave, count, 3 sizes (39) |
| storyshots.py | renders every Story Time page to images for a look |

Run all before releasing a change to reader/, talk/, stories/, games/ or ui/. `node tools/check-bars.js` runs by itself on every commit.
