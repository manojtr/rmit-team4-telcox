Telco X — Sprint 1 Developer Brief  |  NBN Co × RMIT

**SPRINT 1**

**DEVELOPER BRIEF**

Telco X Service Availability Prototype

*NBN Co × RMIT  ·  Agentic AI **&** the Future of Software Engineering*

| **Sprint** | Sprint 1 of 2 |
| --- | --- |
| **ACs in scope** | AC-01, AC-02, AC-03, AC-04, AC-05 |
| **Pages in scope** | Page 1 (Home & Search), Page 2 (Address Result) |
| **Endpoints** | GET /api/locations  ·  GET /api/locations/:id  ·  GET /api/locations/:id/technology  ·  GET /api/technology/:tech/products |
| **Stack** | Node.js + Express  ·  Vanilla HTML/CSS/JS  ·  Jest + supertest |
| **Audience** | Engineer — NBN Co build team |
| **Date** | June 2026 |
| **Status** | Ready to build |

# 1.  Sprint 1 Overview

Sprint 1 delivers the foundational search and result layer of the Telco X prototype — the parts a user touches before any active or non-active branch logic. By the end of this sprint, a user should be able to search or select any of the ten known addresses, see the correct result page with a map pin, and — for non-active addresses — see valid product choices for their technology.

Sprint 2 will build on this foundation to deliver the active subscriber path, provider views, navigation behaviour, and the full end-to-end demo.

| **AC** | **Title** | **Page** | **Build status** |
| --- | --- | --- | --- |
| AC-01 | All ten addresses can be searched or selected | Page 1 | **IMPLEMENTED** |
| AC-02 | Unknown address shows a helpful error | Page 1 | **IMPLEMENTED** |
| AC-03 | Result page shows correct address and map pin | Page 2 | **IMPLEMENTED** |
| AC-04 | Active addresses show subscriber, network, and service info | Page 2 | **TODO** |
| AC-05 | Non-active addresses show valid product choices | Page 2 | **TODO** |

| **GOOD NEWS:  **AC-01, AC-02, and AC-03 are already satisfied by the two worked endpoints in the starter repo. You only need to build two new endpoints and implement Page 2 branching logic to complete Sprint 1. |
| --- |

# 2.  Guardrails

These rules apply to every line of code written in Sprint 1. They are not optional.

- Access all data through lib/data.js getters only. Never read or edit the JSON tool files directly.

- Do not modify any file in the data/ directory. The challenge data is read-only.

- No real carrier names, retailer names, nbn™ branding, or logos in the UI.

- No internet calls, external API calls, or live integrations.

- Guard Tools 4, 5, and 6 with isActive(id) — non-active addresses must not return subscriber, network, or service records. This applies in Sprint 1 even though those endpoints are Sprint 2 work: set up the pattern now.

- Run npm test after each endpoint is implemented. Fix before moving on.

- The Git merge is always a 🔴 Human Decision. Claude may open the PR; a person approves and merges.

| **UNDEFINED RULE:  **What HTTP status code should non-active subscriber/network/service requests return? Decide as a team before Sprint 2 begins. The recommended answer is 404. Record the decision in the GitHub Issue. |
| --- |

# 3.  GitHub Arc — How to Work

Every piece of work in this sprint follows the same arc. Do not skip steps.

| **Step** | **Action** | **Detail** |
| --- | --- | --- |
| **1** | Issue | Raise a GitHub Issue using the feature template. Include the AC, the Given/When/Then criterion, the endpoint, and the Tool it reads. |
| **2** | Branch | Create a feature branch from main. Name it after the Issue (e.g. feature/ac-05-products-endpoint). |
| **3** | Explore | Enter Plan Mode (Shift+Tab in Claude Code). Map the endpoint before writing any code. |
| **4** | Plan | Review the plan. This is a 🔴 Human Decision gate — confirm the approach before proceeding. |
| **5** | Build | Implement the endpoint using lib/data.js getters. Add the test. Do not touch the data files. |
| **6** | Test | Run npm test. All tests must pass before opening a PR. |
| **7** | PR + Review | Open the PR. Run the AI review pass. Address any findings. |
| **8** | Merge | 🔴 Human Decision — always. You approve and merge. Claude does not merge. |

# 4.  Acceptance Criteria — Sprint 1

Each AC below must pass before Sprint 1 is considered complete. ACs marked IMPLEMENTED are already passing in the starter. ACs marked TODO require you to build the endpoint and page logic.

## AC-01

| **AC-01  —  All ten addresses can be searched or selected** |
| --- |
| **Build status:  ****IMPLEMENTED**   │   Tools: Tool 1 |
| **Given  **the app is running, |
| **When  **a user searches by text or selects from a list for each of the ten known addresses in Tool 1, |
| **Then  **the Address Result page loads successfully for every one of the ten addresses with no errors. |
| **Endpoint(s) required:**   GET /api/locations   GET /api/locations/:id |
| **Note  ***Both endpoints are implemented in the starter. Verify with: npm test.* |

## AC-02

| **AC-02  —  Unknown address shows a helpful error** |
| --- |
| **Build status:  ****IMPLEMENTED**   │   Tools: Tool 1 |
| **Given  **the app is running and a user enters a free-text address that does not match any of the ten known records in Tool 1, |
| **When  **the search is submitted, |
| **Then  **a message is displayed on the Home page explaining that the address was not found, and the user remains on the Home page with the search field still visible. |
| **Endpoint(s) required:**   GET /api/locations/:id |
| **Note  ***The 404 response with a human-readable message is already implemented. Check the message text is user-friendly in the browser.* |

## AC-03

| **AC-03  —  The result page shows the correct address and map pin** |
| --- |
| **Build status:  ****IMPLEMENTED**   │   Tools: Tool 1 |
| **Given  **a user has searched or selected a known address, |
| **When  **the Address Result page renders, |
| **Then  **the address text displayed matches the selected address from Tool 1, and a map pin is shown at the latitude and longitude coordinates recorded in Tool 1 for that address. |
| **Endpoint(s) required:**   GET /api/locations/:id |
| **Note  ***Coordinates are included in the existing endpoint response. Page 2 must consume them to render the map pin — this is a frontend task.* |

## AC-04

| **AC-04  —  Active addresses show subscriber, network, and service info** |
| --- |
| **Build status:  ****TODO — BUILD REQUIRED**   │   Tools: Tools 4, 5, 6 |
| **Given  **a user has navigated to the Address Result page for an address with connection_status of active, |
| **When  **the page renders, |
| **Then  **the subscriber's current product and connection date (Tool 4), network health RAG status and sync speeds (Tool 5), and open service tickets and service health RAG status (Tool 6) are all displayed on the page. |
| **Endpoint(s) required:**   GET /api/locations/:id/subscriber   ← TODO (Tool 4, active only)   GET /api/locations/:id/network      ← TODO (Tool 5, active only)   GET /api/locations/:id/service      ← TODO (Tool 6, active only) |
| **Note  ***All three endpoints require isActive() guard. Non-active must return 404. Decide the exact status code as a team before implementing.* |

## AC-05

| **AC-05  —  Non-active addresses show valid product choices for their technology** |
| --- |
| **Build status:  ****TODO — BUILD REQUIRED**   │   Tools: Tools 2, 3 |
| **Given  **a user has navigated to the Address Result page for an address with connection_status of previous or never, |
| **When  **the page renders, |
| **Then  **the product choices displayed are those listed in Tool 3 for the access technology recorded in Tool 2 for that address, and no subscriber, network, or service records from Tools 4, 5, or 6 are shown. |
| **Endpoint(s) required:**   GET /api/locations/:id/technology   ← TODO (Tool 2)   GET /api/technology/:tech/products  ← TODO (Tool 3) |
| **Note  ***These two endpoints are called in sequence on Page 2: get the technology for the address, then get the products for that technology. Build and test technology first.* |

# 5.  Endpoint Build Tasks

The two worked endpoints (GET /api/locations and GET /api/locations/:id) are already complete. The two tasks below are the only new endpoints needed for Sprint 1. Build them in order — technology must exist before products can be called.

## Task 1 of 2  —  Technology endpoint

| **TODO — IMPLEMENT IN server.js   **  │  AC ref: AC-05  │  Tool: Tool 2 |
| --- |
| **GET ****/api/locations/:id/technology** |
| **Guard: **None — return 404 if location ID is unknown Raise a GitHub Issue using the feature template before writing any code. Implement in server.js. Use data.getTechnology(req.params.id). Return 404 with a message if the location ID does not exist in Tool 1. Return the technology object for valid IDs — no active/non-active guard needed. Write a test for a known location and a test for an unknown location. Run npm test. All tests must pass before opening the PR. Open the PR, run the AI review pass, then merge (🔴 human approval required). |

## Task 2 of 2  —  Products endpoint

| **TODO — IMPLEMENT IN server.js   **  │  AC ref: AC-05  │  Tool: Tool 3 |
| --- |
| **GET ****/api/technology/:tech/products** |
| **Guard: **None — return empty array or 404 if technology string not recognised Raise a GitHub Issue before writing any code. Implement in server.js. Use data.getProductsForTechnology(req.params.tech). The :tech param will be URL-encoded — use decodeURIComponent if needed. Return the product list for the technology. Return 404 or empty array for an unknown tech string. Write a test for a valid technology (e.g. FTTP) and a test for an unknown technology string. Run npm test. All tests must pass before opening the PR. Open the PR, run the AI review pass, then merge (🔴 human approval required). |

# 6.  Page 2 — Address Result

Page 2 (public/result.html) is a shell in the starter. Building it is the main frontend task in Sprint 1. It must handle two distinct paths based on connection_status from the GET /api/locations/:id response.

## Branch logic

| **connection_status** | **What Page 2 must show** |
| --- | --- |
| **active** | Address text + map pin  │  Subscriber info (Tool 4)  │  Network health RAG (Tool 5)  │  Service tickets RAG (Tool 6)  │  Upgrade card if upgrade_eligible = true |
| **previous / never** | Address text + map pin  │  Valid product choices (Tools 2 + 3)  │  NO subscriber, network, or service records |

## Build steps

- Fetch the location using GET /api/locations/:id. Extract connection_status, address text, latitude, and longitude.

- Render the address text and map pin using the Tool 1 coordinates — this satisfies AC-03.

- Branch on connection_status: if active, call the three active-only endpoints (Sprint 1 scope includes scaffolding the calls; the endpoints themselves are built in Sprint 2). If previous or never, call the technology and products endpoints.

- For the non-active path: call GET /api/locations/:id/technology to get the access technology, then call GET /api/technology/:tech/products and render the product list.

- Do not render any subscriber, network, or service data for non-active addresses.

- Do not show the upgrade card if upgrade_eligible is false.

- All RAG status indicators (network health, service health) must carry a text label — colour alone is not sufficient.

| **DESIGN HANDOFF:  **The UX Designer will commit design/result.html to the repository. Raise a design-handoff Issue and implement Page 2 from that HTML as the spec, wiring it to the API data. Do not invent the layout. |
| --- |

# 7.  Definition of Done — Sprint 1

Sprint 1 is complete when all of the following are true:

| **✓** | **Criterion** |
| --- | --- |
| □ | All ten addresses can be searched or selected without error (AC-01). |
| □ | An unknown address input returns a visible, helpful error on the Home page (AC-02). |
| □ | The Address Result page shows correct address text and a map pin at Tool 1 coordinates for any known address (AC-03). |
| □ | The Address Result page branches correctly: active addresses trigger the active data path; previous/never addresses show product choices with no subscriber/network/service data (AC-04 scaffold + AC-05). |
| □ | GET /api/locations/:id/technology returns the correct Tool 2 data for all known locations. |
| □ | GET /api/technology/:tech/products returns the correct Tool 3 product list for all technologies. |
| □ | npm test passes with zero failures. |
| □ | Both new endpoints have been built via the GitHub Arc: Issue → Branch → Build → Test → PR → AI Review → Human Merge. |
| □ | No data files have been modified. |
| □ | Page 2 is implemented from the UX design handoff HTML. |

| **SPRINT 2 PREVIEW:  **Sprint 2 covers AC-06 through AC-10: the active subscriber detail path (Tools 4, 5, 6), Page 3 (details + providers modes), back navigation, responsiveness, and the end-to-end demo. The isActive() guard pattern established in Sprint 1 will be the foundation. |
| --- |

	Engineer  ·  NBN Co	Confidential  ·  June 2026