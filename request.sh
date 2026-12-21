#!/usr/bin/env bash
# Push a request for the upstream bot and wait for its result.
#
#   ./request.sh <id> <request.json> [body.md]
#
# Run from a clone of the fork. <id> names the request (letters, digits, -, _)
# and its result file, results/<id>.json on the upstream-bot branch.
set -euo pipefail
id=$1 req=$2 body=${3:-}
[[ $id =~ ^[A-Za-z0-9_-]+$ ]] || { echo "bad id: $id" >&2; exit 2; }
jq -e . "$req" >/dev/null
tmp=$(mktemp -d)
git fetch -q --depth=1 origin upstream-bot
git worktree add -q --detach "$tmp" FETCH_HEAD
mkdir -p "$tmp/request"
cp "$req" "$tmp/request/request.json"
[ -n "$body" ] && cp "$body" "$tmp/request/body.md"
git -C "$tmp" add request
git -C "$tmp" -c user.name="upstream-bot request" -c user.email="noreply@github.com" commit -qm "request: $id"
git -C "$tmp" push -q origin "HEAD:refs/heads/upstream-requests/$id"
git worktree remove --force "$tmp"
echo "pushed upstream-requests/$id, waiting for results/$id.json" >&2
for _ in $(seq 1 30); do
  sleep 10
  git fetch -q --depth=1 origin upstream-bot
  if git cat-file -e "FETCH_HEAD:results/$id.json" 2>/dev/null; then
    git show "FETCH_HEAD:results/$id.json"
    exit 0
  fi
done
echo "no result after 5 minutes: check the fork's Actions tab" >&2
exit 1
