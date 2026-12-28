# Zars

Preview app for **HUM** — a short film about a town whose houses are built from the voices of the families inside them.

## Run it

```bash
npm start
```

Then open <http://localhost:3000>. There are no dependencies to install: the app is a static page plus a small Node static server, so it runs on any Node 18+.

`PORT` and `HOST` are read from the environment if you need to change where it listens.

## What's here

| Path | What it is |
| --- | --- |
| `index.html` | The film page: player, the two stills the film was cut from, and a download list. |
| `src/styles.css` | Dark cinematic styling for the page. |
| `src/app.js` | Player clock and the film-file list. No build step. |
| `server.js` | Zero-dependency static server with byte-range support, so the film can be scrubbed and seeked. |
| `public/media/HUM.mp4` | The film — 86 seconds, 1280×720, stereo. Web copy; the full-quality master is 37 MB. |
| `public/media/town.jpg` | Still — the town at blue hour. |
| `public/media/boy.jpg` | Still — the boy in the stripped room. |
| `public/media/poster.jpg` | Poster frame for the player. |

## The film

In this town houses are not built from stone but from the voices of the families inside them. A lullaby pressed into the plaster holds the walls up; a family leaving lets the song run out, and a house with no song falls down.

The last child on the street packs everything except the one thing keeping his house standing: his voice. He sings into the wall. Forty years later one house still glows on a dead street, humming a boy's song — it isn't waiting for him, it's holding him.

The film was assembled from two generated stills with slow camera moves, grain, vignette and a score synthesised from a 55 Hz hum. The narration is carried as captions rather than a voiceover.

## Note on the preview environment

The preview pane needs a Compose stack publishing port 3000, which is configured in this app's separate environment repository rather than here. If the preview shows a loading screen, the environment still needs setting up on Main.
