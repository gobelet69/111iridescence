#!/bin/bash
set -euo pipefail

if [[ $# != 3 ]]; then
  echo "Usage: $0 reader-repo quickpad-repo output-directory" >&2
  exit 2
fi

tools=$(cd "$(dirname "$0")" && pwd)
reader=$(cd "$1" && pwd)
quickpad=$(cd "$2" && pwd)
mkdir -p "$3"
output=$(cd "$3" && pwd)
scratch=$(mktemp -d /tmp/iridescence-product-captures.XXXXXX)
trap 'rm -rf "$scratch"' EXIT
mkdir -p "$scratch/"{reader,quickpad,home,cache} "$output/"{reader,quickpad}
fixtures="$scratch/fixtures"
mkdir -p "$fixtures"
cp "$tools"/fixtures/* "$fixtures"
swift "$tools/ReaderFixtures.swift" "$fixtures"
cp -R "$quickpad/Sources/QuickPad" "$scratch/quickpad/source"
cp "$tools/QuickPad.swift" "$scratch/quickpad/main.swift"
cp "$tools/Reader.swift" "$scratch/reader/main.swift"

# Keep recovery copies away from any installed copy of QuickPad.
sed -i '' "s@FileManager.default.urls(for: .applicationSupportDirectory, in: .userDomainMask)\[0\]@URL(fileURLWithPath: \"$scratch/cache\")@" \
  "$scratch/quickpad/source/Models/SessionStore.swift"

reader_sources=()
while IFS= read -r -d '' path; do reader_sources+=("$path"); done < <(find "$reader/Sources/IridescenceCore" -name '*.swift' -print0)
quickpad_sources=()
while IFS= read -r -d '' path; do quickpad_sources+=("$path"); done < <(find "$scratch/quickpad/source" -name '*.swift' ! -name main.swift -print0)
reader_probe="$scratch/reader/${scratch##*/}-reader"
quickpad_probe="$scratch/quickpad/${scratch##*/}-quickpad"
swiftc -O -framework AppKit -framework PDFKit -framework Vision "$tools/Capture.swift" "$scratch/reader/main.swift" "${reader_sources[@]}" -o "$reader_probe"
swiftc -O -framework AppKit -framework WebKit "$tools/Capture.swift" "$scratch/quickpad/main.swift" "${quickpad_sources[@]}" -o "$quickpad_probe"

CFFIXED_USER_HOME="$scratch/home" IRIDESCENCE_QA_CACHE_DIR="$scratch/cache" \
  "$reader_probe" --capture "$output/reader" "$fixtures/Field Notes" &
reader_pid=$!
CFFIXED_USER_HOME="$scratch/home" "$quickpad_probe" "$output/quickpad" "$fixtures"
wait "$reader_pid"
