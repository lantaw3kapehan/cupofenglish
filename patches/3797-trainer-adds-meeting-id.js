/* 3797 (Misty 25 Dec 01:22, "The MEETING ID, the trainer adds it on their schedule"): the one who leads an interview, training or coaching adds the meeting ID on her own Today or Schedule (list and week), as for a class. Needs coe-session v4 (op meet). */
const fs = require('fs'), f = process.argv[2] || 'app.html'; let s = fs.readFileSync(f, 'utf8');
const all = (a, b, k) => { const n = s.split(a).length - 1; if(n !== (k || 1)) throw new Error(n + ' matches for: ' + a.slice(0, 120)); s = s.split(a).join(b); };
all("  function dayR(x){ const h = rowT(x),", `  const canId = x => x.status === 'scheduled' && en(x) > Date.now() && low(x.teacher) === low(who());
  window.sesMeet3797 = k => { const x = L.find(q => q.k === k); if(!x) return; openSheet('<div class="sf94"><h1>Meeting ID</h1><p class="m94">' + E(ttl(x) + ', ' + dS(dOf(x.start)) + ', ' + HM(x.start)) + '</p><label for="mt97">VooV Meeting ID</label><input id="mt97" class="in-t" inputmode="numeric" autocomplete="off" maxlength="20" placeholder="123 456 789" value="' + E(code(x.meet)) + '"><div class="ft91"><button type="button" class="btn teal" id="mg97" style="width:100%">Save Meeting ID</button></div></div>'); pad(); M97 = k; setTimeout(() => { const i = g('mt97'); if(i) i.focus(); }, 250); }; let M97 = '';
  const go97 = async () => { const b = g('mg97'), v = ((g('mt97') || {}).value || '').replace(/\\D/g, ''); if(!b || b.disabled) return; if(v.length < 9 || v.length > 12) return toast('A meeting ID has 9 to 12 digits.'); b.disabled = true; b.textContent = 'Saving…'; try{ ok(await post('meet', { k: M97, meet: v })); closeSheet(); toast('Meeting ID saved.'); await load(1); }catch(e){ const c = g('mg97'); if(c){ c.disabled = false; c.textContent = 'Save Meeting ID'; } bad(e); } };
  document.addEventListener('click', e => { if(e.target.closest && e.target.closest('#mg97')) go97(); }); document.addEventListener('keydown', e => { if(e.key === 'Enter' && e.target && e.target.id === 'mt97') go97(); });
  function dayR(x){ const h = rowT(x),`);
all("window.sess3794 = { mineOn:", "window.sess3794 = { canId: x => canId(x), mineOn:");
all("if(iv){ if((x.prev || []).length) b.push(B('Last Report', 'last'));", "if(canId(x)) b.push(x.meet ? B('Change ID', 'meet') : B('Add Meeting ID', 'meet', 'teal')); if(iv){ if((x.prev || []).length) b.push(B('Last Report', 'last'));");
all("if(a === 'last') return last96(x);", "if(a === 'last') return last96(x); if(a === 'meet') return sesMeet3797(x.k);");
all("!x.meet && !over ? 'Meeting ID follows'", "!x.meet && !over && !lead ? 'Meeting ID follows'"); all("!x.meet && !over ? ', Meeting ID follows'", "!x.meet && !over && !lead ? ', Meeting ID follows'");
/* management: who adds it */
all("'<span class=\"am\">Not added yet</span>'", "'<span class=\"am\">' + E(nm(x.teacher)) + ' adds it on her Schedule</span>'");
all("autocomplete=\"off\" placeholder=\"Can be added later\" value=\"' + E(code(F.meet)", "autocomplete=\"off\" placeholder=\"The teacher adds it\" value=\"' + E(code(F.meet)");
/* week calendar: tap the block, + ID as on a class */
all("const ok = teach && e.code && !e.cancelled && new Date(e.end || e.start) > nowT && typeof window.m38Sheet === 'function', mt = e.meet ||", "const s97 = e.s95 && sess3794.canId(e.s95), ok = s97 || teach && e.code && !e.cancelled && new Date(e.end || e.start) > nowT && typeof window.m38Sheet === 'function', mt = e.s95 ? e.s95.meet : e.meet ||");
all("onclick=\"m38Sheet(\\'' + E(e.code) + '\\')\" onkeydown", "onclick=\"' + (s97 ? 'sesMeet3797(\\'' + E(e.s95.k) : 'm38Sheet(\\'' + E(e.code)) + '\\')\" onkeydown");
fs.writeFileSync(f, s);
