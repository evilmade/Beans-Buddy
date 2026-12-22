# Beans Buddy

A V60 pour-over coffee guide for home brewers. Set your coffee dose and ratio, press Start, and Beans Buddy tells you when to pour and to what weight, from bloom to drawdown.

**[Open the app](https://evilmade.github.io/Beans-Buddy/)**

<p>
  <img src="docs/ready.jpg" width="250" alt="Ready to brew: a ceramic V60 dripper on an empty glass server, with the timer at 0:00">
  <img src="docs/brew.jpg" width="250" alt="Mid-brew: water pouring into the dripper, with the prompt Keep pouring to 168 g">
  <img src="docs/plan.jpg" width="250" alt="The brew plan: a graph of water over time above a table of phases">
</p>

## Features

- **Works out the water for you** from your dose (8 to 40 g) and ratio (1:12 to 1:20).
- **Tells you when to pour**, with a countdown before each pour and an optional chime.
- **Shows the ideal pour** as an animated V60, a running weight target and a graph of the whole brew.
- **Installs on your Home Screen** and works offline after the first launch.
- **Keeps time when your phone locks**, and asks the screen to stay awake while you brew.
- **Needs no account.** Your recipe and the brew in progress are saved only on your device.

## The recipe

Total water is the coffee dose multiplied by the ratio. The default is 15 g of coffee at 1:16, which makes 240 g of water.

| Phase | Time | Pour up to | At 15 g and 1:16 |
| --- | --- | --- | --- |
| Bloom | 0:00–0:45 | 2 × coffee weight | 30 g |
| Pour 1 | 0:45–1:15 | 40% of the water | 96 g |
| Pour 2 | 1:15–1:45 | 70% of the water | 168 g |
| Pour 3 | 1:45–2:15 | 100% of the water | 240 g |
| Drawdown | 2:15–3:00 | No pour | 240 g |

You need a kitchen or coffee scale. The app shows how much you should have poured, and it can't measure what you actually pour.

## Install it on an iPhone

1. Open the [app](https://evilmade.github.io/Beans-Buddy/) in Safari.
2. Tap Share. If you don't see it, tap ••• first.
3. Choose **Add to Home Screen**. Keep **Open as Web App** on if it's shown, then tap **Add**.

The chime doesn't play while the phone is locked, and Safari doesn't let web apps vibrate for pour cues.

## Run it locally

There is nothing to install or build. Serve the folder with any web server, for example:

```sh
git clone https://github.com/evilmade/Beans-Buddy.git
cd Beans-Buddy
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

| File | What it does |
| --- | --- |
| `index.html` | The whole app: page, styles, drawing and brew logic |
| `manifest.json` | Name, icons and colours for the installed app |
| `sw.js` | Service worker that keeps the app working offline |
| `icon-*.png` | App icons |
| `docs/` | Screenshots for this page |

The site is hosted on GitHub Pages and updates when a change reaches `main`.

## Feedback

Found a bug or have an idea? [Open an issue](https://github.com/evilmade/Beans-Buddy/issues).
