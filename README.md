# RelayFlow — Digital Marketing Portfolio Project

🔗 **[Live Demo](https://relayflow99.vercel.app/)**

> **Note:** RelayFlow is a fictional product built for portfolio purposes. All analytics, testimonials, and customer metrics are simulated/sample data structured to match real GA4 and ad platform exports — not live traffic or real customers.

Built to simulate the full top-of-funnel GTM motion for a B2B SaaS product — from acquisition and content to paid campaigns and reporting — as a hands-on demonstration of practical digital marketing execution, not just theory.

**Tech Stack:** Built with vanilla HTML/CSS/JS + Chart.js — zero build step, zero dependencies.

---

## Project Structure

- [`index.html`](index.html) — Responsive, conversion-optimized SaaS landing page (Hero, Features, Social Proof, Pricing toggle, Lead Capture Form, Footer).
- [`blog/b2b-saas-customer-onboarding-checklist.html`](blog/b2b-saas-customer-onboarding-checklist.html) — SEO-optimized blog template targeting `"b2b saas customer onboarding checklist"` with H1–H3 hierarchy and internal links.
- [`dashboard.html`](dashboard.html) & [`assets/js/dashboard.js`](assets/js/dashboard.js) — Interactive Marketing Analytics Dashboard powered by Chart.js and [`data/analytics-export.json`](data/analytics-export.json).
- [`campaigns.html`](campaigns.html) — Paid Acquisition Campaign Artifact (LinkedIn Ads A/B variants + Google Search RSA + audience targeting).
- [`sitemap.xml`](sitemap.xml) & [`robots.txt`](robots.txt) — Search Console & crawler configuration.
- [`assets/js/main.js`](assets/js/main.js) — GA4 custom event tracking (`cta_click`, `generate_lead`, `scroll_depth`) + UI interactions.

---

## What Each Part Demonstrates & Real-World Metrics

1. **Landing Page & CRO (`index.html`)**
   - *Demonstrates:* Clear above-the-fold value proposition, friction-free trial signup form, social proof, and semantic HTML.
   - *Metrics Tracked:* Trial-to-Lead Conversion Rate (`generate_lead / sessions`), CTA Click-Through Rate (`cta_click`), Bounce Rate, and Scroll Depth (`25% / 50% / 75% / 90%`).
2. **On-Page SEO & Content (`blog/...`, `sitemap.xml`, `robots.txt`)**
   - *Demonstrates:* Keyword-targeted title/meta description, Open Graph tags, `SoftwareApplication` Schema.org JSON-LD, clean URLs, and internal linking.
   - *Metrics Tracked:* Organic Sessions, Keyword Rankings, Search Console Impressions & CTR.
3. **GA4 + Analytics Dashboard (`dashboard.html`)**
   - *Demonstrates:* Turning raw GA4, ad platform, and email exports (`data/analytics-export.json`) into executive WoW insights.
   - *Metrics Tracked:* Weekly Sessions, Channel Attribution, Blended Cost Per Lead (CPL), Trial Conversion Rate, and Email Open/Click Rates.
4. **Paid Acquisition (`campaigns.html`)**
   - *Demonstrates:* B2B ICP targeting on LinkedIn, high-intent keyword & negative keyword strategy on Google Ads, and A/B copy testing.

---

## If This Were a Live Campaign, Next Steps Would Be:

- A/B test the pricing toggle default (annual vs monthly) to see impact on trial conversion
- Retarget 75%+ scroll-depth visitors who didn't convert via LinkedIn remarketing
- Expand the blog content cluster around onboarding/churn-adjacent keywords to compound organic growth
- Test a shorter lead capture form (name + email only) against the current one to isolate friction

---

## Quick Setup & Free Deployment

1. **Swap in your GA4 Measurement ID:** Replace `G-XXXXXXXXXX` in `index.html` and `blog/b2b-saas-customer-onboarding-checklist.html`.
2. **Swap in real analytics data:** Update `data/analytics-export.json` with your real GA4/ad exports.
3. **Deploy for free:** Push this repository to GitHub and connect it to **Vercel**, **Netlify**, or **GitHub Pages** (zero build step required).
