#!/usr/bin/env bash
set -e
if [ -z "$1" ]; then
  echo "Usage: ./push_to_github.sh <git-https-repo-url>"
  exit 1
fi
REPO=$1
git init
git add -A
git commit -m "chore: lifeos ultimate initial commit"
git branch -M main
git remote add origin "$REPO"
git push -u origin main
echo "Pushed to $REPO"
