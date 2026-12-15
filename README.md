# Yomori website

One static page for the Yomori app: description, support, privacy policy, terms of use and credits. No build step.

## Publish on GitHub Pages

1. Create a **public** GitHub repository named `yomori_web` and push this folder to its `main` branch.
2. In the repository, open **Settings → Pages**, choose **Deploy from a branch**, then `main` and `/ (root)`.
3. After a minute the site is at `https://khorbushko.github.io/yomori_web/`.

### Moving to another account or address

Change the address in three places. Everything else is relative.

- `index.html`: the three absolute addresses at the top
- `404.html`: the home link. Use `/` if the repository is named `<account>.github.io`
- The app: `website` in `SettingsFeature/Models/LegalLink.swift`, keeping the slash at the end

Update the addresses in this file too.

## App Store Connect

| Field | Address |
| --- | --- |
| Privacy Policy URL | `https://khorbushko.github.io/yomori_web/privacy/` |
| Support URL | `https://khorbushko.github.io/yomori_web/support/` |
| Marketing URL | `https://khorbushko.github.io/yomori_web/` |
| Terms, if you link them in the description | `https://khorbushko.github.io/yomori_web/terms/` |

The terms build on Apple's standard EULA, so leave the custom licence agreement field empty.

## When the app is live

In `index.html`, search for `App Store:` to find the two places to fill in: the store button and the Safari app banner.

## When the app changes

Update the privacy policy and its date if the app adds a service, an SDK, an account, analytics or a permission. New services also belong in "Rights and credits".

## Preview

```bash
python3 -m http.server 8080
```
