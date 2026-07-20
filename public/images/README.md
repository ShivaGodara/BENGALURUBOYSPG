# Images

Real photography of the property, shot by the owner. No stock photos.

Sources live in `/photos` at the repo root, named by what they show. The files here
are those same shots resized to an 1800px long edge and re-encoded as JPEG q82.

Which file renders where is listed in `PLACEHOLDERS.md` §6 and set in
`src/data/property.js`. Landscape shots are 4:3, portrait shots are 9:16 — each
slot's `ratio` in that file is kept close to its source so `object-cover` has less
to crop away.

`PropertyImage` falls back to a bone block with copper brackets and a mono caption
if a file is missing, so a new photo can be dropped in and pointed at from
`property.js` with no component change.
