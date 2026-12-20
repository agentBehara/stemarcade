#!/bin/bash
# Simple release (rebuilt Dec 2026): bump VERSION + sw.js cache name, commit, tag, zip the website from HEAD.
# Usage: tools/release.sh 1.98.8 "title"   (changelog lines in /tmp/cl.txt are appended to CHANGELOG.md)
set -e; V=$1; T=$2; cd "$(dirname "$0")/.."
echo "$V" > VERSION
sed -i "s/VERSION='pa-[0-9.]*'/VERSION='pa-$V'/" website/sw.js
[ -f /tmp/cl.txt ] && { printf "\n## v%s — %s\n" "$V" "$T" >> CHANGELOG.md; cat /tmp/cl.txt >> CHANGELOG.md; }
git add VERSION CHANGELOG.md website/sw.js; git commit -qm "v$V: $T"; git tag -f "v$V" >/dev/null
mkdir -p /home/claude/out; rm -f /home/claude/out/stemarcade-$V-website-update.zip
git archive --format=zip -o /home/claude/out/stemarcade-$V-website-update.zip HEAD:website -- ':!classroom-config.js' ':!.firebaserc'
git bundle create /home/claude/out/stemarcade-v$V.bundle --all >/dev/null 2>&1
ls -la /home/claude/out | tail -3
