# Premier Barbers

The website for Premier Barbers in Rialto, CA. Built with React, Vite and Tailwind CSS.

| Command | What it does |
| --- | --- |
| `npm install` | Installs everything. Run it once |
| `npm run dev` | Runs the site at <http://localhost:5173> while you work on it |
| `npm run build` | Writes the finished site to `dist` |
| `npm test` | Runs the tests |
| `npm run lint` | Checks the code for mistakes |
| `npm run images` | Makes small, fast versions of new photos |

| What | Where |
| --- | --- |
| Pages and sections to build | [docs/sitemap.md](docs/sitemap.md) |
| Business facts, page titles and descriptions | [src/constants/seo.js](src/constants/seo.js) |
| Words, photos and reviews of the home page | [src/constants/home.js](src/constants/home.js) |
| Times and rules of the booking form | [src/utils/booking.js](src/utils/booking.js) |
| Colors, sizes and font names | [src/theme/theme.css](src/theme/theme.css) |
| The Route 66 heading font | [src/theme/fonts.css](src/theme/fonts.css) |
| Buttons, cards, forms and other shared parts | [src/components](src/components), and their styles in [src/theme/global.css](src/theme/global.css) |
| How fast and bouncy things move | [src/constants/motion.js](src/constants/motion.js) |

While `npm run dev` runs, two pages show the shared parts, with switches for the theme and the font. They aren't part of the finished site.

- <http://localhost:5173/primitives>: buttons, the booking form with its lists, calendar and times, cards, alerts and windows
- <http://localhost:5173/components>: the home page in every look, a barber card with a name, the booking confirmation and the appointment details

The look comes from a Figma design.

## Booking is a demo

The booking form works from start to finish, but nothing is saved or sent, and the shop doesn't hear about it. Every day shows the same times, and 11:00 AM is always taken. If the site goes online like this, a customer could think they have an appointment.

## Change the look

Set `data-theme` and `data-font` on `<html>` in [index.html](index.html). The choices are at the top of [src/theme/global.css](src/theme/global.css). Both also work on one section. There is no dark mode.

In components, use the named colors, such as `brand-primary` or `text-secondary`, so they follow the theme. `npm test` fails when a component uses a fixed color.

The address, phone number and hours come from [src/constants/seo.js](src/constants/seo.js), and the header links from [src/constants/navigation.js](src/constants/navigation.js).

## The heading font

The headings use Route 66 NF, a [paid font](https://www.myfonts.com/collections/nicks-fonts-foundry). Its license doesn't let us share the file, so it isn't in Git. Put your licensed copy at `public/fonts/route66-nf.woff2`. Without it, the site works, but the headings show in another font.

## Add a photo

1. Put the JPG or PNG in `src/assets/originals`. Its name becomes the photo's name: `Shop front.jpg` is `shop-front`.
2. Run `npm run images`.
3. Show it with `<Picture name="shop-front" alt="The shop from the street" sizes="100vw" />`.

`originals` stays out of Git, so keep your own copy of those photos.
