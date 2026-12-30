# The Hand Mystery

A palm reading game with a lesson about trusting AI. By Dr. Muhammad Farooq.

Two palm photos go in. The page finds the heart, head, life and fate lines, draws them, and gives a direct reading. Visitors check marriage lines, child lines and signs by eye. Then it tells the visitor the truth.

Everything runs in the browser. Photos are never uploaded.

- `palm.js` finds the lines
- `reading.js` holds all the reading rules and text
- `app.js` runs the page and makes the share card
- `vendor/` holds the hand finder (Google MediaPipe, Apache 2.0 licence) and the fonts (Instrument Serif and DM Sans, SIL Open Font License)

After any change, raise the number in the first line of `sw.js` so phones get the new version.
