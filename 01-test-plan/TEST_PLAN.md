# Test Plan – CampusPe Pre-Production

## 1. Objective
Verify functionality, usability, basic security hygiene, API behaviour and cross-browser/responsive quality of the CampusPe pre-prod web app before release.

## 2. Scope
**In scope** (adjust after exploring the app): registration/login/logout, password reset, profile management, listings, search & filters, apply flow, dashboard/navigation, form validation, responsive layout, accessibility basics, API endpoints seen in the browser Network tab.
**Out of scope:** load/stress/DoS testing, penetration testing, production environment, real user data, third-party services.

## 3. Approach
| Type | Method |
|---|---|
| Exploratory | Session-based, 60-min charters per module |
| Functional | Positive/negative/boundary test cases |
| Regression/smoke | Playwright automation |
| API | Postman collection + tests |
| UI/UX | Heuristic review (Nielsen), WCAG 2.1 AA spot checks |
| Compatibility | Chrome, Firefox, Edge; desktop 1440px, tablet 768px, mobile 375px |

## 4. Environment & Data
Pre-prod URL above; authorized accounts supplied by CampusPe; synthetic data only (e.g., test.user+01@example.com). No real PII.

## 5. Entry / Exit Criteria
Entry: environment reachable, credentials working. Exit: all planned cases executed, defects reported, summary delivered.

## 6. Severity
Blocker (cannot proceed) > Critical (core feature broken/data/security) > Major > Minor > Trivial.

## 7. Risks
Unstable pre-prod, missing requirements (tested against common expected behaviour), limited time, rate limiting.

## 8. Tools
Playwright (Node), Postman, Chrome DevTools, Lighthouse, axe DevTools, CSV/Sheets, screen recorder.
