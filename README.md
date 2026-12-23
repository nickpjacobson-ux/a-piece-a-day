# Today's Piece

A page-a-day site: one piece of music each day, with the story behind it.

## How it works

- `entries.js` holds every day's piece. The page shows the entry whose date is today.
- Before the first entry's date, the page opens in preview: every day is unlocked and a dark strip at the top lets you step through them.
- `?preview` unlocks every day after launch. `?date=2026-12-28` pretends it is that day.
- Favorites, the players-or-score choice and the text size are saved on the device itself.
- The page loads itself again when the day changes, so new entries and fixes reach the iPad without anyone touching it.
- A copy of the page is kept on the device (`sw.js`), so it still opens with no internet. The music itself always needs a connection.

## Adding days

Copy an entry in `entries.js`, change every field, and push. The fields are described at the top of that file. Each entry lists the sources its facts were checked against; these show only in preview.

There is nothing to bump after a change. The page asks for a fresh copy of each file once a day.

## Three kinds of day

- **Video.** `youtube` is the performance. Add `score` for a second video with the notation on screen; the "Follow the score" button then shows it at the full width of the page. `start` and `end` (in seconds) play one movement of a longer video.
- **Our own recording.** `audio` plus `pages` plays a file from `audio/` with no advertisement and shows the score from `scores/` underneath. Use only public-domain or CC0 recordings and editions. The two here are Kimiko Ishizaka's Open Well-Tempered Clavier and Open Goldberg Variations, both CC0, from the Internet Archive.
- **A picture with the story.** `page` shows one image (a manuscript, a few bars) under the story.

## If a video is taken down

The page notices and shows "This recording can't be played right now," with a button for the other view. Give an entry a `backup` video id and it switches to that by itself first. `?breakvideo` pretends the video is gone, for testing.

The score videos are fan-made and are the likeliest to disappear, so check them from time to time.

## Notes from the family

    note: { from: "Kathy", text: "…" }
    note: { from: "Kathy", audio: "notes/2027-01-10-kathy.m4a" }

Add `lead: true`, with a `heading` and a `sign`, to show a note as a letter at the top of the day.

## Putting it on the iPad

Open the site in Safari, tap Share, then "Add to Home Screen". It opens full screen from the icon.

## Fonts

Literata and Atkinson Hyperlegible, both under the SIL Open Font License.
