# Romanian Learning

## Before you start

1. Read the project note, `/workspace/inbox/shared/vault/Projects/Romanian Learning.md`. It is the record of past sessions and decisions; it is read-only and can lag by up to a week.
2. Read `git log` for the current state, then `CLAUDE.md`, this project's guide.

## Rules

- Work on a branch, not the main one. Say in the last commit which branch to merge.
- End every work session with a commit whose message says what was done and what's next.
- The server cannot reach the home LAN. Anything that needs a real device or LAN service uses samples the user drops in `/workspace/inbox/shared/`; say what you could not check.
- Never ask for or write secrets. Keys live in ignored `.env` files on the laptop only.
- Check that a toolchain is installed before assuming it; if it is missing, say so in the commit instead of skipping the work.
- Keep this project's folder name exactly as it is; the vault keys on it.

## This project

A Romanian practice app built like Hindi Learning (JavaScript, web page and Android APK). `PROGRESS.md` is the running log. The APK keystore stays on the laptop, so signed builds happen there. Source books and generated voices are ignored by git and are not on the server.
