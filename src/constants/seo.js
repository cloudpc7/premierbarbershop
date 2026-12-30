// Edit business facts and page copy here; every page's head tags come from this file.
export const site = {
  // The one address search engines list. Every link to the site in this file, the sitemap and robots.txt follows it.
  // premierbarbers66.com doesn't exist yet. Once it opens this site, put it here and publish again.
  url: "https://premierbarbershop.web.app",
  name: "Premier Barbers",
  phone: "+1-909-990-5119",
  email: "premierbarbers66@gmail.com",
  image: "/images/og.jpg", // 1200 x 630, made by "npm run images"
  themeColor: "#141414",
  locale: "en_US",
  imageAlt: "Premier Barbers, a barbershop in Rialto, CA",
  address: {
    streetAddress: "550 W Foothill Blvd",
    addressLocality: "Rialto",
    addressRegion: "CA",
    postalCode: "92376",
    addressCountry: "US",
  },
  hours: [
    { days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], opens: "09:00", closes: "18:00" },
    { days: ["Sunday"], opens: "10:00", closes: "16:00" },
  ],
  services: ["Classic haircut", "Beard trim and shape", "Hot towel shave"],
  social: ["https://www.instagram.com/premier_barbers/"],
  // Ask the shop for these two. Until then, search engines don't get them.
  geo: null, // The pin on the map, with 5 decimals or more, such as { latitude: 34.12345, longitude: -117.12345 }
  priceRange: null, // Such as "$20–$40". Only together with prices on the site
};

export const pages = {
  "/": {
    title: "Barbershop in Rialto, CA for Fades | Premier Barbers",
    description: "Fades, haircuts, beard trims and hot towel shaves at Premier Barbers, 550 W Foothill Blvd, Rialto. Open 7 days a week. Book online or call (909) 990-5119.",
  },
  "/book": {
    title: "Book a Haircut or Shave in Rialto, CA | Premier Barbers",
    description: "Book a haircut, beard trim or hot towel shave at Premier Barbers in Rialto, CA. Pick a service, a day and a time online in a few taps. Open 7 days a week.",
  },
  "/haircuts": {
    title: "Haircuts and Fades in Rialto, CA | Premier Barbers",
    description: "Scissor and clipper cuts with a sharp line-up at Premier Barbers in Rialto. See how taper, low, mid, high and skin fades differ, then book your cut online.",
  },
  "/beard-trims": {
    title: "Beard Trims and Shaping in Rialto, CA | Premier Barbers",
    description: "Beard trims with clean edges, a balanced shape and a conditioning finish at Premier Barbers in Rialto. Find the shape that suits you and book a time online.",
  },
  "/hot-towel-shave": {
    title: "Hot Towel Straight-Razor Shave in Rialto | Premier Barbers",
    description: "A straight-razor shave with a hot towel at Premier Barbers in Rialto, CA. Read how it goes, what to do before you come and how to care for your skin after.",
  },
  "/contact": {
    title: "Hours, Address and Phone in Rialto, CA | Premier Barbers",
    description: "Premier Barbers is at 550 W Foothill Blvd, Rialto, CA 92376. Open Monday to Saturday 9 to 6 and Sunday 10 to 4. Call (909) 990-5119 or book your cut online.",
  },
  "/taper-fade-vs-skin-fade": {
    title: "Taper Fade vs Skin Fade: How to Choose | Premier Barbers",
    description: "A taper keeps some hair at the edges and a skin fade goes down to bare skin. Compare the look, the upkeep and how to ask for each, from a barbershop in Rialto.",
  },
  "/beard-care-after-hot-towel-shave": {
    title: "Beard Care After a Hot Towel Shave | Premier Barbers",
    description: "What to do in the first hour, the first day and the first weeks after a hot towel shave, and how to avoid razor bumps. Tips from Premier Barbers in Rialto, CA.",
  },
  "/book/confirmed": {
    title: "You're booked | Premier Barbers",
    description: "Your appointment details at Premier Barbers.",
    noindex: true,
  },
  "/shop": {
    title: "Bookings | Premier Barbers",
    description: "For the shop: every booking from today on.",
    noindex: true,
  },
};

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

// Structured data describing the shop. It has no reviews: Google doesn't show stars for a business's own.
export function businessSchema(shop = site) {
  return {
    "@context": "https://schema.org",
    "@type": "HairSalon",
    "@id": `${shop.url}/#business`,
    name: shop.name,
    url: shop.url,
    image: shop.url + shop.image,
    telephone: shop.phone,
    email: shop.email,
    address: { "@type": "PostalAddress", ...shop.address },
    openingHoursSpecification: shop.hours.map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: h.days,
      opens: h.opens,
      closes: h.closes,
    })),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Services",
      itemListElement: shop.services.map((name) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name },
      })),
    },
    sameAs: shop.social,
    ...(shop.geo && { geo: { "@type": "GeoCoordinates", ...shop.geo } }),
    ...(shop.priceRange && { priceRange: shop.priceRange }),
  };
}

// Returns the <head> tags for one page
export function renderHead(path) {
  const page = pages[path];
  if (!page) throw new Error(`No SEO entry for ${path}`);
  const url = site.url + path;
  const image = site.url + site.image;
  const meta = (key, name, value) => `<meta ${key}="${name}" content="${esc(value)}">`;
  return [
    `<title>${esc(page.title)}</title>`,
    meta("name", "description", page.description),
    meta("name", "robots", page.noindex ? "noindex, follow" : "index, follow"),
    meta("name", "theme-color", site.themeColor),
    `<link rel="canonical" href="${url}">`,
    meta("property", "og:type", "website"),
    meta("property", "og:site_name", site.name),
    meta("property", "og:title", page.title),
    meta("property", "og:description", page.description),
    meta("property", "og:url", url),
    meta("property", "og:locale", site.locale),
    meta("property", "og:image", image),
    meta("property", "og:image:width", 1200),
    meta("property", "og:image:height", 630),
    meta("property", "og:image:alt", site.imageAlt),
    meta("name", "twitter:card", "summary_large_image"),
    meta("name", "twitter:title", page.title),
    meta("name", "twitter:description", page.description),
    meta("name", "twitter:image", image),
    path === "/" ? `<script type="application/ld+json">${JSON.stringify(businessSchema()).replace(/</g, "\\u003c")}</script>` : "",
  ].filter(Boolean).join("\n");
}

// The pages search engines may list. Without a date of the last change: a date that is wrong is worse than none.
export function renderSitemap() {
  const addresses = Object.keys(pages).filter((path) => !pages[path].noindex);
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...addresses.map((path) => `  <url><loc>${site.url}${path}</loc></url>`),
    "</urlset>",
    "",
  ].join("\n");
}

export const renderRobots = () => `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`;
