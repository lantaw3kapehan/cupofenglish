#!/bin/sh
# Run before every push to main (23 Dec: 3134 was pushed with compact copies still on 3133; live for 3 minutes). Rebuilds the compact copies and stops if any version differs.
set -e; cd "$(dirname "$0")/.."; node tools/compact.js app.html app.min.html; cp app.min.html appm.html
v=$(grep -o 'COE_V = [0-9][0-9]*' app.html | head -1 | grep -o '[0-9]*$'); for f in app.min.html appm.html; do x=$(grep -o 'COE_V = [0-9][0-9]*' $f | head -1 | grep -o '[0-9]*$'); [ "$x" = "$v" ] || { echo "$f is $x, app.html is $v"; exit 1; }; done
[ "$(tr -d '[:space:]' < version.txt)" = "$v" ] || { echo "version.txt differs from $v"; exit 1; }
git add app.min.html appm.html; git diff --cached --quiet || { echo "Compact copies were out of date: commit them, then push"; exit 1; }; echo "ready to release $v"
