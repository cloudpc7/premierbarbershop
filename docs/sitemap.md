# Premier Barbers site map

| Page | URL | Sections | Search engines |
|---|---|---|---|
| Home | `/` | Hero, Services (`#services`), Why us, Barbers (`#barbers`), Reviews (`#reviews`), Booking banner, Footer | Index |
| Haircuts and fades | `/haircuts` | What it includes, kinds of fades, what to tell your barber, how often, Read next | Index |
| Beard trims and shaping | `/beard-trims` | What it includes, shapes, before, between visits, Read next | Index |
| Hot towel shave | `/hot-towel-shave` | How it goes, before, after, Read next | Index |
| Contact | `/contact` | Opening hours, address, phone, email and social media | Index |
| Guide: taper fade vs skin fade | `/taper-fade-vs-skin-fade` | Short answer, both fades, comparison, how to ask, Read next | Index |
| Guide: beard care after a shave | `/beard-care-after-hot-towel-shave` | First hour, first day, growing back, razor bumps, Read next | Index |
| Book | `/book` | Service, barber, date, time, name, phone (with date picker and error states) | Index |
| Booked | `/book/confirmed` | Appointment summary, Call the shop, Change or cancel, Back to home | Noindex |
| Bookings | `/shop` | For the shop: the bookings by day. No link leads here, and there is no sign-in yet | Noindex |

The last column is for after launch. Until then, [firebase.json](../firebase.json) keeps the whole site out of search engines.

## Navigation
- Header: Services, Barbers, Reviews, Contact (`/contact`), Book now (`/book`)
- Mobile menu: the same links
- Footer: hours, address, the service pages, the guides, phone, email, Instagram
- Home: each service name leads to its page. Each guide leads to the service it is about

## Flow
Home, a service page or a guide -> Book -> Booked -> Home (or back to Book to change)
