# Opala Kuleana - Status

## Done
- Site simplified from 63 to 5 pages (Jekyll + GitHub Pages)
- 51 redirects via jekyll-redirect-from
- Content humanization from founder interview
- Hero image updated to new OK Junk Removal truck photo
- Google Preferred Sources button removed from navbar
- GSC script updated with --submit flag for URL indexing
- 7 large-job scenario pages targeting high-value cleanout customers
- OK Junk Removal landing page for truck-branding search traffic
- All prices removed - free on-site estimates only
- Fixed mobile nav close bug (z-index + overlay tap-to-close)
- GSC 90-day buyer-intent keyword analysis completed (2026-11-25)
- Strengthened /appliance-removal-oahu/ — new title, service areas section, 2 new FAQs
- Rewrote meta descriptions for homepage and /construction-debris-removal-oahu/ (CTR optimization)
- Published blog post: "Can You Throw Electronics in the Trash in Hawaii?"
- Clarified donation language across 4 files (FAQ, estate cleanout, appliance removal, blog post) to prevent customer confusion about free drop-offs
- Fixed founding year 2005 → 2025 in meta descriptions and body text (index.html, about.md, ok-junk-removal.html), added foundingDate to JSON-LD
- Removed branch protection on main — direct push workflow restored
- Built 10 town pages (5 new: Honolulu, Kaneohe, Mililani, Aiea, Waipahu; 5 rewrites: Kailua, Pearl City, Kapolei, Ewa Beach, Hawaii Kai) — all live as of 2026-12-08
- Updated hours to 7 days a week across contact.html, default.html footer, and services.html FAQ
- Moved /service-areas/honolulu/, /service-areas/kailua/, /service-areas/kaneohe/ redirects to their respective town pages
- Converted 5 area-tag spans to anchor links in index.html; updated footer links in default.html
- Compressed all town page images to web size (100-200KB at 1200px wide)
- Fixed Pearl City image: re-tracked as lowercase .jpg in git (was .JPG, breaking GitHub Pages Linux)
- Converted kaneohe-junk-removal.heic to web JPG using ffmpeg; activated figure block
- Added real figcaptions to all 10 town pages based on actual photo content
- Blocked CLAUDE.html and STATUS.html from indexing via robots.txt
- All 10 URLs submitted to GSC for indexing; sitemap already present from July
- Removed GSAP entirely — all animations replaced with plain CSS/JS (2026-12-25)
- Fixed hero CTA buttons, nav CTA, and mobile menu buttons invisible after page load
- Fixed FAQ aria-expanded not updating on open/close — now correctly "true"/"false"
- Removed novalidate from contact form and homepage form — required fields now enforced
- CLAUDE.md and STATUS.md excluded from Jekyll build and sitemap via _config.yml
- Replaced 3.9 MB hero truck photo with optimized WebP srcset: mobile portrait crop 71 KB, desktop WebP 100-216 KB, JPEG fallback 171 KB (2026-12-25)
- Phase 1-4 lead capture + SEO: GA4 phone_click tracking (4 locations), AJAX form submission with generate_lead + AW conversion, double-submit guard, same-day policy standardized, place names removed (22 pages), service order fixed (Estate Cleanouts first), hero label contrast fixed (WCAG AA), internal links added (estate guide, commercial, hot tub on Honolulu page) — 190/190 Puppeteer tests passed (2026-12-25)
- Fixed page title pipe-separator bug: jekyll-seo-tag markdownify strips | characters; replaced with - in 13 pages (homepage, 10 city pages, furniture, ok-junk-removal) -- live titles verified (2026-12-25)
- Added /dirt-rock-concrete-hauling-oahu/ service page; cross-links from construction-debris, renovation, yard-waste, services grid (2026-12-25)

## In Progress
- GSC buyer-intent action plan — Phase 1 + 2 complete (2026-12-11), Phase 3 (blog posts) or Phase 4 (town page internal links) next

## Blocked
- kaneohe-junk-removal.heic in repo root needs converting to JPG before use (see Done entry 2026-12-08)

## Next

### 1. Google Reviews on the Homepage
- Replace placeholder testimonial cards (Maria K., David L., Sarah M.) with real customer reviews
- Neal to supply review text, reviewer first name, and location
- Optional: embed Google review widget or link to Google Maps listing

### 2. Big Website Prompt — remaining items
- See "Fix opalakuleana.com: lost leads, exposed files, speed and search" for full scope
- Speed: page speed audit (LCP, CLS, TBT) — hero image improved, further gains possible
- Search: GSC phases 3-7 below

### GSC Buyer-Intent Action Plan (2026-12-11)

### Phase 1: Title/Meta Rewrites (6 pages) - COMPLETE (14a947c, 2026-12-11)
- [x] Mattress page — title: "Mattress & Box Spring Removal Oahu | Pearl City, Kaneohe, Kailua"; meta: add town names + "box spring"
- [x] Construction debris page — title: "Construction Debris Removal Oahu | Mililani, Kaneohe, Pearl City"; meta: add town names
- [x] Yard waste page — title: "Yard Waste & Green Waste Removal Oahu | Kaneohe, Kailua, Pearl City"; meta: add "green waste" + town names
- [x] Furniture page — title: "Furniture & Couch Removal Oahu | Same-Day Pickup"; meta: add "couch" + town names
- [x] Appliance page — meta: lead with "appliance haul away", add Honolulu
- [x] Homepage — title: "Oahu Junk Removal | Free Estimates | ʻŌpala Kuleana" (add brand name)

### Phase 2: Service Areas Sections (6 service pages) - COMPLETE (8fef717, 2026-12-11)
- [x] Add H2 "Service Areas on Oahu" section with town names + links to town pages on: mattress, construction debris, yard waste, furniture, appliance, e-waste pages

### Phase 3: Blog Posts (3 new)
- [ ] "How to Dispose of a Mattress on Oahu" — targets hawaii/oahu mattress disposal queries (19 impr)
- [ ] "Green Waste Disposal Options on Oahu" — targets 15+ green waste variants (40+ impr)
- [ ] "Construction Debris Disposal Rules on Oahu" — targets construction cleanup queries

### Phase 4: Internal Linking
- [ ] Add contextual service-page links from all 10 town pages (kaneohe→mattress/yard/construction/ewaste, etc.)
- [ ] Verify blog→service page links are in place
- [ ] Add more visible homepage links to construction debris and storage unit pages

### Phase 5: FAQ Additions (5 service pages)
- [ ] Yard waste: "Do you pick up green waste?" + "Can you haul tree branches and stumps?"
- [ ] Construction debris: "Do you do post-construction cleanup?"
- [ ] Mattress: "Do you remove box springs too?"
- [ ] Estate cleanout: "Do you clean out homes near me?"
- [ ] Storage unit: "Can you help me vacate a storage unit?"

### Phase 6: Keyword Gap Content
- [ ] Add "Refrigerator and Freezer Removal" H2 to appliance page
- [ ] Add "junk removal services" / "junk removal company" to homepage body copy
- [ ] Add "old appliance removal" / "pick up old appliances" to appliance page

### Phase 7: Monitor
- [ ] Track CTR changes on homepage + construction debris after meta rewrites
- [ ] Track appliance page impressions for city-name queries
- [ ] Monitor "opala" navigational query bleed (700+ impressions, not our customers)

### Other Pending
- Replace placeholder testimonials with real customer reviews
- Consider adding sticky mobile call/estimate bar
- Use extra images in assets/images/ for service page content
