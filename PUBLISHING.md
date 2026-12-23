# hrosso.com: how to publish it, and what is on it

Nothing has been published. The finished site is the folder `public/`. Open `public/index.html` in a browser to see it.

## What goes where

| | Content | Why |
|---|---|---|
| **Public** (`public/`) | Direct ancestors born 100+ years ago who died 30+ years ago (with no death date: born 110+ years ago). Name, years, village, trade, parents, 26 stories, the map, the surname list. | The same limits Czech law uses for opening registers. Distant cousins can find you by surname. |
| **Family only** (not built yet) | Everybody else: living people, photos, the audiobook, picture books, addresses, scans, notes, the full graphs. | They concern living people, or the archives' copies aren't ours to publish. |
| **Never online** | Causes of recent deaths, property papers, and anything a relative asks to keep private. | |

The build leaves private people out completely. There is no hidden record of them in the files. `build/check_privacy.py` searches every published file for the names of all living relatives and stops if it finds one.

No living person is named, and the children are not mentioned.

## To decide before publishing

1. **Your wife's agreement.** Most of the ancestors are hers, and one story is fairly recent (František Mutinský, 1914–1984, whose brother and sister died in 1920).
2. **A contact address.** Set `contact_email` in `build/config.json`. I left it empty on purpose. A new address such as `rod@hrosso.com` is better than your personal one, because the page is public.
3. **Search engines.** `search_engines` is `true`, so cousins can find the site. Set it to `false` if only people with the link should come.
4. **The dynasty joke.** If you prefer it more serious, the texts are all in `build/content.py`.

## Where to host it

You don't need paid hosting. This repository is private, and that decides the choice: **a free GitHub account can publish Pages only from a public repository** ([GitHub's plans](https://docs.github.com/en/get-started/learning-about-github/githubs-plans); private ones need GitHub Pro).

| | How | Good | Not so good |
|---|---|---|---|
| **A. Cloudflare Pages** (recommended) | Connect this private repository, or drag in the folder `public` | The repository stays private. Each push updates the site. A login for a family-only part can be added later. | The domain's DNS has to move to Cloudflare. |
| **B. A second, public GitHub repository** with only the contents of `public/` | Steps below | Everything stays at GitHub. DNS stays where it is. | Two repositories to keep in step. |
| **C. GitHub Pro** | Turn on Pages in this repository | One repository | Costs money every month |

The website itself is public to everyone in all three.

### A. Cloudflare Pages

1. Create a free Cloudflare account, add `hrosso.com`, and set the two name servers it gives you at the company where you registered the domain.
2. In Workers & Pages, create a Pages project and connect this repository. Leave the build command empty and set the output directory to `public`.
3. Under Custom domains, add `hrosso.com` and `www.hrosso.com`.

Cloudflare supports [private repositories](https://developers.cloudflare.com/pages/get-started/git-integration/). Its page doesn't say whether that includes the free plan. If it doesn't, use [direct upload](https://developers.cloudflare.com/pages/get-started/direct-upload/): drag the folder `public` into the browser.

### B. A second, public GitHub repository

Push only the contents of `public/`. Never this repository.

1. Create an empty public repository, for example `hrosso.com`.
2. From this folder:
   ```
   (cd build && python3 build_site.py && python3 check_privacy.py)
   git subtree split --prefix public -b site
   git push git@github.com:YOUR-USERNAME/hrosso.com.git site:main
   git branch -D site
   ```
   Commits are public and contain an e-mail address, so use the `…@users.noreply.github.com` address GitHub gives you. This repository is already set up that way.
3. In that repository: Settings, Pages, "Deploy from a branch", `main`, `/ (root)`. The domain is already in the file `CNAME`.
4. In your account's Pages settings, verify the domain, so nobody else can claim it.
5. At the company where you registered the domain, set:

   | Type | Name | Value |
   |---|---|---|
   | A | @ | 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153 (four records) |
   | AAAA | @ | 2606:50c0:8000::153, 2606:50c0:8001::153, 2606:50c0:8002::153, 2606:50c0:8003::153 |
   | CNAME | www | YOUR-USERNAME.github.io |

6. DNS can take up to a day. When it works, tick "Enforce HTTPS".

GitHub's instructions: https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site

## When the tree grows

Rebuild the graph in `hrosso_graf`, then run `build_site.py` and `check_privacy.py` again. All numbers, roots, the map and the name list update themselves. New villages need a position first: run `python3 geocode.py`. It sends only village names to OpenStreetMap.

`build/private.json` and `build/private_words.txt` stay on your Mac. They are in `.gitignore`.
