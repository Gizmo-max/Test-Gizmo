# Lead Tracking Setup — Bob's Big Duct
**Prepared by**: SEO & Lead Gen Specialist  
**Date**: 2026-06-19

---

## Why Lead Tracking Matters

If you don't track where leads come from, you don't know what's working. Every dollar spent on marketing must be traceable to a phone call, form submission, or booked job.

**Goal**: Know exactly which channel generated every lead and at what cost.

---

## Part 1: Phone Call Tracking (The #1 Lead Source for HVAC)

### 70–80% of HVAC leads come by phone. This is mission-critical.

### Recommended Solution Stack

| Tier | Tool | Cost | Best For |
|---|---|---|---|
| Free | Google Forwarding Number (in Google Ads/LSA) | Free with ads | Tracking ad calls only |
| Starter | **CallRail** or **WhatConverts** | ~$30–$50/month | Full call tracking + recordings |
| Growth | **CallRail** (Marketing + Sales) | ~$95/month | Recordings, transcriptions, lead scoring |

### Minimum Viable Setup (Starting Out)

1. **Google Ads Number**: Use Google's forwarding number (auto-assigned in Google Ads) — tracks ad calls for free
2. **GBP Number**: List your real local number on GBP. Google tracks calls from GBP in GBP Insights.
3. **Website Number**: Use a separate dynamic number (or a tracking service) so you know which calls came from the website vs. ads vs. directory

### Call Tracking Number Strategy

| Source | Number | Purpose |
|---|---|---|
| Google Ads | Use Google forwarding | Auto-tagged, free tracking |
| LSA | Google handles tracking | Built into LSA dashboard |
| Website (non-ad) | Tracking number #1 | Website organic traffic |
| GBP | Real business number | Tracked in GBP Insights |
| Yelp / Directories | Tracking number #2 | Directory leads |
| Radio / Flyers | Tracking number #3 | Offline campaigns |

### What to Track per Call
- [ ] Source (Google Ads, GBP, organic, referral, directory, walk-in)
- [ ] Phone number of caller
- [ ] Call duration
- [ ] Call recording (with consent)
- [ ] Was it answered or missed?
- [ ] Booking result (scheduled, no-show, not interested, wrong number)
- [ ] Estimated job value

---

## Part 2: Form Submission Tracking

### Website Contact Form
Embed a form on key pages:
- Homepage (prominent)
- Every service page
- Contact page
- Quote/free estimate page

### Minimal Form Fields
1. **Name** (required)
2. **Phone** (required — this is HVAC, you need to call them back)
3. **Email** (optional but nice)
4. **Service Needed** (dropdown: AC Repair, AC Installation, Furnace Repair, Furnace Replacement, Maintenance, Other)
5. **Message / Describe the issue** (optional)
6. **Preferred contact time** (optional)

### Form Tracking Setup

#### Google Ads Conversion Tracking
```html
<!-- Google Ads Conversion Tracking snippet — place on the "Thank You" page -->
<script>
  gtag('event', 'conversion', {
    'send_to': 'AW-CONVERSION_ID/CONVERSION_LABEL',
    'value': 50.0,
    'currency': 'USD'
  });
</script>
```

#### Google Analytics 4 (GA4) Form Tracking
Set up in GA4:
- Enhanced Measurement → Form interactions (auto)
- Or manually: track `form_submit` event → mark as conversion

#### Facebook / Social Pixel
- Install Meta Pixel → track `Lead` event on form submission

### Form Confirmation Actions
1. Show a "Thank You" page with:
   - Success message
   - "We'll call you within 15 minutes during business hours"
   - Emergency phone number prominently displayed
   - Average response time
2. Auto-send confirmation email to customer
3. Auto-send notification to dispatcher/office via email or SMS
4. Log the lead in a CRM or spreadsheet

---

## Part 3: CRM / Spreadsheet Setup

### Option A: Simple Spreadsheet (Start Here)
Use Google Sheets or Airtable.

**Columns:**
| Date | Time | Source | Name | Phone | Service Needed | Status | Est. Value | Notes |
|---|---|---|---|---|---|---|---|---|

**Status Values:**
- New (not contacted)
- Contacted
- Scheduled
- Completed
- Lost / Not Interested
- Wrong Number

**Auto-log from form:** If the website form feeds into this sheet automatically (via Zapier/Make or native integration), even better.

### Option B: CRM (When Scaling)
- **Jobber** — Built for HVAC, dispatching, invoicing, client management
- **Housecall Pro** — Popular for HVAC service businesses
- **ServiceTitan** — Enterprise, expensive but powerful
- **Zoho CRM** — Budget-friendly, integrates with phone/email

---

## Part 4: Google Analytics 4 (GA4) Setup

### Required Setup Steps
- [ ] GA4 property created
- [ ] GA4 tracking tag installed on all pages (via GTM or direct)
- [ ] Enhanced Measurement enabled (page views, scrolls, outbound clicks, site search, video engagement, file downloads, form interactions)
- [ ] Key events (conversions) configured:
  - `form_submit` (contact form)
  - `click_to_call` (phone number clicks)
  - `button_click` (CTA button clicks)
  - `page_view` on /thank-you/ page

### GA4 Key Events (Mark as Conversions)
| Event | Category | Value |
|---|---|---|
| form_submit | Lead | $50 (avg service call value) |
| phone_call_click | Lead | $50 |
| schedule_service | High-value lead | $200 (avg install value) |
| email_capture | Lead | $20 (nurture potential) |

### Recommended GA4 Reports to Monitor
1. **Traffic Acquisition** — Which channels drive leads?
2. **Page and Screen** — Which pages convert best?
3. **Events** — How many form fills and calls?
4. **User Acquisition** — New vs returning
5. **Engagement** — Time on site, pages per session (correlates with intent)

---

## Part 5: Google Search Console Setup

### Actions
- [ ] Property added and verified
- [ ] Sitemap submitted
- [ ] Check for indexing errors weekly
- [ ] Monitor queries driving impressions/clicks
- [ ] Track average position for target keywords

### Key GSC Metrics to Review
| Metric | Frequency | What It Tells You |
|---|---|---|
| Total clicks | Weekly | SEO traffic trend |
| Total impressions | Weekly | Visibility trend |
| Average CTR | Monthly | Title/meta quality |
| Average position | Monthly | Keyword rank progress |
| Index coverage | Weekly | Technical health |

---

## Part 6: Lead Scoring (Prioritization System)

Not all leads are equal. Score leads so you call the most valuable ones first.

### Simple Lead Score (1–10)
| Factor | Score |
|---|---|
| Call (vs. form) | +3 |
| Emergency / "ASAP" language | +3 |
| Installation inquiry | +2 |
| Within 15 min of shop | +2 |
| Repeat customer | +3 |
| Referral | +2 |
| Asking about financing | +1 |
| Maintenance plan inquiry | +1 |
| Form only, no phone | -1 |
| Outside service area | Skip |
| Wrong number | Skip |

**Triage rule**: Call scores 7+ immediately (within 5 minutes). Call scores 4–6 within 30 minutes. Scores 1–3 within 2 hours.

---

## Part 7: Lead Response — SLA (Service Level Agreement)

| Lead Type | Max Response Time | Target |
|---|---|---|
| Emergency call | 5 minutes | 95% within 5 min |
| Standard call (business hours) | 15 minutes | 90% within 15 min |
| Standard call (after hours) | 1 hour callback | 100% by next morning |
| Form submission (business hours) | 15 minutes | 90% within 15 min |
| Form submission (after hours) | First thing next morning | 100% |
| Email inquiry | 4 hours | 90% same business day |
| Text message | 15 minutes | 90% within 15 min |

**Note**: Google LSA prioritizes businesses that answer calls quickly. Speed = more leads.

---

## Part 8: Dashboard & Reporting

### Weekly Lead Report Template

| Channel | Leads | Booked | Conversion Rate | Cost per Lead | Revenue Generated | ROI |
|---|---|---|---|---|---|---|
| Google Ads | | | | | | |
| LSA | | | | | | |
| Organic / SEO | | | | | | |
| GBP | | | | | | |
| Yelp | | | | | | |
| Referral | | | | | | |
| Facebook | | | | | | |
| **Total** | | | | | | |

### Monthly KPIs to Review
| KPI | Target | Current |
|---|---|---|
| Total leads | Target: 100+/month | — |
| Lead-to-booking rate | Target: 40%+ | — |
| Average job value | Target: $400+ service, $3,000+ install | — |
| Cost per lead (ads) | Target: <$50 | — |
| Phone answer rate | Target: 95%+ | — |
| Response time (avg) | Target: <10 min | — |

---

## Part 9: Tools Quick Reference

| Category | Tool | Cost | Priority |
|---|---|---|---|
| Phone Tracking | CallRail | ~$45/month | Essential |
| Phone Tracking (free start) | Google Forwarding | Free | First step |
| Analytics | Google Analytics 4 | Free | Essential |
| Search Console | Google Search Console | Free | Essential |
| CRM (start) | Google Sheets | Free | Immediate |
| CRM (growth) | Jobber / Housecall Pro | ~$75–$200/month | Month 3+ |
| Lead Alerts | Slack / Email notifications | Free | Immediate |
| Form Builder | Built into website | N/A | With site launch |

---

## Part 10: Implementation Timeline

### Week 1 (Launch)
- [ ] Set up Google Analytics 4 on website
- [ ] Set up Google Search Console
- [ ] Create lead tracking spreadsheet
- [ ] Set up Google Forwarding number for ads
- [ ] Ensure contact form sends email/SMS alerts

### Week 2
- [ ] Enable GA4 key events (form fills, phone clicks)
- [ ] Create phone call tracking system
- [ ] Set up response time SLA monitoring
- [ ] Build weekly lead report template

### Month 1
- [ ] Evaluate CallRail or similar call tracking
- [ ] Set up automated form-to-sheet flow via Zapier/Make
- [ ] Implement lead scoring system
- [ ] Begin tracking cost per lead by channel
- [ ] Set up monthly KPI dashboard

### Month 3+
- [ ] Consider CRM migration (Jobber / Housecall Pro)
- [ ] Automate lead alerts via Slack/email
- [ ] Build custom GA4 dashboards
- [ ] Create regular reporting cadence for owner