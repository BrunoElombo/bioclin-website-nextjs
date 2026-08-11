# Bioclin

Bilingual (FR / EN) vitrine site for **Bioclin**, a clinical analysis laboratory.
Next.js 15 (App Router) + Tailwind CSS v4, built headless: every string lives in a
locale dictionary, so the presentation layer is decoupled from the source of content.

## Run

```bash
npm install
npm run dev
```

Then open http://localhost:3001 — `/` always redirects to `/fr`. French is the
site's language, not a fallback; English lives at `/en` and is one click away in
the switcher.

## Structure

```
app/
  [locale]/
    layout.js    Fonts, per-locale metadata + hreflang, JSON-LD, skip link
    page.js      Section composition
  globals.css    Tailwind v4 @theme — palette, φ scales, marquee
  robots.js      robots.txt
  sitemap.js     sitemap.xml, one entry per locale
  icon.png       Favicon, generated from assets/logo.jpg
  apple-icon.png Touch icon, same source, flattened onto white
  opengraph-image.png  1200x630 social card
site.config.js   siteUrl (NEXT_PUBLIC_SITE_URL), used by metadata + JSON-LD
middleware.js    Sends locale-less URLs to /fr
i18n/
  config.js      Locale registry + switchLocalePath()
content/
  index.js       getDictionary(locale) — the single content entry point
  fr.js          <- every French string
  en.js          <- every English string
  images.js      <- every image URL (placeholders, see Photography)
assets/
  logo.jpg       The brand logo as supplied, 200x200 (source of truth)
public/
  logo-mark.png  Mark only, white background converted to alpha
  logo.png       Full lockup, transparent, used by JSON-LD and the OG card
components/
  Navbar.js            Utility strip, sticky header, mobile sheet (client)
  LanguageSwitcher.js  FR/EN segmented toggle, real links (client)
  Hero.js              Full-bleed photograph, scrim, headline, dual CTA, stats
  TrustBar.js          Partner names, infinite one-line marquee
  Audiences.js         Patient / physician / company segmentation
  Services.js          Eight-discipline grid (4 columns, 2 rows)
  WhyBioclin.js        Differentiators, biologist photograph, opening hours
  Process.js           Four-step patient journey
  GoogleReviews.js     Rating summary + review marquee (placeholder data)
  CallToAction.js      Plum prefooter panel
  Footer.js            Contact, Facebook, link columns, language switcher
  Icon.js              Lucide registry (one icon family, one stroke width)
  GoogleMark.js        Google's four-colour "G"
  Logo.js              Logo mark + type-set wordmark
```

## Bilingual architecture

Every page lives under `/<locale>`. `middleware.js` sends anyone who arrives
without one to `/fr` — the default is the laboratory's language, not the
visitor's browser setting, so an English-language browser in Yaoundé still lands
on the French page. `generateStaticParams` prerenders both locales. The
language switcher renders two real `<a>` links (crawlable, openable in a new tab)
rather than a JS-only toggle, and swaps only the locale segment of the current
path.

`content/fr.js` and `content/en.js` are structurally identical — same keys, same
array lengths, same order. Components read one shape and never branch on locale,
so adding a third language is one dictionary plus one line in `i18n/config.js`.

`getDictionary()` is already async, so backing it with a CMS means editing that
one file:

```js
// content/index.js
export async function getDictionary(locale) {
  const res = await fetch(`${process.env.CMS_URL}/site?locale=${locale}`, {
    next: { revalidate: 3600 },
  });
  return res.json();
}
```

## Brand assets

`assets/logo.jpg` is the logo as supplied: a 200x200 raster, ribbon-sphere mark
above a "BIOCLIN" wordmark, on solid white. Three things follow from that.

The mark is cropped out and its white background converted to alpha, so it can
sit on the plum utility strip and the petrol footer as well as on white. The
threshold is a ramp rather than a cut, which keeps the antialiased edges of the
ribbon smooth instead of jagged.

The wordmark beside it is **type, not image**. At header size the logo's own
lettering would render about six pixels tall; setting it in Figtree keeps it
sharp at any size and lets it invert for dark grounds, which a JPEG cannot do.

The favicon and touch icon use the mark alone, because the full lockup is
illegible at 16px. The touch icon is flattened onto white, since iOS composites
transparency against black.

To regenerate all five derivatives after replacing `assets/logo.jpg`, run the
snippet in `scripts/logo.md`. Note the ceiling: a 200px source cannot be
enlarged. Anything bigger than the current header mark needs vector art (SVG),
which would also let `Logo.js` drop `next/image` entirely.

## Photography — placeholders

Every image URL in the site comes from `content/images.js`; no component holds
one. Alt text stays in the locale dictionaries, because it is translated and the
URL is not.

The current set is **Unsplash placeholders**: two biologists examining sample
tubes behind the hero, one photograph per audience card, a microscope review in
the "Notre exigence" band, six portraits on the review cards. The laboratory is
in Yaoundé, so the people in them are Black, women and men, in every slot.

Every candidate was looked at before being chosen. An Unsplash ID says nothing
about what it shows, and the first shortlist for this site included a beach
resort and an operating theatre. Budget for the same check when swapping any of
them.

To go live, replace the values in that one module with local paths
(`/photos/hero.jpg` under `public/`) or CMS URLs; nothing in `components/`
changes, and the `images.remotePatterns` entry in `next.config.mjs` can then go.

Sources are requested at roughly twice their largest rendered size and
`next/image` takes it from there. The hero picture is chosen for its right half:
that is the only region the scrim leaves legible, so that is where the
photograph has to say "medical analysis".

## Marquee

Two bands scroll forever in one line: the partner strip and the review cards.
Both use `.marquee` / `.marquee-track` from `globals.css`.

The track holds its list twice and travels exactly -50%, so the second copy
lands where the first began and the loop has no seam. That only holds if every
cell is the same total width, which is why the spacing lives in each item's
padding rather than in a `gap` on the track: a gap sits between items but not
after the last one, and half a track would no longer equal a whole number of
cells.

The duplicated half is `aria-hidden`, so the names and reviews are announced
once. The edges are faded with `mask-image` rather than a gradient overlay, so
the fade works on whatever ground the band sits on. Both bands are full-bleed,
outside `.shell`, so content fades into the page edge rather than into a gutter.

Motion stops on hover and on keyboard focus, and `prefers-reduced-motion`
replaces the animation with a scrollable row. Note the residual gap against WCAG
2.2.2: neither is a control, so a visible pause button is the fully compliant
answer if this content ever stops being decorative.

## SEO

- `site.config.js` holds `siteUrl`. **Set `NEXT_PUBLIC_SITE_URL` at deploy
  time**; canonical links, `hreflang`, `og:image` and the JSON-LD `@id` are all
  built from it, and the local fallback is not your domain.
- Per-locale `title`, `description`, `keywords`, canonical, `hreflang` pairs,
  Open Graph and a `summary_large_image` Twitter card.
- `app/robots.js` and `app/sitemap.js` generate `robots.txt` and `sitemap.xml`;
  the sitemap restates the locale alternates where crawlers look first.
- A `MedicalClinic` JSON-LD block carries the address, phone, email, Facebook
  profile, opening hours and all eight disciplines, which is what earns a local
  business its map panel.

What the structured data deliberately omits is `aggregateRating`. The ratings on
the page are placeholders, and publishing them as structured data would file a
fake review score with Google. Add it in the same commit that wires up the real
feed, not before.

## Performance

- **Fonts.** Both families are variable, so no `weight` list is passed: one file
  per family covering the whole axis, instead of one static cut per weight.
- **Images.** AVIF first (roughly 20-30% below WebP at the same quality; the
  hero lands at 54KB against 215KB), a `deviceSizes` list trimmed to the width
  of the largest source so the top breakpoints stop requesting upscales, and a
  one-year `minimumCacheTTL` on the immutable derivatives.
- **Client payload.** `Navbar` is the only client component on the page, so it
  is handed the four dictionary slices it reads. Passing the whole `dict` would
  serialise every service and review into the RSC payload as well as the HTML.
- `optimizePackageImports` collapses `lucide-react` into one shared chunk.

## Google reviews — placeholders

`components/GoogleReviews.js` is a working mock of the widget: aggregate score,
star fill, and six cards on an infinite one-line marquee. **The reviews, the
names and the portraits are all invented**, so `reviews.disclaimer` says so on
the page in both locales — delete that string at the same time as the fake data,
not before.

Wiring real data means replacing `reviews.summary` and `reviews.items` with the
Google Places API `rating`, `user_ratings_total` and `reviews` fields (the API
returns five reviews at most; anything more needs a cached pull). `reviews.cta.href`
should become the listing's own `https://g.page/r/<place-id>` link.

Stars are drawn as a clipped overlay so 4.8 lands mid-star instead of rounding
up, and they are `aria-hidden`: the score is always also present as text, since
colour and shape alone cannot carry it (WCAG 1.4.1).

## Design system

### Palette — 60 / 30 / 10

| Share | Token family | Base | Where it lands |
| --- | --- | --- | --- |
| **60%** | `brand-*` | `#1A5E80` petrol blue | Page canvas tints, body and heading ink, secondary buttons, links, most icons, the footer band |
| **30%** | `deep-*` | `#56295C` plum | Top utility strip, the "Notre exigence" band, the prefooter panel, supporting chips |
| **10%** | `accent-*` | `#DA5274` rose | One CTA per screen, section rules, stat numerals, checkmarks, focus ring |

Each hue is expanded into an 11-step ramp on its own H/S, so tints stay in the
family. Contrast is verified against WCAG 2.1 AA:

| Pair | Ratio |
| --- | --- |
| `brand-600` on white | 7.10:1 |
| `deep-600` on white | 11.25:1 |
| `ink` on `canvas` | 13.80:1 |
| `ink-muted` on `canvas` | 5.15:1 |
| white on `deep-900` | 16.37:1 |

`#DA5274` itself is 3.86:1 on white — enough for large text, marks and 3:1 UI
borders, short of the 4.5:1 body-copy threshold. Solid rose buttons with white
labels therefore use `accent-600` (`#D53960`, 4.58:1), a shade the eye reads as
the same rose. On dark grounds the rose lightens one step to `accent-300`, which
reads at 8.4:1 on `brand-950` where `accent-400` sits at 4.5:1.

Two colours sit outside the palette on purpose, both in the reviews block:
Google's four-colour "G" and its rating amber `#F4B400`. A review widget has to
be recognisable as Google's; everything around it stays in the system, which is
what keeps the section from reading as a foreign embed.

Over the hero photograph, contrast is the scrim's job rather than the image's —
the picture is a placeholder and the next one will be exposed differently. A
flat wash dark enough for body copy over a bright lab (~77%) would leave nothing
to look at, so it is split: opaque petrol under the column of text, thinning to a
quarter at the right edge, plus a vertical ramp that dissolves the photograph
into solid petrol at the floor so the stats row can sit on it unboxed. Narrow
screens have no spare right edge to trade, so there the wash goes flat.

### Geometry — the golden ratio

Every size step is a power of φ (1.618):

- **Type** — ratio √φ = 1.272 per step, φ at the display jumps:
  `caption 0.786 · small 0.886 · body 1 · lead 1.128 · title 1.272 · heading 1.618 · section 2.058 · hero 2.618 · display 3.33 · mega 4.236` rem.
  Body leading is 1.618.
- **Space** — `phi-0…phi-6`: `0.382 · 0.618 · 1 · 1.618 · 2.618 · 4.236 · 6.854` rem.
  `.band` (section rhythm) and `.shell` (container + gutters) are built from them.
- **Radius** — `phi-1…phi-4`: `0.618 · 1 · 1.618 · 2.618` rem.
- **Layout** — golden splits: the "why" band is `1fr / 1.618fr`, the footer is
  `1.618fr 1fr 1fr 1.272fr`, the hero's copy column is 61.8% of the band and the
  audience photographs are cropped to φ.

Type: **Figtree** for headings and UI, **Noto Sans** for body. Quotation marks
come from the document language rather than the markup — a `<q>` in a review card
sets itself with spaced guillemets under `/fr` and curly quotes under `/en`, so
the component never hard-codes a glyph.

Accessibility baseline: skip link, 3px focus rings, ≥44px touch targets, status
communicated by text as well as colour, `prefers-reduced-motion` honoured,
`hreflang` pairs on both locales, decorative photography given empty `alt`.
