# upstream-bot

This branch holds only the bot that opens and edits pull requests, issues and
comments on upstream repositories (`alchemy-run/alchemy`,
`alchemy-run/distilled`) as the fork's owner. It never merges with `main`.

## How it works

1. Push a branch `upstream-requests/<id>` made from this branch, with
   `request/request.json` and, when the action takes a body,
   `request/body.md`. `./request.sh <id> <request.json> [body.md]` does this
   and waits for the result.
2. The workflow runs the request with the `UPSTREAM_TOKEN` secret (a classic
   token with the `public_repo` scope), writes `results/<id>.json` here, and
   deletes the request branch.

A push to a request branch is the only trigger, so only someone who can push
to this fork can use the token.

## Requests

```jsonc
{ "action": "create-pr", "title": "fix(gcp): …", "head": "claude/branch", "base": "main", "draft": false }
{ "action": "create-issue", "title": "domain: …" }
{ "action": "edit-pr", "number": 4354, "title": "optional", "state": "optional open|closed" }
{ "action": "edit-issue", "number": 4716 }
{ "action": "comment", "number": 4715 }
```

`repo` defaults to `alchemy-run/alchemy`. `head` is a branch of this fork.
The body comes from `request/body.md` (or `bodyFile`); edits without one
leave the body as it is. The bot assigns the owner to what it creates when
the upstream repository lets it.

## Results

```json
{ "id": "…", "ok": true, "number": 4721, "url": "https://github.com/…", "error": null, "run": "…" }
```

A pull request already open for the same `head` returns `ok: true` with
`error: "already open"` and its number.
