# LegendList + Relay Optimistic Update Repro

Minimal Expo Router + Relay playground that reproduces the optimistic fragment warning we see when combining Relay connections, optimistic responses, and `@legendapp/list`'s `LegendList`.

The project contains:

- A tiny GraphQL Yoga server (`server/index.ts`) that serves a single `conversation -> feed` connection and simulates a 2.5 s mutation delay.
- An Expo Router app with two stack routes:
  - `/scroll-view` renders the messages with a plain `ScrollView` (no warning).
  - `/legend-list` renders the same data with `LegendList` and triggers the Relay warning when the optimistic record is replaced by the server payload.

## Getting Started

### Requirements

- Node.js ≥ 20
- `pnpm` ≥ 8 (`corepack enable pnpm` if needed)
- Expo CLI (installed automatically via `pnpm start`)

```bash
cd legendlist-relay
pnpm install

# Start the GraphQL API on http://localhost:4000/graphql
pnpm server
```

In a second terminal:

```bash
# Generate Relay artifacts (requires the server to be running)
pnpm relay-compiler

# Run the Expo app
pnpm start
```

> **Note**
> Expo needs to reach the Yoga server. When running on a simulator you can keep the default `http://localhost:4000/graphql`. On a device, export `EXPO_PUBLIC_GRAPHQL_URL` with your machine's LAN IP before `pnpm start`.

## Reproducing the Bug

1. Launch the app and open **LegendList Example**.
2. Tap **Send**. The optimistic entry appears immediately.
3. Roughly 2.5 s later, when the mutation resolves, Metro logs the familiar warning:

   - ` ERROR  Warning: Relay: Expected to have been able to read non-null data for fragment `messageRowFragment` declared in `useFragment()`, since fragment reference was non-null. Make sure that that `useFragment()`'s parent isn't holding on to and/or passing a fragment reference for data that has been deleted. `
4. Open **ScrollView Example** and/or **FlatList Example** and repeat; no warning is emitted.

The difference between the screens is just the list component. Both share the same Relay query, fragment, and mutation (with identical optimistic response).

## Hypothesis: Why the Warning Appears

`LegendList` recycles row containers and only updates them when it detects a data change. Because Relay swaps the optimistic record in-place when the network payload arrives, `LegendList` continues to hold the stale fragment reference. The ScrollView example re-renders rows every time, so it never tries to read the deleted optimistic record.

This repo captures that exact flow so the LegendList maintainers can inspect their recycling heuristics with a runnable setup.
