# The Hand Mystery

A palm reading game, just for fun. By Dr. Muhammad Farooq.

Two hand pictures go in. The page finds the heart, head, life and fate lines, draws them on the pictures, and shows the report.

Everything runs in the browser. Photos are never uploaded.

- `palm.js` finds the lines
- `reading.js` holds all the reading rules and text
- `app.js` runs the page
- `vendor/` holds the hand finder (Google MediaPipe, Apache 2.0 licence) and the fonts (Instrument Serif and DM Sans, SIL Open Font License)

After any change, raise the number in the first line of `sw.js` so phones get the new version.
