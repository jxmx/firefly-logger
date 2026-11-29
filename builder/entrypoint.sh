#!/bin/bash
set -e
set -x

REPO_DIR=${REPO_DIR:-firefly-logger}
OUT_DIR=${OUT_DIR:-/build/_debs}

# The source tree is bind-mounted and may be owned by another UID.
git config --global --add safe.directory '*'

export EMAIL="Jason McCormick <jason@mfamily.org>"
cd "/build/${REPO_DIR}"
make deb
cd /build
mkdir -p "${OUT_DIR}"
mv /build/*.deb "${OUT_DIR}/"
