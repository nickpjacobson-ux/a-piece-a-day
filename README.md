# Today's Piece

A page-a-day site: one piece of music each day, with the story behind it.

## How it works

- `entries.js` holds every day's piece. The page shows the entry whose date is today.
- Before the first entry's date, the page opens in preview: every day is unlocked and a dark strip at the top lets you step through them.
- `?preview` unlocks every day after launch. `?date=2026-12-28` pretends it is that day.
- "I loved this" is saved on the device itself.

## Adding days

Copy an entry in `entries.js`, change every field, and push. The fields are described at the top of that file. Each entry lists the sources its facts were checked against; these show only in preview.

After changing `entries.js`, `app.js` or `styles.css`, bump the `?v=` number on that file in `index.html` so the iPad picks up the new version.

## The score

- `score` on an entry adds a "Follow the score" button that swaps in a second video with the notation on screen. These are fan-made videos, so check them more often than the main ones.
- `page` shows a picture of a few bars or a manuscript page under the story. Put the image in `scores/` and use only public-domain sources.

## Voice notes

Put an audio file in `notes/` and add it to an entry:

    note: { from: "Kathy", audio: "notes/2027-01-10-kathy.m4a" }

## Putting it on the iPad

Open the site in Safari, tap Share, then "Add to Home Screen". It opens full screen from the icon.

## Fonts

Literata and Atkinson Hyperlegible, both under the SIL Open Font License.
