/* 3744 (Misty 22 Dec 12:39, Pam's Today "is this a bug"): "Class videos still missing" sat in a second white frame, and "· Teacher Trainer" began with a dot (3615 removed it only
   when the badge is the first thing in the line; an empty star badge came before it). Teachers' laptops. */
const fs = require('fs'), f = process.argv[2] || 'app.html'; let s = fs.readFileSync(f, 'utf8');
const a = '<style id="s3614">'; if(s.split(a).length !== 2) throw new Error('s3614');
s = s.replace(a, () => `<style id="s3744">/* 3744 */
body.role-t #v-today>#vlBox.sec:not(#q1):not(#q2),body.role-t #v-today>#vcBox.sec:not(#q1):not(#q2){background:none!important;border:0!important;box-shadow:none!important;padding:0!important}
@media(min-width:900px){body.role-t header #hRank>#txTrn:not(#q1)::before{content:none!important;display:none!important}}
</style>
` + a); fs.writeFileSync(f, s);
