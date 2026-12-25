# Business Requirements Document — FahadMakes.com

| Field | Detail |
|---|---|
| Project | FahadMakes — public project showcase platform |
| Domain | fahadmakes.com |
| Document version | 1.0 (as-built record of the delivered system) |
| Date | 25 December 2026 |
| Prepared for | Fahad Alhuqaili (product owner) |
| Status | Delivered and live |

## 1. Introduction

This document records the business requirements for FahadMakes.com: a single public home for the shareable software projects built by Fahad Alhuqaili. It covers the problem the project solves, its scope, functional and non-functional requirements, the delivered architecture, the decisions taken during delivery, and the acceptance evidence gathered at launch.

## 2. Background and business problem

Before this project, Fahad's tools and applications were scattered across individual subdomains of his personal domain (fhidan.com) — for example tad.fhidan.com, qattah.fhidan.com, rab.fhidan.com — mixed together with fully personal systems (finance tracker, task tracker, home controls). There was no single page a visitor could be sent to in order to see, try, and inspect the shareable work.

The owner therefore decided to split the two worlds:

- **fhidan.com** remains fully personal.
- **fahadmakes.com** is the public, shareable portfolio: live tools anyone can try, plus open-source code.

## 3. Objectives

1. Give every shareable project one canonical home under a dedicated maker-brand domain.
2. Let a visitor try any live project in one click, and reach its source code where it is open.
3. Present the work plainly — no marketing copy — in a page that loads fast and works on mobile first.
4. Keep personal systems, private code, and unfinished products off the public page.
5. Make the platform trivial to maintain: static hosting, one Git repository, no build pipeline for the landing page itself.

## 4. Scope

### 4.1 In scope

- Registration of the domain fahadmakes.com (1 year, Cloudflare Registrar).
- A landing page listing the selected projects as cards with a live link, a code link where applicable, a plain description, and project dates.
- Relocation of suitable hosted projects to fahadmakes.com subdomains, with permanent redirects from their old fhidan.com addresses.
- A full audit of the owner's GitHub account (82 repositories) and of the portfolio site alhuqaili.com to select what belongs on the page.
- A contact channel that lets visitors send an email without exposing the owner's address anywhere on the page.

### 4.2 Out of scope

- مخّي (brain.fhidan.com) — excluded at the owner's instruction; still under construction.
- Personal systems: Finance Tracker (private instance), DayTracker, TV Remote UI, smart-home controls, server dashboards (AIDashboard, ServerDashboard).
- Private repositories and personal notification bots.
- Relocating AMA — it is listed with a card but stays hosted at ama.fhidan.com.
- Defensive registration of fahadmades.com / fahadmakes alternatives (the owner chose FahadMakes.com only).

## 5. Stakeholders

| Stakeholder | Role |
|---|---|
| Fahad Alhuqaili | Product owner; approves content, design, and scope changes |
| Visitors (public) | Try live tools, browse code, send contact messages |
| سعد (Muse agent) | Design, build, deployment, verification, ongoing maintenance |

## 6. Functional requirements

| ID | Requirement | Acceptance |
|---|---|---|
| FR-01 | The domain fahadmakes.com shall be registered under the owner's Cloudflare account with auto-renewal on. | Domain active; expiry 25 Dec 2027; auto-renew scheduled 25 Nov 2027. |
| FR-02 | The landing page shall present each project as a card showing: name, a plain one-to-two-line description, a "Try it" link when a live version exists, and a "Code" link when the source is public. | 15 cards published (9 live, 6 code-only). |
| FR-03 | Cards shall be ordered newest-first by last update, and each card shall display its start date and last-update date (month and year; a single date when both fall in the same month). | Order and dates verified against GitHub repository data. |
| FR-04 | The page shall offer filters: All, Live, Open source, with a live count of shown projects. | Filters verified in the browser; count updates on selection. |
| FR-05 | Every project link (card cover, Try it, Code) shall open in a new browser tab. | All 15 cards checked. |
| FR-06 | The page shall provide a dark/light theme toggle; the choice shall persist across visits and default to the system preference. | Toggle verified; preference stored in localStorage; no flash of wrong theme on load. |
| FR-07 | The three currency-converter cards (EU2SAR, W2S, UKR2SAR) shall display a live exchange rate fetched from the Frankfurter API; the rate area shall reserve its space so the layout never shifts, and shall stay empty if the fetch fails. | Rates render on all three cards; no layout shift. |
| FR-08 | Hosted projects shall be reachable at their own fahadmakes.com subdomains: tad, qattah, rab (proxied to their existing services), eur2sar, easywa, w2s, ukr2sar, solophone (served as static sites). | All subdomains return HTTP 200 with the correct application. |
| FR-09 | The old addresses tad.fhidan.com, qattah.fhidan.com, q.fhidan.com, and rab.fhidan.com shall permanently redirect (301) to the new fahadmakes.com subdomains. | All four redirects verified. |
| FR-10 | The header shall show the brand name as one word — "FahadMakes" — with the geometric "F" logo (also the favicon), followed by icon buttons for GitHub, email contact, and the personal site, plus the theme toggle. No tagline or text pill links. | Verified on desktop and mobile. |
| FR-11 | Under the brand name, the page shall show the dictionary definition of "make" exactly as supplied by the owner. | Text present verbatim. |
| FR-12 | The footer shall read exactly: "© 2026 Fahad & Agents 😀" in regular (non-bold) weight. | Verified. |
| FR-13 | The email icon shall open a contact form (name, sender email, message) in a pop-up dialog. The destination address (fahad@alhuqaili.com) shall not appear anywhere in the page, its source, or the network requests visible to the visitor. | Form submits to a same-origin endpoint; the address exists only in a server-side file with 600 permissions. |
| FR-14 | The contact endpoint shall resist spam: a hidden honeypot field that silently drops bot submissions, input validation, and a per-IP rate limit of 5 messages per hour. Outgoing mail shall be sent via Resend with the visitor's address as Reply-To. | Honeypot and live submission both tested end-to-end; test message accepted by Resend. |

## 7. Content inventory (as launched)

### 7.1 Live projects

| Project | What it is | Live at | Start – Last update |
|---|---|---|---|
| AMA | Public Q&A page — anyone can ask | ama.fhidan.com | Dec 2026 |
| W2S | KRW → SAR converter | w2s.fahadmakes.com | Oct 2026 |
| EU2SAR | EUR → SAR converter | eur2sar.fahadmakes.com | Oct 2026 |
| UKR2SAR | UAH → SAR converter | ukr2sar.fahadmakes.com | Sep 2026 |
| Qattah | Bill splitting for group dining | qattah.fahadmakes.com | Mar 2026 – Sep 2026 |
| TAD | TikTok account details lookup | tad.fahadmakes.com | Aug 2026 |
| RAB | Read-and-burn file sharing (60 minutes) | rab.fahadmakes.com | May 2026 – Aug 2026 |
| Solophone | Poster maker for the SOLOPHONE podcast | solophone.fahadmakes.com | Jun 2026 – Jul 2026 |
| EasyWa | WhatsApp chat without saving the number | easywa.fahadmakes.com | Oct 2025 – Jun 2026 |

### 7.2 Open-source code

| Project | What it is | Start – Last update |
|---|---|---|
| TV Remote | Phone web remote for an LG TV and Xiaomi stick | Dec 2026 |
| unslop-ui | The UI standard applied to all of the owner's interfaces | Dec 2026 |
| Finance Tracker | Self-hosted personal finance tracker | Dec 2026 |
| New Tab Lite | Light, fast browser new-tab page | Aug 2026 – Sep 2026 |
| DiscordBot | Discord music bot (discord.py, yt-dlp, ffmpeg) | Jun 2026 – Aug 2026 |
| TV Tracker | Self-hosted TV/movie tracker with TMDB integration | Jul 2026 |

## 8. Non-functional requirements

| ID | Requirement |
|---|---|
| NFR-01 | Performance: the landing page is a single static HTML file with inline CSS/JS and no frameworks or external assets (one external data call: exchange rates). |
| NFR-02 | Availability: served through Cloudflare Tunnel to a PM2-supervised web server; services restart automatically with the host's process manager state (pm2 save). |
| NFR-03 | Security: no credentials, email addresses, or personal data in the page source or the public repository. The mail service key and destination address live only in a server-side env file (mode 600). |
| NFR-04 | Privacy: the page sets no cookies and runs no analytics or trackers. The theme preference is stored locally on the visitor's device only. |
| NFR-05 | Maintainability: the landing page source lives in the public GitHub repository Fahad-BA/fahadmakes; every change is committed and pushed. Adding a project is a single card edit. |
| NFR-06 | Design standard: the page follows the owner's unslop-ui standard (10 rules) — plain copy, no colored left borders, badges only for exceptions, no layout shift, full-row click targets. Where the owner's explicit instruction conflicts with the standard (e.g. the definition block), the owner's instruction wins. |
| NFR-07 | Compatibility: responsive from small phones to desktop; works in current Safari and Chrome; interactive elements are keyboard reachable and labelled. |

## 9. Solution architecture (as delivered)

| Layer | Implementation |
|---|---|
| Registrar / DNS | Cloudflare Registrar; DNS zone on Cloudflare, all hostnames proxied CNAMEs to the account tunnel |
| Edge / routing | Cloudflare Tunnel (fahadsrv-tunnel) — remotely managed ingress |
| Web server | Dedicated user-instance nginx on 127.0.0.1:8120 under PM2 (application name: fahadmakes), separate from the system nginx |
| Landing page | Static single-file HTML at /home/fahad/fahadmakes/www/ |
| Hosted apps | Proxies to existing services (TAD :5173, Qattah :3000, RAB :4002); static clones of the converter/EasyWa/Solophone repositories under /home/fahad/fahadmakes/apps/ |
| Contact mailer | Node service (fahadmakes-mail, PM2) on 127.0.0.1:8121, exposed only as POST /api/contact through the landing vhost; sends via the Resend API |
| Source control | github.com/Fahad-BA/fahadmakes (public) |

## 10. Constraints and assumptions

- The Cloudflare tunnel is remotely managed; new hostnames require an ingress update via the Cloudflare API plus a DNS record — local tunnel config files have no effect.
- No sudo is available for the server user; all components run as user-level services.
- Stripe Link could not be used for the domain purchase (the saved Visa is not eligible for agentic payments at its issuing bank); the purchase was completed with the same card saved directly at Cloudflare. Total charged: USD 11.17.
- Project dates are taken from GitHub repository creation and last-update timestamps.
- Exchange rates depend on the third-party Frankfurter API; the page must degrade silently without it (see FR-07).

## 11. Key decisions log

| Date | Decision | By |
|---|---|---|
| 2026-12-25 | Register FahadMakes.com only; skip FahadMade.com | Owner |
| 2026-12-25 | fhidan.com = fully personal; FahadMakes = shareable projects | Owner |
| 2026-12-25 | Page language: English (LTR) | Owner |
| 2026-12-25 | مخّي excluded (under construction) | Owner |
| 2026-12-25 | Marketing-style headings and copy removed after the owner flagged a breach of the unslop standard; headings are now plain ("Live projects", "Open source") | Owner + سعد |
| 2026-12-25 | Search box removed (filters are enough); footer set to regular weight | Owner |
| 2026-12-25 | AMA listed but not relocated; Solophone relocated | Owner |
| 2026-12-25 | All project links open in a new tab | Owner |
| 2026-12-25 | Cards sorted newest-first by last update, showing Start – Last update | Owner |
| 2026-12-25 | Brand name written as one word: "FahadMakes"; GitHub/personal-site become header icon buttons; tagline removed | Owner |
| 2026-12-25 | Contact via form pop-up; destination address never displayed (spam prevention) | Owner |

## 12. Risks and mitigations

| Risk | Mitigation |
|---|---|
| Contact form abused for spam | Honeypot field, validation, 5/hour/IP rate limit; destination address never published |
| A proxied app goes down and its card leads to an error | Apps run under their own supervisors (systemd/PM2) independent of the landing page; the page itself stays up |
| Exchange-rate API unavailable | Rate area hides silently; converter apps themselves are independent static sites |
| Stale project dates | Dates come from GitHub; updating a card is a one-line edit in the repository |

## 13. Acceptance criteria and verification evidence

All criteria were verified live on 25 December 2026 after deployment:

1. fahadmakes.com and all 9 subdomains return HTTP 200 with the correct content.
2. All four legacy fhidan.com addresses return 301 to the new subdomains.
3. Page title is "FahadMakes"; footer text and weight match FR-12; definition text matches FR-11 verbatim.
4. Card order matches GitHub last-update order; every card shows its dates (FR-03).
5. All project links carry target="_blank" (FR-05); filters and theme toggle function (FR-04, FR-06).
6. Live rates appear on the three converter cards (FR-07).
7. Contact form: honeypot submission silently accepted and dropped; a real submission through the public endpoint returned success and was accepted by Resend for delivery to the hidden address (FR-13, FR-14).
8. The public repository contains the landing page source and the contact service code — and no secrets (NFR-03, NFR-05).

## 14. Future enhancements (not committed)

- Add install-guide pages (PWA "Add to Home Screen") for further apps as they become installable; Qattah and TAD already have them.
- Re-audit the remaining GitHub repositories (e.g. TelegramY2A, MinimalCMS) once they carry descriptions and are showcase-ready.
- Consider the defensive registration of FahadMade.com if the brand grows.

## 15. Glossary

- **PWA** — Progressive Web App; a website that can be installed on a device's home screen.
- **Honeypot** — a form field invisible to humans; bots that fill it are silently discarded.
- **unslop-ui** — the owner's 10-rule interface design standard (github.com/Fahad-BA/unslop-ui).
