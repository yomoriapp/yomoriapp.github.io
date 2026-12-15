<div align="center">

<img src=".github/avatar.svg" width="128" alt="A fox reading a book under a full moon">

# Yomori website

The home page of **Yomori**, a calm manga reader for iPhone and iPad.

[Website](https://yomoriapp.github.io/) |
[Support](https://yomoriapp.github.io/support/) |
[Privacy policy](https://yomoriapp.github.io/privacy/) |
[Terms of use](https://yomoriapp.github.io/terms/)

[![Donate with monobank](https://img.shields.io/badge/Donate-monobank-EC8D8E?style=for-the-badge&labelColor=0E2A20)](https://send.monobank.ua/jar/6k1uKWjVre?x=2&y=17)

<img src=".github/preview.webp" width="820" alt="The Yomori home page: a moonlit forest with a small manga reader to try">

</div>

## About

Yomori comes from the Japanese 夜森, "night forest": a quiet place to wander through stories. The page is a walk into that forest. It has a small working reader with a six-page manga about a fox who finds a book. You can turn its pages, switch between manga and Western direction, and read it as one vertical strip.

The page also holds the app's support information, privacy policy, terms of use and credits.

- Plain HTML, CSS and JavaScript, with nothing to build or install
- No cookies, no analytics, and no files loaded from other sites
- Works with a keyboard, and respects the reduced motion setting

## Preview it locally

```bash
python3 -m http.server 8080
```

Then open <http://localhost:8080>.

## What is where

| Path | Contents |
| --- | --- |
| `index.html` | The whole page, including the legal texts |
| `styles.css` | Colours, type and layout |
| `script.js` | The sample manga and its reader |
| `privacy/`, `terms/`, `support/` | Short addresses that lead to sections of the page |
| `404.html` | The page for mistyped addresses |
| `assets/` | Icons, share image and fonts |
| `.github/` | The avatar, the screenshot above and the donation button |

## Looking after the site

<details>
<summary><b>Publish on GitHub Pages</b></summary>

Pushing to `main` publishes the site. To set it up again in a new public repository:

1. Push these files to its `main` branch.
2. Open **Settings → Pages**, choose **Deploy from a branch**, then `main` and `/ (root)`.

</details>

<details>
<summary><b>Move to another address</b></summary>

Links inside the page are relative. Change the address only in:

- `index.html`: the three absolute addresses at the top
- `404.html`: the home link. Use `/<repository>/` if the repository is not named `<account>.github.io`
- `README.md`: the links at the top
- The app: `website` in `LegalLink.swift`, keeping the slash at the end

</details>

<details>
<summary><b>Fill in App Store Connect</b></summary>

| Field | Use |
| --- | --- |
| Privacy Policy URL | The privacy policy link above |
| Support URL | The support link above |
| Marketing URL | The website link above |

The terms build on Apple's standard licence agreement, so leave the custom agreement empty.

</details>

<details>
<summary><b>When the app goes live or changes</b></summary>

- **Live:** search `index.html` for `App Store:` to find the store button and the Safari banner.
- **Changed:** update the privacy policy and its date if the app adds a service, an SDK, an account, analytics or a permission. Add new services to "Rights and credits" too.

</details>

## Credits

The fonts are [TroubleSide](https://www.fontspace.com/troubleside-font-f58132) by Evgeny Koroletov and [Shantell Sans](https://github.com/arrowtype/shantell-sans) by Arrow Type, both under the SIL Open Font License. Their licences are in `assets/fonts`.

Everything else © 2026 [Kyryl Horbushko](https://khorbushko.github.io).
