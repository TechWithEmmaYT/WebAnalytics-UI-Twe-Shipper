# Plan: Plumbline

## Product
- One sentence: Plumbline is privacy-first web analytics that ties every payment to the visit, post or search that brought the buyer. It's for indie makers, small SaaS teams and agencies.
- Better because: traffic and revenue sit on one screen. You see which channel paid you, not just which one sent clicks.
- Money: a monthly subscription with a 14-day free trial and no card needed. Yearly billing gets two months free.
  - Starter $9/mo: 50,000 events, 5 sites, one payment provider, 2 years of data
  - Growth $24/mo (recommended): 300,000 events, 20 sites, every provider, goals and funnels, alerts, API and MCP
  - Scale $59/mo: 2,000,000 events, unlimited sites, 5 seats, CSV export, priority support

## Features (v1)
1. Script install: paste one script tag. It works with any site or framework, and the first event confirms it live.
2. Traffic overview: visitors, pageviews, bounce rate and time on site, with channels, top pages, countries and devices.
3. Realtime: visitors online right now, a live map and feed, and peak hours by weekday.
4. Revenue attribution: connect Stripe, Polar, Lemon Squeezy or Paddle. See revenue by source, the path to purchase and the revenue trend.
5. Goals and funnels: custom events (sign-up, checkout) and funnels that end at payment, with the drop-off at each step.
6. Alerts: Slack, email or Telegram for each sale, refunds, traffic spikes and a daily digest.
7. API keys and an MCP server, so you can ask Claude Code or Cursor about your numbers.
8. Privacy: cookieless by default, GDPR-friendly, bots filtered, public dashboard links.

## Later
- Team members and roles (install `@twe/team-flow`)
- Plausible and Google Analytics import
- Self-hosted edition
- A/B test attribution and session replays

## Screens
| Area | Screen | Route | Built from |
| --- | --- | --- | --- |
| Marketing | Landing | `/` | `start("landing")`, frame-lines, analytics charts |
| Marketing | Plans (upgrade) | `/pricing` | upgrade-flow · pricing-switch |
| Auth | Sign up, verify email, welcome | `/sign-up`, `/verify-email`, `/welcome` | auth-flow |
| Auth | Sign in, 2FA, forgot, check email, reset | `/sign-in`, `/two-factor`, `/forgot-password`, `/check-email`, `/reset-password` | auth-flow |
| Onboarding | Add a site, install script | `/sites/new`, `/sites/new/install` | analytics-flow |
| App | Overview | `/dashboard` | analytics-overview |
| App | Realtime | `/dashboard/realtime` | analytics-realtime |
| App | Revenue | `/dashboard/revenue` | analytics-revenue |
| App | Goals and funnels | `/dashboard/goals` | new screen, variant of the overview |
| App | Site settings | `/dashboard/settings` | analytics-settings |
| Account | Profile, preferences, notifications, security, API keys | `/settings/...` | settings-flow |
| Account | Billing, invoices | `/settings/billing`, `/settings/billing/invoices` | upgrade-flow |

## Assumptions
- ASSUMPTION: the name "Plumbline" and the domain are placeholders. Change them in `lib/site.ts`.
- ASSUMPTION: the user's site and customer data are realistic demo data in `lib/data/*` and `components/landing/data.ts`.
- ASSUMPTION: no backend yet. Auth, payments and event ingestion need a real provider (for example InsForge, Supabase or Clerk for auth; Stripe for billing; a tracking endpoint and a database for events).
