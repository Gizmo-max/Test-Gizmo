# Local SEO Strategy for Bob's Big Duct HVAC
**Prepared by**: SEO & Lead Gen Specialist  
**Date**: 2026-06-19

---

## 1. Target Service Areas & Keyword Strategy

### Primary Service Area (30–45 min radius)
Assume the business is based in a mid-sized metro area. For each city/neighborhood in range, we need geo-targeted pages.

### Keyword Research — Tier 1 (High Intent, High Volume)

| Keyword Phrase | Intent | Page Target |
|---|---|---|
| HVAC repair [city] | Transactional | Service area page |
| AC repair [city] | Transactional | AC repair page |
| AC installation [city] | Transactional | AC installation page |
| Furnace replacement [city] | Transactional | Furnace page |
| Furnace repair [city] | Transactional | Furnace page |
| HVAC company near me | Commercial | Homepage / location page |
| Emergency HVAC [city] | Transactional | Emergency services page |
| HVAC maintenance [city] | Commercial | Maintenance plans page |
| New AC unit cost [city] | Informational | Pricing / installation page |
| Heat pump installation [city] | Transactional | Heat pump page |

### Keyword Research — Tier 2 (Supporting)

| Keyword Phrase | Intent | Page Target |
|---|---|---|
| HVAC service [city] | Commercial | Services page |
| Best HVAC company [city] | Commercial | Homepage / About |
| Duct cleaning [city] | Transactional | Duct services page |
| Thermostat installation [city] | Transactional | Smart home / services |
| Indoor air quality [city] | Informational | IAQ page |
| HVAC financing [city] | Commercial | Financing page |
| 24/7 AC repair [city] | Transactional | Emergency page |
| Commercial HVAC [city] | Commercial/Niche | Commercial page |

### Long-Tail Keywords (Low Competition, High Conversion)

- "Why is my AC blowing warm air [city]"
- "How much does a new furnace cost in [city]"
- "Same-day AC repair [city]"
- "HVAC companies that offer financing [city]"
- "Best AC brand for [city] climate"
- "Furnace not turning on [city]"
- "How often should I service my HVAC [city]"

---

## 2. On-Page SEO Recommendations

### Homepage
- **Title Tag**: Bob's Big Duct | Reliable HVAC Repair & Installation in [City] | Same-Day Service
- **Meta Description**: Local HVAC company serving [City] with upfront pricing, no hidden fees. AC repair, furnace replacement, maintenance plans. Call (XXX) XXX-XXXX for fast service.
- **H1**: Bob's Big Duct — [City]'s Trusted HVAC Team
- **Content focus**: Value proposition (upfront pricing, fast response, 30–45 min radius), service areas, trust signals

### Service Pages (one per major service)
Each service page needs:
- **Title Tag**: [Service] in [City] — Bob's Big Duct HVAC
- **H1**: Professional [Service] in [City]
- **Content**: 500+ words covering what the service is, why it matters, signs you need it, Bob's process, service area, CTA
- **Schema**: LocalBusiness + Service type markup

### City/Location Pages
- **Title Tag**: HVAC Services in [Neighborhood/City] | Bob's Big Duct
- **Content**: 400+ words, mention local landmarks, neighborhoods served, response time

### Blog Content Strategy (For SEO + Authority)
- "5 Signs Your AC Needs Repair Before Summer [Year]"
- "How to Choose the Right HVAC System for Your [City] Home"
- "Furnace Maintenance Checklist: What Every [City] Homeowner Should Know"
- "Same-Day AC Repair: What to Expect When You Call Bob's Big Duct"
- "HVAC Financing Options for [City] Homeowners — No Surprises"

---

## 3. Technical SEO Checklist

| Item | Priority | Notes |
|---|---|---|
| XML Sitemap | Critical | Include all service pages + location pages |
| Robots.txt | Critical | Allow all, point to sitemap |
| SSL/HTTPS | Critical | Must be enabled |
| Page speed (Core Web Vitals) | High | Optimize images, minify CSS/JS |
| Mobile responsiveness | Critical | Must pass Google's MTT |
| Canonical URLs | High | Prevent duplicate content on location pages |
| Schema.org LocalBusiness | Critical | Name, address, phone, hours, geo, sameAs |
| Schema.org Service | High | Per service page |
| Schema.org FAQ | Medium | For blog posts with Q&A |
| Google Analytics + Search Console | Critical | Set up immediately |
| Breadcrumb navigation | Medium | Helps with site structure |
| Internal linking | High | Link service pages ↔ location pages |

---

## 4. Local Citations & Directory Listing Strategy

### Tier 1 (Must-Have)
| Directory | Notes |
|---|---|
| Google Business Profile | See GBP checklist |
| Bing Places | Auto-import from GBP possible |
| Apple Maps | Claim via Apple Business Connect |
| Yelp | Complete profile, respond to reviews |
| Nextdoor | Extremely important for local service businesses |
| Facebook Business Page | Complete with services, hours, contact |

### Tier 2 (Important)
| Directory | Notes |
|---|---|
| Angi (Angie's List) | HVAC is a top category |
| HomeAdvisor | Paid leads but profile should exist |
| YellowPages.com | Legacy but still indexed |
| Manta | Free listing, good for citations |
| Superpages | NAP consistency matters |
| BBB.org | Accreditation optional but trust signal |
| Chamber of Commerce | Local citation authority |

### NAP Consistency Rules
- **N**ame: Bob's Big Duct (exact same everywhere)
- **A**ddress: Same format across all platforms
- **P**hone: Same local number on every listing
- Use tools like Moz Local or Yext if budget allows, or manual audit quarterly

---

## 5. Structured Data (Schema) for the Website

Provide this to the web developer:

### LocalBusiness Schema (on homepage)
```json
{
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "Bob's Big Duct",
  "image": "https://bobsbigduct.com/logo.png",
  "url": "https://bobsbigduct.com",
  "telephone": "(555) 123-4567",
  "priceRange": "$$",
  "openingHoursSpecification": [
    {"@type": "OpeningHoursSpecification", "dayOfWeek": "Monday", "opens": "07:00", "closes": "19:00"},
    {"@type": "OpeningHoursSpecification", "dayOfWeek": "Tuesday", "opens": "07:00", "closes": "19:00"},
    {"@type": "OpeningHoursSpecification", "dayOfWeek": "Wednesday", "opens": "07:00", "closes": "19:00"},
    {"@type": "OpeningHoursSpecification", "dayOfWeek": "Thursday", "opens": "07:00", "closes": "19:00"},
    {"@type": "OpeningHoursSpecification", "dayOfWeek": "Friday", "opens": "07:00", "closes": "19:00"},
    {"@type": "OpeningHoursSpecification", "dayOfWeek": "Saturday", "opens": "08:00", "closes": "17:00"}
  ],
  "areaServed": [
    {"@type": "City", "name": "[Primary City]"},
    {"@type": "City", "name": "[Secondary City]"}
  ],
  "sameAs": [
    "https://facebook.com/bobsbigduct",
    "https://instagram.com/bobsbigduct"
  ]
}
```

### Service Schema (on each service page)
```json
{
  "@context": "https://schema.org",
  "@type": "Service",
  "name": "AC Repair",
  "provider": {"@type": "LocalBusiness", "name": "Bob's Big Duct"},
  "areaServed": {"@type": "City", "name": "[City]"},
  "description": "Professional AC repair services with upfront pricing and same-day availability in [City]."
}
```

### Review Snippet Schema (to show star ratings)
```json
{
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "Bob's Big Duct",
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.8",
    "reviewCount": "127",
    "bestRating": "5"
  }
}
```

---

## 6. Developer Handoff Note

**To the Web Developer:**

For each city you add to the site, create a service-area page at `/service-area/[city-slug]/` with:
- The city name in the H1
- Keywords naturally in content
- LocalBusiness schema with areaServed pointing to that city
- A prominent phone number CTA

The schema JSON above should be injected into the `<head>` of the homepage. Each service page should have its own `Service` schema.

Keywords for page titles and meta descriptions are documented throughout this file.

---

## 7. Monthly SEO Tasks

| Frequency | Task |
|---|---|
| Weekly | Blog post (500+ words, keyword-targeted) |
| Weekly | Check Google Search Console for errors |
| Bi-weekly | Monitor GBP insights (calls, direction requests) |
| Monthly | Audit top 10 keyword rankings |
| Monthly | Check citation NAP consistency |
| Monthly | Review competitor keyword changes |
| Quarterly | Full technical SEO audit |
| Quarterly | Update location pages with fresh content |