#!/bin/bash
#
# Build the firefly-logger .deb package locally in the builder image.
# Builds only: nothing is uploaded or published.
#
#   builder/localbuild.sh [-o trixie] [-e podman|docker]
#
# Packages are written to ../_debs (next to this repository).
#
# firefly-logger is Architecture: all, so the image is always built for
# the host's own architecture.

set -euo pipefail

OS=trixie
ENGINE=${CONTAINER_ENGINE:-podman}

while [[ $# -gt 0 ]]; do
	case $1 in
		-o) OS="$2"; shift 2 ;;
		-e) ENGINE="$2"; shift 2 ;;
		*) echo "Usage: $0 [-o os] [-e podman|docker]" >&2; exit 1 ;;
	esac
done

DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO="$(dirname "$DIR")"
REPO_DIR="$(basename "$REPO")"
OUT="$(dirname "$REPO")/_debs"
TAG="firefly-logger-builder.${OS}"

mkdir -p "$OUT"

"$ENGINE" build -f "$DIR/Dockerfile" -t "$TAG" \
	--build-arg OS="$OS" \
	"$DIR"

# Rootless podman maps container root to the invoking user, so files written
# to the mounted tree stay owned by you.
"$ENGINE" run --rm \
	-e REPO_DIR="$REPO_DIR" -e OUT_DIR=/out \
	-v "$REPO:/build/$REPO_DIR" \
	-v "$OUT:/out" \
	"$TAG"

echo "Packages in $OUT:"
ls -l "$OUT"
