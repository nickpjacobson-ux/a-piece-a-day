# Today's Piece

A page-a-day site: one piece of music each day, with the story behind it.

## How it works

Nothing has to be added or looked after. Every day from December 25, 2026 has a piece, for as long as the page is used. The page works it out from three lists:

1. **Dated days** (`entries` in `entries.js`): Christmas week and January 6. Each comes back on the same date every year.
2. **Concerts** (`concerts` in `entries.js`): filmed performances from YouTube. One is shown each Sunday, in order, and when the list ends it starts again.
3. **The library** (`library.js`): recordings that live on this site. One is shown on every other day, in order, and when the list ends it starts again. These days have no advertisements and cannot be taken down. Bach days pair a prelude with its fugue, or take a few Goldberg variations together, with the score underneath. In between come other composers (Mozart, Haydn, Mendelssohn, Brahms, Borodin and more), each introduced through something she has already heard.

Other things worth knowing:

- Before the first day, the page opens in preview: every day is unlocked and a dark strip at the top lets you step through them.
- `?preview` unlocks every day after launch. `?date=2027-03-01` pretends it is that day.
- When a piece comes round again, a line under the headline says when she first heard it.
- Favorites, the players-or-score choice and the text size are saved on the device itself.
- The page loads itself again when the day changes, so any change you push reaches the iPad without anyone touching it.
- A copy of the page is kept on the device (`sw.js`), so it still opens with no internet. The music itself always needs a connection.

## If a video is taken down

The page notices and fixes the day by itself:

- If the film of the players is gone, it shows the score video for the same piece, and the other way round.
- If both are gone, the day gets a piece from the library, with a line saying the concert film can't be shown.

Give an entry a `backup` video id and that is tried first. For testing, `?breakvideo=players` pretends the film is gone and `?breakvideo` pretends both are.

## Adding more, if you ever want to

None of this is needed. The fields are described at the top of `entries.js` and `library.js`.

- **Another concert:** add an entry to `concerts`. It joins the Sunday rotation.
- **Another dated day:** add an entry with a `date` to `entries`.
- **A letter on a date every year** (a birthday): add `{ on: "MM-DD", heading, text, sign }` to `notes`.
- **Another library piece:** put `audio/<id>.mp3` in place (and score pages in `scores/` if there are any) and add the piece to `library.js`, wherever in the order it belongs. Use only public-domain or CC0 recordings and editions. The Bach here is Kimiko Ishizaka's Open Well-Tempered Clavier and Open Goldberg Variations; the rest is from the Musopen Collection. Both are on the Internet Archive, and about 85 more Musopen movements are there unused.

There is nothing to bump after a change. The page asks for a fresh copy of each file once a day.

## Notes from the family

    note: { from: "Kathy", text: "…" }
    note: { from: "Kathy", audio: "notes/2027-01-10-kathy.m4a" }

Add `lead: true`, with a `heading` and a `sign`, to show a note as a letter at the top of the day.

## Putting it on the iPad

Open the site in Safari, tap Share, then "Add to Home Screen". It opens full screen from the icon.

## Fonts

Literata and Atkinson Hyperlegible, both under the SIL Open Font License.
