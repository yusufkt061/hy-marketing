# HY Marketing website

A one-page site that does one thing: gets local business owners to contact you.

## Files

| File | What it is | Do you edit it? |
|---|---|---|
| `content.js` | **Every word and price on the site** | Yes, this is the one |
| `index.html` | Page layout, hero illustration, browser-tab title | Rarely |
| `styles.css` | Colors, fonts, spacing | Only to change the accent color |
| `app.js` | Builds the page from `content.js` and runs the form | No |
| `videos/` | Put your video files here | Yes |

## Change text or prices

Open `content.js`, change what's between the quotes, save, refresh. Prices are plain numbers (`1000`, not `"$1,000"`); the site adds the `$` and comma.

Things still marked `// PLACEHOLDER` in that file:

- `instagramHandle` and `instagramUrl`: your real Instagram
- `email`: where form messages go
- `caseStudy.client`, `caseStudy.period`, and the before/after numbers in `caseStudy.stats`
- `founding.spotsTaken`: bump it to 1, 2, 3 as you sign founding clients. At 3 the offer shows as full and comes out of the form's package list.

## Add your videos

The "Our work" section is switched off for now. When you have videos, set `showWork: true` in `content.js` and it comes back, with its link in the top menu.

1. Export vertical 9:16 MP4s, ideally under 15 MB each.
2. Drop them in the `videos` folder.
3. In `content.js`, set the `video` for that spot, for example `video: "videos/case-study-1.mp4"`. You can also set `poster` to a JPG cover image.

The "Coming soon" tag goes away on any spot that has a video. Videos play muted while on screen; tapping one turns the sound on.

## Make the contact form send to your inbox

Out of the box, pressing the button opens the visitor's own email app with their details already filled in, addressed to your `email`. That works, but some visitors won't follow through. To get submissions directly:

1. Make a free form at [formspree.io](https://formspree.io) (or any similar service that gives you a form URL).
2. Paste its URL into `formEndpoint` in `content.js`, for example `formEndpoint: "https://formspree.io/f/abcdwxyz"`.

## Change the accent color

In `styles.css`, change `--acc` (main color) and `--acc-dk` (a darker shade of it) at the top.

## Putting it online

It's plain HTML, so any static host works. For example:

- **Netlify Drop**: drag this folder onto app.netlify.com/drop.
- **GitHub Pages**: Settings → Pages → Deploy from a branch → `main`, `/ (root)`.

Then connect your own domain in that host's settings.
