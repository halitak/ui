#!/bin/bash

ICONS_DIR="src/icons"
OUTPUT_FILE="$ICONS_DIR/index.pug"

if ! ls "$ICONS_DIR"/*.pug >/dev/null 2>&1; then
  echo "No Pug files found in $ICONS_DIR."
  exit 1
fi

> "$OUTPUT_FILE"

for FILE in "$ICONS_DIR"/*.pug; do
  [[ -f "$FILE" ]] || continue
  [[ "$FILE" == "$OUTPUT_FILE" ]] && continue

  FILENAME=$(basename "$FILE" .pug)
  echo "include $FILENAME" >> "$OUTPUT_FILE"
done

echo "Combined Pug files into $OUTPUT_FILE."
