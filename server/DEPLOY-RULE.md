# Server functions · how to change one safely (3266, 1 Dec 2026)

Every Supabase edge function the app uses has its source in this repo (`server/<name>/index.ts` or `server/<name>.ts`).
On 1 Dec, 30 functions that existed only on Supabase were copied here.

To change a function:
1. Edit its file here, compile-check it (`npx esbuild server/<name>/index.ts --format=esm --platform=neutral`), commit and push.
2. Deploy a one-line entry that imports the committed file at that commit:
   `import "https://raw.githubusercontent.com/lantaw3kapehan/cupofenglish/<commit>/server/<name>/index.ts";`
3. Note the previous commit in the entry's first line as the rollback.

Never deploy a placeholder or a hand-typed copy over a live function (1 Dec 12:55 coe-payedit was down ~15 s; 4 Nov coe-pay was overwritten).
Not copied (no caller in the app): coe-diag, coe-mail, coe-money, coe-shot-test, coe-stash, coe-student-stage, coe-tmp-pinfo, coe-today, coe-translate, coe-trq.
Before changing one of those, fetch its source from Supabase and save it here first.
