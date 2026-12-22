#!/bin/bash
# Opens a GitHub issue for the owner, unless one with the same title is already open.
#   open_issue.sh "Title" text.md
set -e
R=$GITHUB_REPOSITORY
if gh api "repos/$R/issues?state=open&per_page=100" --jq '.[].title' | grep -qxF "$1"; then echo "already open: $1"; exit 0; fi
gh api "repos/$R/issues" -f title="$1" -F body=@"$2" -f "assignees[]=${R%%/*}" --jq .html_url
