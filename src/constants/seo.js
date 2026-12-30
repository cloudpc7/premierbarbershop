// Edit business facts and page copy here; every page's head tags come from this file.
export const site = {
  url: "https://premierbarbers66.com",
  name: "Premier Barbers",
  phone: "+1-909-990-5119",
  email: "premierbarbers66@gmail.com",
  image: "/images/og.jpg", // 1200 x 630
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
};

export const pages = {
  "/": {
    title: "Premier Barbers | Barbershop in Rialto, CA",
    description: "Fades, haircuts, beard trims and hot towel shaves at Premier Barbers, 550 W Foothill Blvd, Rialto. Book your cut online or call (909) 990-5119.",
  },
  "/book": {
    title: "Book a Haircut in Rialto, CA | Premier Barbers",
    description: "Pick a service, barber, date and time at Premier Barbers in Rialto. Book your haircut, beard trim or hot towel shave online.",
  },
  "/book/confirmed": {
    title: "You're booked | Premier Barbers",
    description: "Your appointment details at Premier Barbers.",
    noindex: true,
  },
};

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

// Structured data describing the shop
export function businessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "HairSalon",
    "@id": `${site.url}/#business`,
    name: site.name,
    url: site.url,
    image: site.url + site.image,
    telephone: site.phone,
    email: site.email,
    address: { "@type": "PostalAddress", ...site.address },
    openingHoursSpecification: site.hours.map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: h.days,
      opens: h.opens,
      closes: h.closes,
    })),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Services",
      itemListElement: site.services.map((name) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name },
      })),
    },
    sameAs: site.social,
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
    path === "/" ? `<script type="application/ld+json">${JSON.stringify(businessSchema()).replace(/</g, "\\u003c")}</script>` : "",
  ].filter(Boolean).join("\n");
}
