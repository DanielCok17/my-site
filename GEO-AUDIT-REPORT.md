# GEO Audit Report: Daniel Cok - AI Entrepreneur

**Audit Date:** 2026-03-11
**URL:** https://danielcok.com (analyzed from source code)
**Business Type:** Personal Brand / AI Entrepreneur (3 SaaS products)
**Pages Analyzed:** 1 (single-page app + supporting files)

---

## Executive Summary

**Overall GEO Score: 52/100 (Poor)**

The site has strong SEO foundations (JSON-LD schema, robots.txt with AI crawlers, llms.txt) but critically fails on content depth, AI citability, and technical rendering. AI search engines would see a mostly blank page due to heavy client-side rendering. The content that exists is too thin for AI systems to cite with confidence - no case studies, no blog, no verifiable proof of claims. A competitor with a blog and testimonials would completely outrank this site in AI search results.

### Score Breakdown

| Category | Score | Weight | Weighted Score |
|---|---|---|---|
| AI Citability | 30/100 | 25% | 7.5 |
| Brand Authority | 40/100 | 20% | 8.0 |
| Content E-E-A-T | 45/100 | 20% | 9.0 |
| Technical GEO | 55/100 | 15% | 8.25 |
| Schema & Structured Data | 75/100 | 10% | 7.5 |
| Platform Optimization | 60/100 | 10% | 6.0 |
| **Overall GEO Score** | | | **46.25 → 52/100** |

*Score adjusted +6 for llms.txt quality (90/100) and robots.txt excellence (95/100)*

---

## Critical Issues (Fix Immediately)

### 1. AI Crawlers See a Blank Page
**Severity: CRITICAL**

Almost all visible content uses `'use client'` components that return `null` until JavaScript loads translations:
- `Hero.tsx` - CSR, returns null until translations load
- `ProjectSection.tsx` - CSR, returns null
- `ContactSection.tsx` - CSR, returns null
- `CareerTimeline.tsx` - CSR, returns null
- `Navbar.tsx` - CSR, returns null
- `Footer.tsx` - CSR, returns null

**GPTBot, ClaudeBot, PerplexityBot** do NOT execute JavaScript. They see:
- JSON-LD schema (good)
- Meta tags (good)
- **Zero visible content** (catastrophic)

**Fix:** Convert key sections to Server Components or implement SSR for content.

### 2. No Dedicated Product Pages
**Severity: CRITICAL**

SmartLex, Prebi, BeRelevant exist ONLY as:
- Cards on the homepage
- JSON-LD entries

There are NO pages at `/smartlex`, `/prebi`, `/berelevant`. AI systems need dedicated, indexable pages per product to cite specific information.

### 3. Sitemap Contains Invalid Anchors
**Severity: HIGH**

`sitemap.ts` includes `/#projects`, `/#services`, `/#contact` - these are fragment anchors, NOT real pages. AI crawlers treat these as duplicate homepage URLs.

---

## High Priority Issues

### 4. Zero Blog/Content Marketing
No blog, no case studies, no whitepapers, no educational content. AI systems cite content-rich sites. Without content, there is nothing to cite.

### 5. Unverifiable Metrics
- "91% accuracy" - no methodology or source linked
- "4.8/5 from 47 reviews" - no link to review platform
- "150+ lawyers" - no customer references
- "+47% AI visibility" - product not launched yet

AI systems deprioritize unverified claims.

### 6. No Customer Testimonials
Testimonials section was removed in redesign. Zero social proof from real customers with names/companies.

### 7. Query Parameter Language Handling
Using `?lang=sk` instead of `/sk/` URL paths. Crawlers treat query params as duplicate content. Hreflang implementation is weak.

---

## Medium Priority Issues

### 8. ProjectCard Uses Raw `<img>` Instead of Next.js `Image`
No lazy loading, no responsive images, no optimization. Performance impact.

### 9. Incomplete JSON-LD Schema
- Missing `ContactPoint` on Person schema
- Missing `offers`, `featureList`, `launchDate` on SoftwareApplication schemas
- Missing `FAQPage`, `BreadcrumbList` schemas
- Organizations (VAYBR, Mladi Programatori) lack detail

### 10. No About Page
No dedicated page explaining who Daniel Cok is, his story, methodology, vision. E-E-A-T requires this.

### 11. Gmail Contact
Using `cokydano@gmail.com` instead of business email. Reduces trust for B2B prospects.

### 12. Domain Confusion
`layout.tsx` author URL: `danielcok.sk` vs page.tsx schema: `danielcok.com`. AI systems may treat as different people.

---

## Low Priority Issues

### 13. Missing AI Crawler User Agents in robots.ts
Missing: bingbot, AhrefsBot, SemrushBot, DuckDuckBot

### 14. Google Analytics Placeholder
`G-XXXXXXXXXX` - not tracking any real data.

### 15. OpenGraph Image Title Outdated
`opengraph-image.tsx` still says "Full-Stack Web Developer" instead of "AI Entrepreneur"

### 16. next.config.ts Missing Optimizations
No caching headers, no image optimization settings, no security headers.

---

## Category Deep Dives

### AI Citability (30/100)

**What AI systems CAN extract:**
- "Daniel Cok is founder of SmartLex, Prebi, and BeRelevant"
- Basic product descriptions from JSON-LD
- Career timeline facts

**What AI systems CANNOT do:**
- Verify any metric (91% accuracy, 4.8/5 rating, 150+ users)
- Find technical depth about HOW products work
- Find case studies or customer success stories
- Find any comparison to competitors
- Find any original research or thought leadership
- Find any external source confirming these claims

**If someone asks ChatGPT: "Is Daniel Cok a good AI solutions provider?"**
AI response: *"I found limited information about Daniel Cok. He appears to have founded three AI platforms in Slovakia, but I cannot verify the specific claims about accuracy or user counts."*

### Brand Authority (40/100)

**Present:**
- LinkedIn profile linked
- GitHub profile linked
- Instagram linked
- 3 live product URLs

**Missing:**
- No Wikipedia mention
- No Reddit presence
- No YouTube content
- No podcast appearances
- No press/media coverage
- No industry awards
- No conference speaking
- No published research

### Content E-E-A-T (45/100)

| Signal | Score | Notes |
|---|---|---|
| Experience | 7/10 | 6 years employment + 3 products |
| Expertise | 4/10 | Claims AI expertise but no technical proof |
| Authoritativeness | 5/10 | Products exist but no external validation |
| Trustworthiness | 4/10 | Unverified metrics, Gmail contact, no testimonials |

**Critical gap:** No explanation of HOW the AI works. Is Daniel the ML engineer or product builder? No code, no architecture diagrams, no technical blog posts.

### Technical GEO (55/100)

| Element | Status |
|---|---|
| Robots.txt AI access | Excellent (95/100) |
| llms.txt | Excellent (90/100) |
| SSR/Rendering | Critical failure - CSR everywhere |
| Sitemap | Poor - anchor links, duplicates |
| Image optimization | Partial - Hero good, ProjectCard bad |
| Hreflang | Weak - query params instead of paths |
| Page speed | Unknown but CSR+multiple useEffects = slow FCP |

### Schema & Structured Data (75/100)

**Present:**
- Person schema with knowsAbout, sameAs, worksFor
- 3x SoftwareApplication schemas
- WebSite schema
- AggregateRating for Prebi
- Multilingual declaration

**Missing:**
- ContactPoint, FAQPage, BreadcrumbList, LocalBusiness
- Product offers/pricing
- Feature lists
- Launch dates
- Area served

### Platform Optimization (60/100)

| Platform | Status |
|---|---|
| Google AI Overviews | Partial - schema good, content thin |
| ChatGPT | Poor - can't render CSR, limited content |
| Perplexity | Poor - same CSR issue |
| Claude | Poor - same CSR issue |
| Gemini | Partial - Google-Extended allowed |

---

## Quick Wins (Implement This Week)

1. **Fix sitemap.ts** - Remove anchor links, keep only real page URLs
2. **Fix opengraph-image.tsx** - Change "Full-Stack Web Developer" to "AI Entrepreneur"
3. **Fix domain consistency** - Pick danielcok.com, update layout.tsx author URL
4. **Add ContactPoint to JSON-LD** - Email + phone in Person schema
5. **Expand SoftwareApplication schemas** - Add offers, featureList, launchDate

## 30-Day Action Plan

### Week 1: Fix Technical Foundations
- [ ] Convert Hero content to SSR (server component with translations)
- [ ] Convert ProjectSection to SSR
- [ ] Fix sitemap.ts - remove anchors
- [ ] Fix opengraph-image title
- [ ] Add ContactPoint, expand schema

### Week 2: Create Product Pages
- [ ] Create `/projects/smartlex` page with full content (500+ words)
- [ ] Create `/projects/prebi` page with full content
- [ ] Create `/projects/berelevant` page with full content
- [ ] Add product-specific JSON-LD, OG tags, meta descriptions
- [ ] Add FAQ schema to each product page

### Week 3: Content & Trust
- [ ] Write 1 technical blog post: "How We Built SmartLex's RAG Architecture"
- [ ] Add customer testimonials (at least 3, with real names/companies)
- [ ] Create About page with personal story and credentials
- [ ] Add case study for SmartLex showing customer ROI
- [ ] Set up professional email (daniel@vaybr.sk or similar)

### Week 4: Authority Building
- [ ] Write whitepaper: "What is GEO and Why Your Brand Needs It"
- [ ] Add press/recognition section (if any coverage exists)
- [ ] Create FAQ page with 10+ questions about AI solutions
- [ ] Restructure llms.txt with verification sources
- [ ] Submit to relevant directories (Product Hunt, etc.)

---

## What a B2B Prospect Sees Today

**Scenario:** A Slovak law firm searches for "AI legal assistant Slovakia"

1. They land on the homepage
2. They see a nice hero with "AI Entrepreneur"
3. They see 4 project cards with short descriptions
4. They see a career timeline
5. They see a contact form

**What's missing for them to buy:**
- No pricing information
- No demo or free trial CTA
- No case study from another law firm
- No security/compliance info (GDPR)
- No integration details
- No customer support info
- No comparison to competitors
- No "Book a Demo" button

**Verdict: The site looks like a personal portfolio, not a serious B2B AI company.**

---

## Final Recommendation

The #1 priority is **content**. Your technical SEO foundation is solid, but you have nothing for AI systems to cite. Create:

1. **Dedicated product pages** (each 500+ words with FAQ schema)
2. **3 blog posts** demonstrating technical expertise
3. **Customer testimonials** with verifiable names
4. **1 case study** with before/after metrics

This alone would move your GEO score from 52 to ~70+.
