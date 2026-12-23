#!/bin/bash
# Saves what a GitHub Action changed and publishes the site.
#   publish.sh "Message"
set -e
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
node tools/pages.js
git add big-boss/*.json content assets/rates-set.js assets/world-live.js index.html sitemap.xml llms.txt in us uk ca au learn
git diff --cached --quiet && { echo 'nothing to publish'; exit 0; }
git commit -qm "$1"
git push -q
gh api -X POST "repos/$GITHUB_REPOSITORY/pages/builds" --jq .status
