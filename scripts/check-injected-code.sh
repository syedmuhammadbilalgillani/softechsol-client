#!/usr/bin/env bash
# Tripwire for the code injection found in this repo (payload hidden after hundreds of spaces
# in config files, plus "node init &&" added to package.json scripts).
# It catches that known pattern only. It is NOT a malware scanner.
set -euo pipefail

bad=0

while IFS= read -r file; do
  [ -f "$file" ] || continue
  if awk 'length($0) > 2000 { found = 1 } END { exit !found }' "$file"; then
    echo "BLOCKED: suspiciously long line in $file"
    bad=1
  fi
done < <(git ls-files '*.js' '*.mjs' '*.cjs' '*.ts' 'init' ':!*.min.js')

if grep -Eq '"(dev|build|start|postinstall|prepare)"[[:space:]]*:[[:space:]]*"node init' package.json; then
  echo "BLOCKED: package.json runs the injected 'init' file"
  bad=1
fi

if [ "$bad" -ne 0 ]; then
  echo "Do not build or deploy this commit."
  exit 1
fi
echo "No known injection pattern found."
