# Puku-Test

Everything I make with Puku, in one place: games, videos and the pages that show them.
It is published with GitHub Pages: https://punih3r7.github.io/Puku-Test/

## Folders

```
Puku-Test/
├── index.html          Landing page: the game and its gameplay video only
├── README.md           This file
├── game/               Games
│   ├── index.html      Current game: Isle of Ashlight, Days Gone style (latest, playable)
│   ├── assets/         Built game code (Vite build, relative paths)
│   ├── README.md       Controls and what works
│   └── versions/v1/    Earlier version: Arena Shooter (self-contained, with vendor/three)
└── videos/             All videos, by how they were made
    ├── game/           Gameplay recordings and trailers
    ├── normal/         Made the normal way
    ├── skill/          Made with a Puku skill (to come)
    └── mcp/            Made with MCP tools (to come)
```

Each video is `<name>.mp4` (16:9), with `<name>-vertical.mp4` (9:16, for Shorts,
Reels and TikTok) and `<name>.srt` (subtitles) beside it.

## What is here now

| Item | Where |
| --- | --- |
| Isle of Ashlight, Days Gone style (playable) | `game/` |
| Arena Shooter (earlier version, playable) | `game/versions/v1/` |
| Arena Shooter gameplay | `videos/game/arena-shooter-gameplay.mp4` |
| Raft Chaos Arena demo | `videos/normal/raft-chaos-arena-demo.mp4` |
| Raft Chaos Arena explainer | `videos/normal/raft-chaos-arena-explainer*.mp4` |
| The Cartographer of Small Things | `videos/normal/the-cartographer-of-small-things*.mp4` |
| The Girl Who Lit the Dawn | `videos/normal/the-girl-who-lit-the-dawn*.mp4` |
| The Lamplighter of Low Tide | `videos/normal/the-lamplighter-of-low-tide*.mp4` |

The landing page shows only the game and its gameplay video. The other videos
live in `videos/` and are not linked from the page.

## Adding a new version

**Games.** Keep the newest, playable version in `game/`. Move an older one into
`game/versions/v1/`, `game/versions/v2/` and so on before replacing it. Each version
must be self-contained and use relative paths only (`./src/main.js`, not
`/src/main.js`), or it will break under `/Puku-Test/`.

**Videos.** Add the file to the matching `videos/` section (`game`, `normal`, `skill` or `mcp`) with a lowercase, hyphenated name. For a new
version of an existing video, add `-v2`, `-v3` to the name (for example
`the-lamplighter-of-low-tide-v2.mp4`) and keep the old one. Put the vertical cut next
to it with `-vertical`, and the subtitles as `.srt` with the same base name.

**Landing page.** It shows only the game and its gameplay video. Add a card to
`index.html` only for something you want on the page.

## Limits to keep in mind

- GitHub rejects any single file over 100 MB, and warns above 50 MB. Compress longer videos before adding them.
- A Pages site should stay under 1 GB in total. The repo is about 617 MB now, so there is room for roughly 380 MB more.
- The repo is public. Do not add keys, tokens or anything private.
- Check licences on models, music and fonts before adding them. Three.js is MIT (`game/vendor/three/LICENSE`).
