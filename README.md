# Puku-Test

Everything I make with Puku, in one place: games, videos and the pages that show them.
It is published with GitHub Pages: https://punih3r7.github.io/Puku-Test/

## Folders

```
Puku-Test/
├── index.html          Landing page: links to the game and every video
├── README.md           This file
├── game/               Games
│   ├── index.html      Current Arena Shooter (latest version, playable)
│   ├── src/            Game code
│   ├── assets/         Models and other assets
│   └── vendor/three/   Three.js (MIT), so it runs on Pages with no build step
└── videos/             Finished videos
    ├── <name>.mp4              Landscape (16:9)
    ├── <name>-vertical.mp4     Vertical (9:16) for Shorts, Reels, TikTok
    └── <name>.srt              Subtitles
```

## What is here now

| Item | Where | Notes |
| --- | --- | --- |
| Arena Shooter | `game/` | First-person wave shooter, Three.js, desktop browser |
| Arena Shooter gameplay | `videos/arena-shooter-gameplay.mp4` | Gameplay recording |
| Raft Chaos Arena demo | `videos/raft-chaos-arena-demo.mp4` | Demo of the Raft cluster |
| Raft Chaos Arena explainer | `videos/raft-chaos-arena-explainer*.mp4` | Landscape and vertical |
| The Cartographer of Small Things | `videos/the-cartographer-of-small-things*.mp4` | Story video, landscape and vertical |
| The Girl Who Lit the Dawn | `videos/the-girl-who-lit-the-dawn*.mp4` | Story video, landscape and vertical |
| The Lamplighter of Low Tide | `videos/the-lamplighter-of-low-tide*.mp4` | Story video, landscape and vertical |

## Adding a new version

**Games.** Keep the newest, playable version in `game/`. Move an older one into
`game/versions/v1/`, `game/versions/v2/` and so on before replacing it. Each version
must be self-contained and use relative paths only (`./src/main.js`, not
`/src/main.js`), or it will break under `/Puku-Test/`.

**Videos.** Add the file to `videos/` with a lowercase, hyphenated name. For a new
version of an existing video, add `-v2`, `-v3` to the name (for example
`the-lamplighter-of-low-tide-v2.mp4`) and keep the old one. Put the vertical cut next
to it with `-vertical`, and the subtitles as `.srt` with the same base name.

**Landing page.** After adding something, add a card for it in `index.html` so it
shows on the site.

## Limits to keep in mind

- GitHub rejects any single file over 100 MB, and warns above 50 MB. Compress longer videos before adding them.
- A Pages site should stay under 1 GB in total. The repo is about 617 MB now, so there is room for roughly 380 MB more.
- The repo is public. Do not add keys, tokens or anything private.
- Check licences on models, music and fonts before adding them. Three.js is MIT (`game/vendor/three/LICENSE`).
