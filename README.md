# Premier Barbers

The website for Premier Barbers in Rialto, CA. Built with React, Vite and Tailwind CSS.

| Command | What it does |
| --- | --- |
| `npm install` | Installs everything. Run it once |
| `npm run dev` | Runs the site at <http://localhost:5173> while you work on it |
| `npm run build` | Writes the finished site to `dist` |
| `npm test` | Runs the tests |
| `npm run lint` | Checks the code for mistakes |
| `npm run images` | Makes small, fast versions of new photos, and the picture that shows with a shared link |
| `npm run build:online` | Writes the version to publish to `dist-online` |
| `npm run deploy` | Builds that version, publishes it to Firebase Hosting and checks it there |
| `npm run test:live` | Only checks the published site: its pages, links and headers, and what search engines see |
| `npm run emulators` | Builds the site and runs it with its database on this computer, like Firebase would |
| `npm run test:hosting` | Checks the addresses and headers in Firebase's emulator. Run `npm run build` first |
| `npm run test:firestore` | Checks who can open the database, in Firebase's emulator |

| What | Where |
| --- | --- |
| Pages and sections to build | [docs/sitemap.md](docs/sitemap.md) |
| Business facts, page titles and descriptions, and the site's address | [src/constants/seo.js](src/constants/seo.js) |
| Words, photos and reviews of the home page | [src/constants/home.js](src/constants/home.js) |
| Words of the service pages and the guides | [src/constants/services.js](src/constants/services.js) and [src/constants/guides.js](src/constants/guides.js) |
| Links in the header and the footer | [src/constants/navigation.js](src/constants/navigation.js) |
| Times and rules of the booking form | [src/utils/booking.js](src/utils/booking.js) |
| Hosting settings and emulator ports | [firebase.json](firebase.json) |
| Who can open the database | [firestore.rules](firestore.rules) |
| The site's connection to the database | [src/firebase.js](src/firebase.js) and [src/utils/saveBooking.js](src/utils/saveBooking.js) |
| Where bookings are kept | [src/utils/bookingStore.js](src/utils/bookingStore.js) |
| The shop's live bookings | [src/firebaseShop.js](src/firebaseShop.js) and [src/utils/shopBookings.js](src/utils/shopBookings.js) |
| Colors, sizes and font names | [src/theme/theme.css](src/theme/theme.css) |
| The fonts | [src/theme/fonts.css](src/theme/fonts.css) |
| Buttons, cards, forms and other shared parts | [src/components](src/components), and their styles in [src/theme/global.css](src/theme/global.css) |
| How fast and bouncy things move | [src/constants/motion.js](src/constants/motion.js) |

While `npm run dev` runs, two pages show the shared parts, with switches for the theme and the font. They aren't part of the finished site.

- <http://localhost:5173/primitives>: buttons, the booking form with its lists, calendar and times, cards, alerts and windows
- <http://localhost:5173/components>: the home page in every look, a barber card with a name, the booking confirmation and the appointment details

The look comes from a Figma design.

## Booking is a demo

Where a booking goes depends on where the site runs. [src/utils/bookingStore.js](src/utils/bookingStore.js) decides that.

- **On this computer:** in a database that only runs here, so start the site with `npm run emulators`. With `npm run dev` or `npm run preview` alone, the form says that the booking wasn't saved.
- **On the published site:** in the visitor's own browser, because there is no online database yet. The names and phone numbers never leave that browser, and the shop's page only shows the bookings that were made in it.

Also good to know:


- **See the bookings** on the shop's own page: see below. On this computer, they are gone once you stop the emulators.
- **Changing a booking** replaces it. There is no way to cancel on the site yet.
- **The times are made up:** every day shows the same ones, 11:00 AM is always taken, and a booked time stays open for others.
- **Nobody gets a message** about a booking, not the shop and not the customer.

## The published site

<https://premierbarbershop.web.app>, with the shop's page at <https://premierbarbershop.web.app/shop>. It is on Firebase Hosting, in the project `premierbarbershop`.

**Every push to `main` publishes the site.** GitHub runs [publish.yml](.github/workflows/publish.yml): it tests the site, publishes it and checks it there, which takes a few minutes. If a test fails, the published site stays as it was, and GitHub sends an email. The [Actions page](https://github.com/cloudpc7/premierbarbershop/actions) shows every run, and its "Run workflow" button publishes again without a change.

GitHub signs in as `github-publish@premierbarbershop.iam.gserviceaccount.com`, which may only publish to Hosting. There is no key to keep safe: Google checks that the request comes from the `main` branch of this repo.

To publish from this computer instead, run `npm run deploy`. That needs the Firebase account that owns the project: `npx firebase login:use` with its email address picks it for this folder. To take the site offline, run `npx firebase hosting:disable --project online`. The next push puts it back, unless you turn off the workflow on the Actions page first.

[scripts/online.js](scripts/online.js) takes the paid font out of it, which the site doesn't use: see [The fonts](#the-fonts).

## Search engines

**The whole site stays out of Google until launch.** A customer who finds the demo could think they booked, while the shop doesn't hear about it. Everything else is ready. To let Google list the site:

1. Make sure that the shop gets the bookings.
2. Take the line with `X-Robots-Tag` out of [firebase.json](firebase.json).
3. Push that to `main`. The workflow publishes it, and checks that the line is gone from the published site.

`/shop` and `/book/confirmed` stay out after that too, because they have `noindex: true` in [src/constants/seo.js](src/constants/seo.js).

- **The address:** `site.url` in [src/constants/seo.js](src/constants/seo.js) is the one that search engines list. The sitemap, `robots.txt`, share tags and structured data all follow it. Once the shop has its own domain, connect it in the Firebase console, change `site.url` and publish.
- **The text:** `npm run build` puts the text of each page in its HTML file, with [scripts/prerender.js](scripts/prerender.js) and [src/entry-server.jsx](src/entry-server.jsx). A page may not depend on the date, the window or saved data while it first shows, because the build has none of those.
- **Titles and descriptions:** 50 to 60 and 150 to 160 characters. `npm test` checks that.
- **Still missing, because only the shop knows:** the pin on the map and the price range (`geo` and `priceRange` in [src/constants/seo.js](src/constants/seo.js)), prices, the barbers' names, whether walk-ins are welcome, and newer reviews and photos. Pages for prices, the barbers, questions and recent work need those first.
- **Google Search Console:** once Google may list the site, add the address there and send in `/sitemap.xml`, to see how Google lists the site.

To add a page to read, put it in [src/constants/services.js](src/constants/services.js) or [src/constants/guides.js](src/constants/guides.js), its link in [src/constants/navigation.js](src/constants/navigation.js), and its title and description in [src/constants/seo.js](src/constants/seo.js).

## The shop's page

`/shop`, such as <http://localhost:5010/shop>, shows every booking from today on. A new one appears by itself, so in a demo you can keep this page open next to the booking form. Nothing on the site links to it, and search engines are asked not to list it.

There is no sign-in yet, so the page opens for anyone. That is safe because the published site keeps bookings in the browser they were made in. The database on this computer accepts the page as the shop, but a real one online wouldn't: there, nobody can read bookings, with their names and phone numbers, until the shop has an account.

The page only shows bookings. Changing or removing one, for example after a customer calls, isn't possible there yet.

## Firebase

`npm run emulators` needs Java 25 or newer, but no Firebase account. It opens:

- <http://localhost:5010>: the finished site, and the shop's page at <http://localhost:5010/shop>
- <http://localhost:4010>: Firebase's own screen, to see what is in the database

It uses its own ports, so it can run next to the emulators of another project.

On this computer, the project is called `demo-premierbarbershop`. Firebase never puts a project that starts with `demo-` online, so the emulators can't reach a real one. The published site is in the project `premierbarbershop`, which only has hosting. To give it a real database, turn on Firestore in the Firebase console, and then:

1. Put the settings of that project in [src/firebase.js](src/firebase.js), and publish [firestore.rules](firestore.rules) to it.
2. Take the emulator addresses out of [src/firebase.js](src/firebase.js) and [src/firebaseShop.js](src/firebaseShop.js).
3. In `connect-src` in [firebase.json](firebase.json), swap `http://127.0.0.1:8090` for `https://firestore.googleapis.com`.
4. Let [src/utils/bookingStore.js](src/utils/bookingStore.js) use the database everywhere, add a sign-in to the shop's page, and give the shop's account the custom claim `shop: true` with the Firebase Admin SDK. Without that claim, an account can't see any booking.
5. Add App Check. Without it, anyone could fill the database with made-up bookings.

## Change the look

Set `data-theme` and `data-font` on `<html>` in [index.html](index.html). The choices are at the top of [src/theme/global.css](src/theme/global.css). Both also work on one section. There is no dark mode.

In components, use the named colors, such as `brand-primary` or `text-secondary`, so they follow the theme. `npm test` fails when a component uses a fixed color.

The address, phone number and hours come from [src/constants/seo.js](src/constants/seo.js), and the header links from [src/constants/navigation.js](src/constants/navigation.js).

## The fonts

All fonts come from the site itself. DM Sans, for the text, and Bebas Neue, for the headings, are free and come with `npm install`.

The design has Route 66 NF for the headings. That is a [paid font](https://www.myfonts.com/collections/nicks-fonts-foundry) that needs a license for the site's address, so the site uses Bebas Neue everywhere. To switch once there is a license:

1. Put the file at `public/fonts/route66-nf.woff2`. It stays out of Git, because the license doesn't let us share it.
2. In [index.html](index.html), change `data-font` to `premier`, and the address of the Bebas Neue file to `/fonts/route66-nf.woff2`.
3. Take `node scripts/online.js` out of `build:online` in [package.json](package.json).

## Add a photo

1. Put the JPG or PNG in `src/assets/originals`. Its name becomes the photo's name: `Shop front.jpg` is `shop-front`.
2. Run `npm run images`.
3. Show it with `<Picture name="shop-front" alt="The shop from the street" sizes="100vw" />`.

`originals` stays out of Git, so keep your own copy of those photos.
