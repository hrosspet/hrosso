# hrosso.com

A family tree shown as the roots of a pear tree. Static pages in English, Czech and Slovak, no server, no trackers, nothing loaded from other sites.

- `public/`: the finished site. This is the only folder to publish.
- `build/`: Python scripts that make it.
- `local/`: a copy with pictures of the entries, written by every build. Not in git and never to be published.
- `PUBLISHING.md`: hosting, and what may be public.

## Build

```
cd build
python3 build_site.py        # needs fonttools and brotli
python3 check_privacy.py     # must say "passed" before anything is published; publish.sh runs both
```

The family graph the scripts read is not in this repository, because it holds data about living people. Neither are three files in `build/`:

- `private.json`: `graph` (path to the graph folder), `root` (key of the youngest person), `branches_left_to_right`, `name_line_starts_at`, `more_graphs_to_check`
- `living.json`: the people above the ground line, listed by hand
- `private_words.txt`: one word per line that must never appear in `public/`

The source branches don't contain `public/assets/living.js` either, so a copy built from them shows only the ancestors. The published site is the branch `gh-pages`.

## Files

| File | What it does |
|---|---|
| `build/public_data.py` | Applies the rule for who may be public |
| `build/export.py` | Turns the public ancestors into positions, places and trades |
| `build/content.py`, `build/content_sk.py` | All texts: English and Czech, and Slovak. The build stops when one of the languages lacks a text |
| `build/sources_page.py` | Makes the page with the sources |
| `build/art.py` | Draws the wordmark, arms, tree and favicon |
| `build/build_site.py` | Writes `public/` |
| `build/check_privacy.py` | Searches every published file for names of living people |
| `build/living.py` | Writes the people above the ground line |
| `build/publish.sh` | Builds, checks and prepares the branch `gh-pages` |
| `build/geocode.py` | Looks up village positions in OpenStreetMap |
| `build/shots.sh` | Takes screenshots for checking |
| `public/assets/roots.js` | Draws the flat roots |
| `public/assets/crown.js` | Lays out and draws the pear tree above the ground from `living.js`; works without that file, then without names |
| `public/assets/tree.js` | The flat tree page: moving, cards, search |
| `public/assets/roots3d.js` | Draws the roots in 3D: the map is the real one, down is time |

## The page with the sources

`sources.html`, `cs/zdroje.html` and `sk/zdroje.html` list every fact with its source. `build/sources_page.py` makes it from the files in `sources/out/` of the graph folder (another folder: `SOURCES_DIR=… python3 build_site.py`) and is the same file in all three family sites (hrosso.com, mutinsti.cz and the local one for Honza and Jitka): change it in one and copy it to the others. The texts are `SRC` in `content.py` and `content_sk.py`.

The archives' terms don't allow publishing pictures of the entries, so `public/` has only descriptions and links (`source_pictures` in `config.json` is `false`). Every build also writes a complete copy of the site with cut-outs of the entries into `local/`, which is not in git. `check_privacy.py` and `publish.sh` stop when a cut-out gets into `public/`. In the public folder: `assets/sources.css` and `assets/sources.js` (filter by name or village, opening a person by `#id`, enlarging a picture).

`python3 sources_page.py hrosso` in `build/` lists what the site shows and the source files don't explain.
