#!/bin/sh
# Publish the committed Website directory without adding root-level infrastructure.
set -eu
site_root=$(git -C "$(dirname "$0")/.." rev-parse --show-toplevel)
cd "$site_root"
if [ "$(git branch --show-current)" != "codex/globus-website" ]; then
  echo "Switch to codex/globus-website before publishing." >&2
  exit 1
fi
if [ -n "$(git status --porcelain -- Website)" ]; then
  echo "Commit changes in Website/ before publishing." >&2
  exit 1
fi
git push origin HEAD:refs/heads/codex/globus-website
git fetch origin codex/pages-deploy
site_tree=$(git rev-parse HEAD:Website)
site_parent=$(git rev-parse FETCH_HEAD)
if [ "$site_tree" = "$(git rev-parse "$site_parent^{tree}")" ]; then
  echo "The published files are already up to date."
  exit 0
fi
site_revision=$(git rev-parse --short HEAD)
site_commit=$(git commit-tree "$site_tree" -p "$site_parent" -m "Publish Website from $site_revision")
git push origin "$site_commit:refs/heads/codex/pages-deploy"
echo "Published: https://neervasa00000000.github.io/Globus/"
