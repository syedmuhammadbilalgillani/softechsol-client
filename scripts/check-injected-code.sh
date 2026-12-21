#!/usr/bin/env bash
# Tripwire for the code injection found in this repo (payload hidden after hundreds of spaces
# in config files, plus "node init &&" added to package.json scripts).
# It catches that known pattern only. It is NOT a malware scanner.
set -euo pipefail

cd "$(git rev-parse --show-toplevel)"
export LC_ALL=C
bad=0
files=$(mktemp)
trap 'rm -f -- "$files"' EXIT
git ls-files -z -- '*.js' '*.mjs' '*.cjs' '*.ts' '*.tsx' '*.jsx' '*.cts' '*.mts' 'package.json' ':!*.min.js' > "$files"

for file in init init.js init.cjs init.mjs .npm-ws* .node_modules/.npm-ws*; do
  if [[ -e "$file" || -L "$file" ]]; then
    echo "BLOCKED: unexpected startup artifact $file"
    bad=1
  fi
done

while IFS= read -r -d '' file; do
  if [[ ! -f "$file" || -L "$file" ]]; then
    echo "BLOCKED: missing or linked source $file"
    bad=1
    continue
  fi
  if ! awk '
    index($0, sprintf("%150s", "")) || /[.]npm-ws/ { bad=1 }
    FILENAME ~ /package[.]json$/ && /node[[:space:]]+([.][/])?init([.][cm]?js)?([^[:alnum:]_-]|$)/ { bad=1 }
    FILENAME ~ /[.][cm]?[jt]s$/ && length($0) > 2000 { bad=1 }
    END { if (bad) exit 1 }
  ' "./$file"; then
    echo "BLOCKED: check $file for injection or read errors"
    bad=1
  fi
done < "$files"

if [ "$bad" -ne 0 ]; then
  echo "Do not build or deploy this commit."
  exit 1
fi
echo "No known injection pattern found."
