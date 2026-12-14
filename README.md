# Five Stars Hair Masters

A static Astro and TypeScript website for a walk-in barbershop in Preston. The six routes cover the home page, services, lookbook, story, visit information and Cut Finder. All fonts and images are served locally. Cut Finder runs in the browser. A completed card uses a URL fragment to reopen the same choices. A homepage length selection links to the next step using a query parameter. There is no account or customer database. Visitors can explicitly save, copy or share cards.

## Run locally

Use Node.js 24 LTS and npm 11. Open a terminal in this folder, beside `package.json`. In Windows PowerShell, use `npm.cmd` if script execution is restricted.

```sh
npm ci
npm run dev
```

Open the Local URL printed by Astro. The port can change when another server is running. Stop the server with Ctrl+C.

For a Windows session with an older system Node installation, you can use a temporary runtime without changing the system version. These commands use the npm registry and cache.

```powershell
npx.cmd --yes --package=node@24 --package=npm@11 -- npm ci
npx.cmd --yes --package=node@24 --package=npm@11 -- npm run dev
```

## Owner edits

Edit the files below and save as UTF-8. Rebuild and redeploy after any changes. Never edit generated files in `dist`.

| File | What to edit |
| --- | --- |
| [shop.ts](src/data/shop.ts) | Shop name, address, phone, social links, weekly hours, holiday dates, team entries, customer reviews and FAQs |
| [services.ts](src/data/services.ts) | Service descriptions, photo IDs, tips, order, prices and publication flags |
| [photos.ts](src/data/photos.ts) | Gallery titles, descriptions, filter categories, photo IDs, scene descriptions and per-style advice |
| [finder.ts](src/data/finder.ts) | Choices, recommended cuts, styling advice and reference images |

- Enter the telephone in UK domestic format, including the leading zero. The site builds the international dial link and Google Maps destination automatically.
- Enter a service price as a number of pounds without a currency symbol. Leave `price: null` to show “Ask in shop”. Both `confirmed` and `visible` must be true. The home page shows the first three published services. The combined haircut and beard option is pending confirmation.
- Leave `visitDetails` empty until parking, access and a genuine shopfront photo are confirmed. Supply a local image path for the shopfront. The map link uses Google Maps with the configured destination.
- Set each team entry’s name, bio and portrait path, then set `approved` to true for publication. Leave the portrait empty to omit it. Only add approved quotes with an author, source URL and `verified: true` to the reviews list. Empty sections stay hidden. Social links use a label and a URL.
- The recommendation rules use zero-based choice positions. The first matching top is combined with the chosen sides and beard. Update the matching arrays and tests together if reordering options. Keep reference IDs stable so existing Lookbook links continue to work.

## Opening hours

The seven weekly entries run from Monday through Sunday. Use a pair of zero-padded local times such as `['09:00','19:00']`, or `null` to close. The site supports one opening period per day ending that day. The shop is closed at the closing minute.

In `holidays`, replace the commented placeholders with actual local dates in YYYY-MM-DD format. A date mapped to `null` closes that day. A pair of times replaces the regular hours. No bank holiday dates are assumed. Visit Us shows the next seven days. The status uses the visitor’s clock converted to Europe/London, including summer time. It cannot know about unscheduled closures, waiting times or barber availability.

## Photography

All initial photos are AI-generated demonstration assets. [PHOTO-PROMPTS.md](PHOTO-PROMPTS.md) records the built-in imagegen prompts. The photos do not depict this shop, its staff or its work.

1. Obtain permission to use the photos and customer likenesses. Export WebP images with room for cropping. Use a wide landscape shot with space to the left of the customer for the home headline.
2. Replace matching files in [public/photos](public/photos/). Use 1860 × 845 px for `campaign.webp`, a 1280 px wide `campaign-sm.webp` and an 845 px square portrait crop for `campaign-mobile.webp`. Replace the square chair, tools, tea and trim detail photos. Use 1200 px for `hero.webp` and `craft.webp` and 640 px for their `-sm.webp` variants. Use at least 620 px for the eight haircut references. Keep the same filenames and check each crop in the gallery and on a saved Cut Card.
3. Update the alt text and titles in `src/data/photos.ts`. Keep the demo flag on until **all** demonstration imagery is replaced. Then set `demonstration` to false. The social preview uses the hero image.

## Verify and deploy

```sh
npm run check
npm test
npm run build
npm run preview
```

The tests cover UK time changes, holiday exceptions, opening and closing boundaries and all 480 Cut Finder combinations. The hours tests use the original weekly hours, so adjust their expectations if the schedule changes.

The default site address is the private Sites preview. Before public launch set the build environment variable `SITE_URL` to the final HTTPS origin, including the scheme, with no path. You can also edit the fallback in `astro.config.mjs`. This controls canonical links, Open Graph URLs, the sitemap and robots file.

On any static host, choose this folder as the project root, Node 24, install with `npm ci`, build with `npm run build` and publish the contents of `dist/` at the domain root. Enable HTTPS, directory index pages and trailing slashes. No server adapter or API keys are needed. Use HTTPS or localhost for clipboard access. If clipboard access is unavailable the page offers selectable text.

Configure unknown routes to return `404.html` with a 404 status. Check all six URLs, map destination, dial link, holiday status, photo permissions, exported card and metadata on the final host. Review mobile layouts at 320, 375, 390 and 768 px and desktop at 1024 and 1440 px. The Style Lab route remains `/cut-finder/`. Native Share appears only where supported. Check a Lookbook category and combine filters, open a reference, and save a PNG. Test the menu with Escape, the photo viewer with the arrow keys and every Cut Finder step with the keyboard.

## Owner sign-off before launch

- Confirm the telephone, address, postcode, map destination, weekly hours, holiday exceptions and walk-in policy.
- Confirm the menu and prices, especially the combined service. Have the barbers check Cut Finder suggestions.
- Approve team details and any review quotes, photos, credits and social links. No unverified rating, staff detail, opening hours or phone number is included in HairSalon structured data.
- Confirm the public domain and business copy. The demo stays private until the owner chooses to launch it.

Shared typography, colours, spacing and borders are in `src/styles/global.css`. Printed treatments and common editorial components use `src/styles/print.css`. Media tokens are expanded in `postcss.config.mjs`. Reusable components, page files and browser logic live under `src/components`, `src/pages` and `src/lib`.
