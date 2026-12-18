# Arona & Plana Theme

Two VS Code color themes inspired by Arona and Plana from *Blue Archive*, each with an optional editor background of the Arona Room by day and by night.

| Theme | Type | Mood | Background |
|---|---|---|---|
| **Arona** | Light | Clear sky, sea water, bright cyan | Arona Room, day |
| **Plana** | Dark | Black coat, crimson halo, cold silver | Arona Room, night |

## Palette

### Arona (light)

| Role | Color |
|---|---|
| Editor background | `#EDF7FF` |
| Text | `#1A3A5C` |
| Accent (cursor, active tab, buttons) | `#00AACC` |
| Status bar | `#A8DCF0` |
| Keywords / types | `#005B8A` |
| Functions | `#005577` |
| Strings | `#007A99` |
| Numbers / constants | `#00889A` |
| Comments | `#7AAFC8` |

Cyan carries almost every accent; white is kept for highlights and soft surfaces.

### Plana (dark)

| Role | Color |
|---|---|
| Editor background | `#0A0A0E` |
| Text | `#C8C8D0` |
| Accent (cursor, active tab) | `#E0203A` |
| Status bar / buttons | `#C01030` |
| Keywords | `#E0203A` |
| Functions | `#D8D8E8` |
| Types | `#C8C8D8` |
| Strings | `#9090A8` |
| Numbers / constants | `#8090A0` |
| Comments | `#B898A6` |

Near-black surfaces like her coat, crimson taken from her halo for accents, and cool greys and silvers from her hair for code.

## Backgrounds

On first launch the extension asks whether to enable the editor backgrounds. They are drawn through [background](https://marketplace.visualstudio.com/items?itemName=shalldie.background) (installed automatically as a dependency), only behind the editor, at low opacity so code stays readable. Switching between Arona and Plana swaps the image automatically; other themes are left untouched.

VS Code will show an "installation appears to be corrupt" notice while the background extension is active. That comes from how background extensions patch VS Code and is harmless; choose **Don't Show Again**. To turn the background off, run **Background: Uninstall** from the Command Palette.

## Install

- From the Marketplace: search **Arona & Plana Theme**.
- From a release: download the `.vsix`, then **Extensions: Install from VSIX...**.

Then **Preferences: Color Theme** → **Arona** or **Plana**.

## Build

```bash
npm install
npm run package   # produces the .vsix
```

## Credits

*Blue Archive*, Arona, Plana and the Arona Room artwork belong to NEXON Games and Yostar. This is an unofficial fan project, not affiliated with or endorsed by them.
