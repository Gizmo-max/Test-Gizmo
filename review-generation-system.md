# Review Generation System — Bob's Big Duct
**Prepared by**: SEO & Lead Gen Specialist  
**Date**: 2026-06-19

---

## The Goal

Every happy customer leaves a Google review. This system makes it automatic, systematic, and low-effort for the office team.

**Target**: 15–25 new Google reviews per month  
**Current baseline**: 0 (new business)

---

## The Review Funnel

```
Service Completed → Technician Asks (in person)
                        ↓
               Customer says YES?
                   ↙         ↘
                YES            NO
                 ↓              ↓
      Text sent within 1hr   Thank them anyway
         with review link       (no pressure)
                 ↓
          Follow-up email
          at 24 hours if
           no review left
                 ↓
          Follow-up text
          at 72 hours if
           no review left
```

---

## Step 1: The Technician Ask (In-Person)

Technicians are the #1 driver of reviews. A personal ask is 5x more effective than an email blast.

### Script for the Technician

> **After completing the job, before leaving:**
>
> "Mrs./Mr. [Customer], we've finished up your [service]. Everything should be working great now. By the way, if you're happy with the work we did today, would you mind leaving us a quick Google review? It really helps other homeowners in [city] find a reliable HVAC company. I can text you the link right now — takes just 30 seconds!"

### What the Technician Needs
- A company phone that can send SMS with the review link
- A printed card with a QR code pointing to the review page (leave on counter/desk)
- Review request to be part of the checkout/closeout checklist

### Technician Incentive Program
| Reviews Generated in a Month | Bonus |
|---|---|
| 5+ reviews mentioning their name | $50 |
| 10+ reviews mentioning their name | $150 |
| 20+ reviews mentioning their name | $400 |

---

## Step 2: SMS Review Request (Sent Within 1 Hour)

### How to Get the Review Link
Find your Google Place ID:
1. Go to `https://developers.google.com/maps/documentation/places/web-service/place-id`
2. Search for your business
3. Copy the Place ID (looks like: `ChIJN1t_tDeuEmsRUsoS9oTtbus`)
4. Build your review link: `https://search.google.com/local/writereview?placeid=YOUR_PLACE_ID`

### SMS Template — Initial (Sent 1 hour after service)

> "Hi [Name]! This is Bob's Big Duct. We hope you're loving your new [service]. If you have a moment, a quick Google review helps us more than you know! ⭐
> [REVIEW LINK]
> Thank you for choosing us! — Bob's Big Duct Team"

### SMS Template — For Customers Who Book Online

> "Hi [Name]! Thanks for letting Bob's Big Duct handle your [service]. How's everything working? If you're happy, please leave us a quick Google review:
> [REVIEW LINK]
> It helps other [city] families find reliable HVAC service. 🙏"

---

## Step 3: Email Review Request (Sent 24 Hours After)

### Email Template — Standard

**Subject**: How was your [service] with Bob's Big Duct, [Name]?

**Body**:

> Hi [Name],
>
> We hope you're enjoying the comfort of your newly [serviced/installed] [system]!
>
> At Bob's Big Duct, we pride ourselves on upfront pricing, fast response, and quality work. If our team earned your trust today, we'd be incredibly grateful if you'd share your experience in a quick Google review.
>
> Your review helps other [city] homeowners find a reliable HVAC company they can count on.
>
> [Button: Leave a Google Review]
>
> Thank you for being a valued customer!
>
> — The Bob's Big Duct Team
>
> *P.S. If anything isn't working perfectly, please call us at (555) 123-4567 so we can make it right before leaving a review.*

### Email Template — For Installation Jobs (Higher Value)

**Subject**: How's your new [system] performing, [Name]?

**Body**:

> Hi [Name],
>
> It was a pleasure helping you upgrade your home with a new [system type]! We hope it's keeping your family comfortable.
>
> At Bob's Big Duct, your satisfaction is our #1 priority. If you're happy with the installation, would you mind sharing a quick Google review? Your feedback helps us continue serving the [city] community.
>
> [Button: Leave a Google Review]
>
> Warmly,
> The Bob's Big Duct Team
>
> [Name] and [Tech Name] personally appreciate your support!

---

## Step 4: Follow-Up SMS (Sent 72 Hours After — No Review Yet)

### SMS Template — Gentle Reminder

> "Hi [Name] — Bob's Big Duct here. We just wanted to check in and make sure your [system] is still working perfectly. If everything's good, we'd love a quick Google review!
> [REVIEW LINK]
> Thanks for supporting a local [city] business! 🙌"

---

## Step 5: Offline / Print Materials

### QR Code Card
Design a small card (business card size or tent card) with:
- "Love your service? Share the love!"
- QR code pointing to the Google review page
- Bob's Big Duct logo
- "Scan to leave a review — takes 30 seconds!"

Place these:
- [ ] On the customer's counter/table after service
- [ ] In the truck (technicians hand them out)
- [ ] In the invoice folder/packet
- [ ] On the office reception desk

### Invoice / Receipt Footer
Add to every invoice:
> "Thank you for choosing Bob's Big Duct! ⭐ Leave a Google review: [shortlink]"

---

## Step 6: Automated Workflow (Using Available Tools)

### Option A: No-Code (Recommended for Start)
Use Google Sheets + native integrations:

| Trigger | Action | Tool |
|---|---|---|
| Job marked "Complete" in system | Send SMS with review link | Text-to-verify or manual text |
| 24 hours after job complete | Send email with review link | Gmail + Sheets automation |
| 72 hours after (if no review) | Send follow-up SMS | Text-to-verify or manual |

### Option B: Dedicated Software (When Budget Allows)
Tools to consider as the business grows:
- **Broadly** — Review management + generation platform
- **Podium** — Review requests + messaging
- **Vendasta** — Reputation management suite
- **Reputation.com** — Enterprise-level

### Option C: Manual (Starting Out)
A dedicated office person spends 10 minutes/day:
1. Pull completed jobs from the schedule
2. Send SMS from company phone
3. Send follow-up email next day
4. Track in a simple spreadsheet

---

## Step 7: Review Response Workflow

### Notification Setup
- [ ] Turn on Google notifications for new reviews (in GBP settings)
- [ ] Assign one person to monitor and respond within 24 hours
- [ ] Set up email/SMS alerts for 1-star and 2-star reviews (immediate attention)

### Response Templates (see also GBP checklist)

**5-star with tech mention:**
> "Thank you so much, [Name]! We'll make sure [Tech Name] hears your kind words. It was our pleasure serving you in [City]. Stay comfortable! — Bob's Big Duct Team"

**5-star general:**
> "Thank you, [Name]! We appreciate you taking the time to share your experience. Your support means the world to our small business. — Bob's Big Duct Team"

**4-star (use as opportunity):**
> "Thank you for the great review, [Name]! We're glad you're happy with your [service]. If there's anything we can do to earn that 5th star next time, please let us know. — Bob's Big Duct Team"

**Negative review protocol:**
1. Respond within 2 hours
2. Apologize sincerely (no excuses)
3. Take it offline: "Please call us at (555) 123-4567 so we can make this right"
4. Do NOT argue or blame the customer
5. After resolving, politely ask if they'd reconsider their review

---

## Step 8: Tracking & Goals

### Monthly Review Dashboard
| Metric | Target |
|---|---|
| New reviews this month | 15–25 |
| Average rating | 4.7–5.0 |
| Review response rate | 100% |
| Reviews mentioning a tech by name | >50% |
| Reviews mentioning "upfront pricing" or "no hidden fees" | >30% |

### Review Velocity Goals
| Milestone | Timeline | Actions Needed |
|---|---|---|
| First 10 reviews | Week 1–2 | Ask every customer, ask friends/family |
| 25 reviews | Month 1 | System fully operational |
| 50 reviews | Month 2–3 | Start seeing SEO impact |
| 100 reviews | Month 5–6 | Major local SEO boost |
| 200 reviews | Year 1 | Market leadership signal |

---

## Step 9: Google Review Policy Compliance

### DO
- Ask customers who have used your service
- Send the direct review link
- Offer excellent service worthy of a review
- Respond to every review (positive and negative)

### DO NOT
- Offer incentives for positive reviews (illegal — violates Google policy)
- Ask only happy customers to leave reviews (ask everyone equally)
- Post fake reviews
- Review your own business
- Set up review stations at your location where customers must review to leave
- Create a "review gate" where only satisfied customers get the link

### Safe Incentives
"You're entered to win a [prize] regardless of whether you leave a review" — this is OK if the entry doesn't require a review. Better: enter all customers, not just reviewers.

---

## Step 10: Putting It All Together — Weekly Workflow

| Day | Action | Owner |
|---|---|---|
| Daily | Send review request texts within 1 hour of completed jobs | Office / Dispatcher |
| Daily | Monitor and respond to new reviews | Office |
| Daily | Set up review request emails for 24-hour follow-ups | Office (batch end of day) |
| Weekly | Update review tracking spreadsheet | Office |
| Weekly | Send weekly tech bonus report | Owner |
| Monthly | Review Google rating, review count, and velocity | Owner |
| Monthly | Celebrate wins with the team | Owner |