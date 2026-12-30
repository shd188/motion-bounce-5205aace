#!/bin/bash
set -eu
cd "$(dirname "$0")"
mkdir -p out
for id in Motion Part1 Part2 Part3; do
  ./node_modules/.bin/remotion render index.jsx "$id" "out/$id.mp4" --concurrency=3 --crf=12 --image-format=png
done
