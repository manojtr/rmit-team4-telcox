Telco X — Sprint 2 Developer Brief  |  NBN Co × RMIT

**SPRINT 2**

**DEVELOPER BRIEF**

Telco X Service Availability Prototype

*NBN Co × RMIT  ·  Agentic AI **&** the Future of Software Engineering*

| **Sprint** | Sprint 2 of 2 |
| --- | --- |
| **ACs in scope** | AC-06, AC-07, AC-08, AC-09, AC-10 |
| **Pages in scope** | Page 3 (Details & Providers)  ·  Navigation  ·  Responsiveness across all pages |
| **Endpoints** | GET /api/locations/:id/subscriber  ·  GET /api/locations/:id/network  ·  GET /api/locations/:id/service  ·  GET /api/technology/:tech/providers |
| **Stack** | Node.js + Express  ·  Vanilla HTML/CSS/JS  ·  Jest + supertest |
| **Audience** | Engineer — NBN Co build team |
| **Date** | June 2026 |
| **Status** | Ready to build — depends on Sprint 1 complete |

# 1.  Sprint 2 Overview

Sprint 2 completes the Telco X prototype. It delivers the active subscriber detail path, Page 3 in both its modes (details and providers), back navigation, full responsiveness, and the end-to-end demo. Sprint 2 builds directly on the foundation laid in Sprint 1 — particularly the isActive() guard pattern and the Page 2 branch logic.

By the end of this sprint, the prototype must be fully demoable: a user can walk an active journey (search → result with subscriber/network/service data → details page) and a non-active journey (search → result with product choices → providers page) from start to finish on both laptop and mobile.

| **AC** | **Title** | **Page** | **Build status** |
| --- | --- | --- | --- |
| AC-06 | Detail and provider views open correctly from result page | Page 2 → 3 | **TODO** |
| AC-07 | Provider names and count match the data | Page 3 | **TODO** |
| AC-08 | Back navigation keeps the selected address | Navigation | **TODO** |
| AC-09 | App works on laptop and mobile, everything clearly labelled | All pages | **TODO** |
| AC-10 | Team can demo one active and one non-active journey | End-to-end | **TODO** |

| **DEPENDENCY:  **Sprint 2 assumes Sprint 1 is merged and green. The three active-only endpoints (subscriber, network, service) were scaffolded in Sprint 1 and are completed here. The Page 2 branch logic from Sprint 1 is the entry point into the Page 3 views you build in this sprint. |
| --- |

# 2.  Guardrails

These rules apply to every line of code written in Sprint 2. They are not optional.

- Access all data through lib/data.js getters only. Never read or edit the JSON tool files directly.

- Do not modify any file in the data/ directory. The challenge data is read-only.

- No real carrier names, retailer names, nbn™ branding, or logos in the UI.

- No internet calls, external API calls, or live integrations.

- Guard Tools 4, 5, and 6 with isActive(id). A non-active address must never return subscriber, network, or service records — verify this with a test for every one of these three endpoints.

- Provider names and count must exactly match Tool 7 — no additions, omissions, or alterations.

- Back navigation must use history.back() — never hard-code a URL.

- Every RAG status indicator must carry a text label. Colour alone is not accessible.

- Run npm test after each endpoint is implemented. Fix before moving on.

- The Git merge is always a 🔴 Human Decision. Claude may open the PR; a person approves and merges.

| **CONFIRM BEFORE BUILDING:  **The non-active HTTP status code decision (404 vs 403) should have been agreed at the end of Sprint 1. Confirm the team's decision is recorded in the GitHub Issue and apply it consistently across the subscriber, network, and service endpoints. |
| --- |

# 3.  GitHub Arc — How to Work

Every piece of work in this sprint follows the same arc. Do not skip steps.

| **Step** | **Action** | **Detail** |
| --- | --- | --- |
| **1** | Issue | Raise a GitHub Issue using the feature template. Include the AC, the Given/When/Then criterion, the endpoint, and the Tool it reads. |
| **2** | Branch | Create a feature branch from main. Name it after the Issue (e.g. feature/ac-06-subscriber-endpoint). |
| **3** | Explore | Enter Plan Mode (Shift+Tab in Claude Code). Map the endpoint before writing any code. |
| **4** | Plan | Review the plan. This is a 🔴 Human Decision gate — confirm the approach before proceeding. |
| **5** | Build | Implement the endpoint using lib/data.js getters. Add the test. Do not touch the data files. |
| **6** | Test | Run npm test. All tests must pass before opening a PR. |
| **7** | PR + Review | Open the PR. Run the AI review pass. Address any findings. |
| **8** | Merge | 🔴 Human Decision — always. You approve and merge. Claude does not merge. |

# 4.  Acceptance Criteria — Sprint 2

Each AC below must pass before Sprint 2 — and therefore the whole prototype — is considered complete. All five are TODO and depend on a green Sprint 1.

## AC-06

| **AC-06  —  Detail and provider views open correctly from the result page** |
| --- |
| **Build status:  ****TODO — BUILD REQUIRED**   │   Tools: Tools 4, 5, 6, 7 |
| **Given  **a user is on the Address Result page, |
| **When  **they activate the link or button to open the detail view (active address) or the provider view (non-active address), |
| **Then  **Page 3 opens in the correct mode: details mode displays the full subscriber, network, and service detail for an active address; providers mode displays the Tool 7 provider list for the selected technology. |
| **Endpoint(s) required:**   GET /api/locations/:id/subscriber   ← TODO (Tool 4, active only)   GET /api/locations/:id/network      ← TODO (Tool 5, active only)   GET /api/locations/:id/service      ← TODO (Tool 6, active only)   GET /api/technology/:tech/providers ← TODO (Tool 7) |
| **Note  ***The most endpoint-heavy AC. Page 3 chooses its endpoints based on the ?mode= URL param. Details mode uses Tools 4-6; providers mode uses Tool 7.* |

## AC-07

| **AC-07  —  Provider names and count match the data** |
| --- |
| **Build status:  ****TODO — BUILD REQUIRED**   │   Tools: Tool 7 |
| **Given  **a user has navigated to Page 3 in providers mode for a given access technology, |
| **When  **the provider list renders, |
| **Then  **the number of providers displayed and each provider name exactly match the records in Tool 7 for that technology, with no additions, omissions, or alterations. |
| **Endpoint(s) required:**   GET /api/technology/:tech/providers |
| **Note  ***The Tester will verify counts per technology (e.g. Fixed Wireless shows exactly 2). Return the Tool 7 list unmodified.* |

## AC-08

| **AC-08  —  Back navigation keeps the selected address** |
| --- |
| **Build status:  ****TODO — BUILD REQUIRED**   │   Tools: N/A |
| **Given  **a user has navigated from the Home page to the Address Result page or to Page 3, |
| **When  **the Back button is activated, |
| **Then  **the user is returned to the previous page and the address that was selected or searched remains visible in the search field on the Home page. |
| **Endpoint(s) required:**   None — frontend behaviour only |
| **Note  ***Use history.back(). Do not hard-code a URL. The selected address must persist — consider how state is carried between pages.* |

## AC-09

| **AC-09  —  The app works on laptop and mobile with everything clearly labelled** |
| --- |
| **Build status:  ****TODO — BUILD REQUIRED**   │   Tools: N/A |
| **Given  **the app is loaded at a laptop viewport width of 1280px and separately at a mobile viewport width of 375px, |
| **When  **a user navigates through all three pages, |
| **Then  **all content is readable without horizontal scrolling, all interactive elements are operable, and every RAG status indicator (network and service health) displays a text label alongside its colour indicator. |
| **Endpoint(s) required:**   None — frontend / CSS behaviour only |
| **Note  ***Test at 375px and 1280px. The UX Designer reviews contrast and focus order. RAG must never rely on colour alone.* |

## AC-10

| **AC-10  —  The team can demo one active and one non-active journey** |
| --- |
| **Build status:  ****TODO — BUILD REQUIRED**   │   Tools: Tools 1-7 |
| **Given  **the prototype is running and the team has nominated one active address (e.g. Carlton) and one non-active address (e.g. Williamstown), |
| **When  **the demo is conducted, |
| **Then  **the active journey (Home → Address Result with subscriber/network/service data → Page 3 details view) and the non-active journey (Home → Address Result with product choices → Page 3 providers view) both complete from start to finish without errors. |
| **Endpoint(s) required:**   All 8 endpoints across both journeys |
| **Note  ***This is the integration check. It only passes once every other AC is green. Rehearse both journeys before the showcase.* |

# 5.  Endpoint Build Tasks

Sprint 2 has four endpoints to build. The three active-only endpoints (subscriber, network, service) share the same isActive() guard pattern — build subscriber first, then reuse the pattern. The providers endpoint completes the catalogue side and unlocks Page 3 providers mode.

## Task 1 of 4  —  Subscriber endpoint

| **TODO — IMPLEMENT IN server.js   **  │  AC ref: AC-06  │  Tool: Tool 4 |
| --- |
| **GET ****/api/locations/:id/subscriber** |
| **Guard: ****Active only — non-active must return 404 (confirm the agreed status code)** Raise a GitHub Issue using the feature template before writing any code. Guard first: check data.isActive(req.params.id). If not active, return the agreed status (404) — do not return any record. For active locations, return data.getSubscriber(req.params.id) including upgrade_eligible. Write a test for an active location AND a test confirming a non-active location returns no record. Run npm test. All tests must pass before opening the PR. Open the PR, run the AI review pass, then merge (🔴 human approval required). |

## Task 2 of 4  —  Network endpoint

| **TODO — IMPLEMENT IN server.js   **  │  AC ref: AC-06  │  Tool: Tool 5 |
| --- |
| **GET ****/api/locations/:id/network** |
| **Guard: ****Active only — non-active must return 404** Raise a GitHub Issue before writing any code. Reuse the isActive() guard pattern from Task 1. For active locations, return data.getNetwork(req.params.id). network_status is a RAG value. Write a test for active and a test confirming non-active returns no record. Run npm test. All tests must pass before opening the PR. Open the PR, run the AI review pass, then merge (🔴 human approval required). |

## Task 3 of 4  —  Service endpoint

| **TODO — IMPLEMENT IN server.js   **  │  AC ref: AC-06  │  Tool: Tool 6 |
| --- |
| **GET ****/api/locations/:id/service** |
| **Guard: ****Active only — non-active must return 404** Raise a GitHub Issue before writing any code. Reuse the isActive() guard pattern. service_health is a RAG value. For active locations, return data.getService(req.params.id) including open tickets and appointments. Write a test for active and a test confirming non-active returns no record. Run npm test. All tests must pass before opening the PR. Open the PR, run the AI review pass, then merge (🔴 human approval required). |

## Task 4 of 4  —  Providers endpoint

| **TODO — IMPLEMENT IN server.js   **  │  AC ref: AC-07  │  Tool: Tool 7 |
| --- |
| **GET ****/api/technology/:tech/providers** |
| **Guard: **None — return empty array or 404 if technology string not recognised Raise a GitHub Issue before writing any code. Implement in server.js. Use data.getProvidersForTechnology(req.params.tech). The :tech param will be URL-encoded — use decodeURIComponent if needed. Provider names and count must exactly match Tool 7 — return the list unmodified. Write a test asserting the exact count for at least two technologies (e.g. Fixed Wireless = 2). Run npm test. All tests must pass before opening the PR. Open the PR, run the AI review pass, then merge (🔴 human approval required). |

# 6.  Page 3 — Details & Providers

Page 3 (public/details.html) is a shell in the starter. Building it is the main frontend task in Sprint 2. It operates in two modes selected by a ?mode= URL parameter, and is reached from the Address Result page built in Sprint 1.

## Mode logic

| **?mode= value** | **What Page 3 must show** |
| --- | --- |
| **details** | Full subscriber detail (Tool 4)  │  Network health and sync speeds (Tool 5)  │  Service tickets and appointments (Tool 6). For active addresses only. |
| **providers** | Provider list for the selected technology (Tool 7), read from the ?tech= URL param. Names and count must match Tool 7 exactly. |

## Build steps

- Read the ?mode= URL param to decide which view to render. Read the location id (and ?tech= for providers mode) from the URL.

- Details mode: call the subscriber, network, and service endpoints and render the combined detail. This path is for active addresses only — satisfies AC-06 details path.

- Providers mode: call GET /api/technology/:tech/providers using the URL-encoded ?tech= param, and render the provider list — satisfies AC-06 providers path and AC-07.

- Provider names and count must exactly match Tool 7. Do not deduplicate, reorder for cosmetics, or relabel.

- Wire the Back button to history.back() — do not hard-code a URL. The selected address must still be present on the Home page when the user returns (AC-08).

- All RAG status indicators (network health, service health) must carry a text label — colour alone is not sufficient (AC-09).

- Test the full layout at 1280px and 375px. No horizontal scroll; all controls operable (AC-09).

| **DESIGN HANDOFF:  **The UX Designer will commit design/details.html to the repository. Raise a design-handoff Issue and implement Page 3 from that HTML as the spec, wiring it to the API data. Do not invent the layout. |
| --- |

## Navigation & responsiveness (AC-08, AC-09)

These two ACs have no endpoint dependency but must be verified across all three pages before the demo:

- AC-08: from Page 2 or Page 3, the Back button returns the user to the Home page with the previously selected address still in the search field. Use history.back().

- AC-09: load every page at 1280px and 375px. Confirm no horizontal scrolling, all interactive elements operable, and every RAG indicator has a visible text label.

# 7.  Definition of Done — Sprint 2

Sprint 2 — and the whole prototype — is complete when all of the following are true:

| **✓** | **Criterion** |
| --- | --- |
| □ | Detail and provider views open correctly from the Address Result page in the right mode (AC-06). |
| □ | Page 3 details mode shows full subscriber, network, and service detail for an active address (AC-06). |
| □ | Page 3 providers mode shows the Tool 7 provider list for the selected technology (AC-06, AC-07). |
| □ | Provider names and count exactly match Tool 7 for every technology, verified by test (AC-07). |
| □ | Back navigation returns to the previous page with the selected address retained, using history.back() (AC-08). |
| □ | All three pages work at 1280px and 375px with no horizontal scroll and all controls operable (AC-09). |
| □ | Every RAG status indicator carries a visible text label — colour is never the only signal (AC-09). |
| □ | The subscriber, network, and service endpoints all guard with isActive() — non-active returns the agreed status and no record, verified by test. |
| □ | npm test passes with zero failures (worked + extended path matrix). |
| □ | All four endpoints built via the GitHub Arc: Issue → Branch → Build → Test → PR → AI Review → Human Merge. |
| □ | No data files have been modified. |
| □ | Page 3 is implemented from the UX design handoff HTML (design/details.html). |
| □ | Both demo journeys — active (Carlton) and non-active (Williamstown) — run end to end without error (AC-10). |

| **READY FOR SHOWCASE:  **With Sprint 2 merged, all ten acceptance criteria are met. Before the showcase, rehearse the two-minute demo: the active journey (Carlton) and the non-active journey (Williamstown). Name your two 🔴 human decision moments — the 404/403 rule and the merge approval — and be ready to say where Claude helped and where your judgment was the deciding factor. |
| --- |

	Engineer  ·  NBN Co	Confidential  ·  June 2026