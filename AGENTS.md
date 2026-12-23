# AGENTS.md

This is a StartOS service-package repository — it builds a `.s9pk` for StartOS.

Develop it inside a StartOS packaging workspace created by `start-cli s9pk init-workspace`,
which provides the packaging guide and agent context one level up. If you're reading this in a
bare clone with no workspace, the full guide is at <https://docs.start9.com/packaging>.

## This repo

- **`swatcher/` is the upstream application, pinned as a submodule.** Never edit inside it or
  copy its source out; bumps go through `UPDATING.md`.
- **Never accept, request, log, or persist a Bitcoin spending secret** — private key, WIF,
  extended private key, or seed phrase. Public extended keys and descriptors are fine.
- **Never fall back to a public explorer API.** Blockchain data comes from the Electrs
  dependency alone; no watched address may reach a third party.
- **Keep the Nostr sender `nsec` and the Telegram bot token in `/data` out of the logs** and out
  of any unauthenticated web response.
