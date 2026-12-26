#!/bin/bash
# Runs run.py with a hard time limit that really holds. (A perl alarm did not: run.py resets the
# process alarm for its own watchdog, so the old 42-minute stop never fired and GitHub's step limit
# cut the run off instead, losing its result: run 142, 26 Dec 2026, all 19 checks passed at 47 min.)
# usage: drive.sh SECONDS   exit 0 = all passed, 1 = a check failed, 2 = did not finish (froze or stopped)
LIMIT=${1:-3600}
python3 .github/lamp-ios/run.py & P=$!
( sleep "$LIMIT"; echo "hard stop: not finished after $LIMIT s"; pkill -9 -f safaridriver; kill -9 $P ) & W=$!
wait $P; RC=$?
kill $W 2>/dev/null; pkill -P $W 2>/dev/null
if ! grep -qE '^(ALL PASS|[0-9]+ FAILED)$' out/log.txt 2>/dev/null; then echo "the run did not finish"; exit 2; fi
if grep -q 'driver error' out/log.txt; then exit 2; fi
exit $RC
