# hrosso.com

A family tree shown as the roots of a pear tree. Static pages in English and Czech, no server, no trackers, nothing loaded from other sites.

- `public/`: the finished site. This is the only folder to publish.
- `build/`: Python scripts that make it.
- `PUBLISHING.md`: hosting, and what may be public.

## Build

```
cd build
python3 build_site.py        # needs fonttools and brotli
python3 check_privacy.py     # must say "passed" before anything is published
```

The family graph the scripts read is not in this repository, because it holds data about living people. Neither are two files in `build/`:

- `private.json`: `graph` (path to the graph folder), `root` (key of the youngest person), `branches_left_to_right`, `name_line_starts_at`, `more_graphs_to_check`
- `private_words.txt`: one word per line that must never appear in `public/`

`public/` works without them.

## Files

| File | What it does |
|---|---|
| `build/public_data.py` | Applies the rule for who may be public |
| `build/export.py` | Turns the public ancestors into positions, places and trades |
| `build/content.py` | All texts, English and Czech |
| `build/art.py` | Draws the wordmark, arms, tree and favicon |
| `build/build_site.py` | Writes `public/` |
| `build/check_privacy.py` | Searches every published file for names of living people |
| `build/geocode.py` | Looks up village positions in OpenStreetMap |
| `build/shots.sh` | Takes screenshots for checking |
| `public/assets/roots.js` | Draws the flat roots |
| `public/assets/roots3d.js` | Draws the roots in 3D (branch `roots-3d`): the map is the real one, down is time |
