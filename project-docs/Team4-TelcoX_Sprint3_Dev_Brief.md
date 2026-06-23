Telco X — Sprint 3 Developer Brief  |  NBN Co × RMIT

**SPRINT 3**

**DEVELOPER BRIEF**

Telco X Service Availability Prototype

*NBN Co × RMIT  ·  Agentic AI **&** the Future of Software Engineering*

| **Sprint** | Sprint 3 — Change Request |
| --- | --- |
| **ACs in scope** | CR-01, CR-02, CR-03, CR-04, CR-05, CR-06, CR-07, CR-08 |
| **Feature in scope** | Modem Placement Assistant — new page (public/modem-placement.html) |
| **Stack** | Node.js + Express  ·  Vanilla HTML/CSS/JS  ·  Jest + supertest |
| **Audience** | Engineer — NBN Co build team |
| **Date** | June 2026 |
| **Status** | Ready to build — depends on Sprint 2 complete |

# **1.  Sprint 3 Overview**

Sprint 3 delivers the Modem Placement Assistant — a new, self-contained change request that adds a Wi-Fi setup helper to the existing Telco X prototype. It is built on top of the completed Sprint 1 and Sprint 2 foundations but does not modify any of the three existing pages or their endpoints.

The assistant allows a user to upload a photo of their modem and a floorplan image, then receive 3–5 practical placement tips based on the detected conditions. The AI analysis output may be mocked, rule-based, or real — what matters for assessment is that the tip logic responds correctly to the condition inputs defined in the change request, and that the team can explain how a real vision model could replace the mock logic at showcase time.

By the end of this sprint, the prototype must support the full demo sequence from the CR AC document: original address search journey → address result page → modem placement assistant → two uploaded images → generated placement tips with disclaimer → showcase explanation.

| **AC** | **Title** | **Area** | **Build Status** |
| --- | --- | --- | --- |
| CR-01 | User can access the modem placement assistant from the app | Access | **TODO** |
| CR-02 | User can provide two image uploads with preview | Upload | **TODO** |
| CR-03 | Get placement tips triggers a visible loading state | Analyse | **TODO** |
| CR-04 | Results section shows 3 to 5 placement tips | Results | **TODO** |
| CR-05 | Tips respond dynamically to the selected conditions | Logic | **TODO** |
| CR-06 | An indicative-only disclaimer is shown with the tips | Results | **TODO** |
| CR-07 | A privacy message is shown before or during upload | Privacy | **TODO** |
| CR-08 | The existing three-page flow continues to work unchanged | Regression | **TODO** |

| **DEPENDENCY:  **Sprint 3 assumes Sprint 2 is merged and green. The modem placement assistant is additive — it introduces a new page (public/modem-placement.html) and a new navigation entry point. No existing endpoints, pages, or data files are modified. |
| --- |

# **2.  Guardrails**

These rules apply to every line of code written in Sprint 3. They are not optional.

- Do not modify any file in the data/ directory. The challenge data is read-only.

- Do not modify server.js, public/index.html, public/result.html, or public/details.html. All Sprint 3 code lives in public/modem-placement.html and any supporting CSS or JS files.

- No real carrier names, retailer names, nbn™ branding, or logos in the UI.

- No internet calls or external API calls. If using an AI vision model, it must be called from within the app via a proxied or local service — confirm with the team before proceeding.

- The modem placement assistant must open within the existing app, not as a separate tab or external URL.

- All tips output must match the condition-to-tip reference table in Section 5. Whether the logic is mocked, rule-based, or real, the correct tip must appear for the correct condition.

- A privacy message must be visible before or during upload — do not skip this.

- Run npm test after each task. All existing Sprint 1 and Sprint 2 tests must still pass with zero failures.

- The Git merge is always a 🔴 Human Decision. Claude may open the PR; a person approves and merges.

# **3.  GitHub Arc — How to Work**

Every piece of work in this sprint follows the same arc. Do not skip steps.

| **Step** | **Action** | **Detail** |
| --- | --- | --- |
| 1 | **Issue** | Raise a GitHub Issue using the feature template. Include the AC reference, the Given/When/Then criterion, and the UI element or behaviour being implemented. |
| 2 | **Branch** | Create a feature branch from main. Name it after the Issue (e.g. feature/cr-01-modem-nav-entry). |
| 3 | **Explore** | Enter Plan Mode (Shift+Tab in Claude Code). Map the UI change or logic before writing any code. |
| 4 | **Plan** | Review the plan. This is a 🔴 Human Decision gate — confirm the approach before proceeding. |
| 5 | **Build** | Implement the feature. Keep all logic in public/modem-placement.html. Do not touch server.js or the data files. |
| 6 | **Test** | Run npm test. All existing tests must still pass. Manually verify the new feature against the AC. |
| 7 | **PR + Review** | Open the PR. Run the AI review pass. Address any findings. |
| 8 | **Merge** | 🔴 Human Decision — always. You approve and merge. Claude does not merge. |

# **4.  Acceptance Criteria — Sprint 3**

Each AC below must pass before Sprint 3 is considered complete. All ACs are new feature work — none are pre-implemented.

## **CR-01**

| **CR-01  —  User can access the modem placement assistant from the app** |
| --- |
| **Build status:  ****TODO — BUILD REQUIRED** |
| **Given** | a user is anywhere in the existing Telco X app, |
| **When** | they click "Improve your Wi-Fi setup" in the navigation and then "Check modem placement", |
| **Then** | the modem placement assistant view opens without leaving or breaking the existing app. |
| **Endpoint(s)** | None — frontend navigation / routing only |
| **Note  ***Add the navigation entry point to the shared nav or header. The assistant must open in-page, not as an external URL or new browser tab.* |

## **CR-02**

| **CR-02  —  User can provide two image uploads with preview** |
| --- |
| **Build status:  ****TODO — BUILD REQUIRED** |
| **Given** | the modem placement assistant view is open, |
| **When** | the user uploads or selects a modem photo and a floorplan image using the two upload controls, |
| **Then** | the interface displays a preview of each upload as a thumbnail or the file name, confirming both images have been provided. |
| **Endpoint(s)** | None — client-side file input handling only |
| **Note  ***Use standard **<**input type=**"**file**"**>** elements. Show a thumbnail or file name for each upload. The privacy message (CR-07) must be visible at this point.* |

## **CR-03**

| **CR-03  —  Get placement tips triggers a visible loading state** |
| --- |
| **Build status:  ****TODO — BUILD REQUIRED** |
| **Given** | both a modem photo and a floorplan image have been provided, |
| **When** | the user clicks the "Get placement tips" button, |
| **Then** | a loading state such as "Analysing your home setup..." is displayed before the results are shown. |
| **Endpoint(s)** | None — UI state management only |
| **Note  ***The button must be disabled or replaced with a spinner/loading message while analysis is in progress. Do not show results and the loading state simultaneously.* |

## **CR-04**

| **CR-04  —  Results section shows 3 to 5 placement tips** |
| --- |
| **Build status:  ****TODO — BUILD REQUIRED** |
| **Given** | the analysis step has completed, |
| **When** | the results section renders, |
| **Then** | between 3 and 5 practical placement tips are displayed in a clearly labelled results section. |
| **Endpoint(s)** | None — UI rendering only |
| **Note  ***An optional confidence label (e.g. **"**Confidence: Medium**"**) may accompany the tips but is not a hard requirement for this AC.* |

## **CR-05**

| **CR-05  —  Tips respond dynamically to the selected modem and floorplan conditions** |
| --- |
| **Build status:  ****TODO — BUILD REQUIRED** |
| **Given** | the user has selected or simulated a specific modem condition (e.g. modem on floor, in cupboard, near kitchen) and a specific floorplan condition (e.g. apartment, large house, two storey), |
| **When** | the user requests placement tips, |
| **Then** | the tips returned reflect the chosen conditions — for example a modem-on-floor input produces a tip to raise the modem, and a large-house floorplan produces a mesh-extender tip. |
| **Endpoint(s)** | None — tip generation logic only |
| **Note  ***The output may be mocked, rule-based, or real. The condition-to-tip mapping in Section 5 is the reference for testing. The team must be able to explain at showcase time how a real AI vision model could replace the mock logic.* |

## **CR-06**

| **CR-06  —  An indicative-only disclaimer is shown with the tips** |
| --- |
| **Build status:  ****TODO — BUILD REQUIRED** |
| **Given** | the results section is displayed, |
| **When** | the user views the placement tips, |
| **Then** | a disclaimer is visible stating that the advice is indicative only and that actual Wi-Fi performance may depend on walls, building materials, device type, and network conditions. |
| **Endpoint(s)** | None — UI copy / display only |
| **Note  ***The disclaimer must be visible without the user needing to scroll or take any action. It should appear adjacent to or below the tips list.* |

## **CR-07**

| **CR-07  —  A privacy message is shown before or during upload** |
| --- |
| **Build status:  ****TODO — BUILD REQUIRED** |
| **Given** | the modem placement assistant view is open, |
| **When** | the user is presented with the upload controls, |
| **Then** | a privacy message is visible stating that images are used only to generate placement tips in this demo and that sensitive personal information should not be uploaded. |
| **Endpoint(s)** | None — UI copy / display only |
| **Note  ***The privacy message must be visible before the user interacts with the upload controls — do not show it only after upload. This is a showcase requirement and a guardrail for the demo.* |

## **CR-08**

| **CR-08  —  The existing three-page flow continues to work unchanged** |
| --- |
| **Build status:  ****TODO — VERIFY AFTER BUILD** |
| **Given** | the modem placement assistant has been added to the app, |
| **When** | a user completes the original journey (address search → address result → details or providers), |
| **Then** | all existing pages and acceptance criteria (AC-01 to AC-10) continue to function with no regressions introduced by the new feature. |
| **Endpoint(s)** | All existing endpoints — no new endpoints required |
| **Note  ***Run npm test to confirm all existing Sprint 1 and Sprint 2 tests pass. Manually walk both the active (Carlton) and non-active (Williamstown) journeys to verify no regressions.* |

# **5.  Condition-to-Tip Reference (for CR-05)**

Use the mappings below when implementing and testing CR-05. Each input condition must produce the matching style of tip. Whether the logic is mocked, rule-based, or powered by a real vision model, the output must reflect the selected condition.

## **Modem Photo Conditions**

| **Modem Photo Condition** | **Expected Tip** |
| --- | --- |
| Modem on floor | Raise the modem onto a table or shelf to improve signal spread. |
| Modem in cupboard | Move the modem into an open area. Cupboards can weaken Wi-Fi signal. |
| Modem near kitchen | Keep the modem away from microwaves and large appliances. |
| Modem near window | Move it closer to the centre of the home if possible. |
| Modem in central open area | Current placement looks reasonable. Focus on height and nearby obstructions. |

## **Floorplan Conditions**

| **Floorplan Condition** | **Expected Tip** |
| --- | --- |
| Apartment | Place the modem close to the middle of the apartment, away from bathrooms and utility rooms. |
| Small house | A central hallway or living area may provide better coverage. |
| Large house | Consider a mesh extender if bedrooms are far from the modem. |
| Two storey house | Place the modem near the centre of the level where internet is used most. |
| Long narrow home | Avoid placing the modem at one far end of the home. |

| **SHOWCASE NOTE:  **The team must be able to explain (1) which approach was used — mocked, rule-based, or real AI; (2) what the condition-to-tip mapping is and where it lives in the code; and (3) how a real AI vision model (e.g. Claude claude-sonnet-4-6 with vision) could replace the mock logic in a production version. Prepare a two-sentence explanation for each point before the showcase. |
| --- |

# **6.  Feature Build Tasks**

Sprint 3 has five build tasks. Complete them in order — navigation entry must exist before the upload UI, and upload must work before tip generation can be tested.

| **Task 1 of 5  —  Navigation entry point** |
| --- |
| **TODO — IMPLEMENT IN ****public/modem-placement.html**   │   AC ref: CR-01 **UI — shared navigation or header** **Guard:  **None — additive change to existing nav only Raise a GitHub Issue using the feature template before writing any code. Add an 'Improve your Wi-Fi setup' link to the shared navigation. Clicking it should reveal or navigate to a 'Check modem placement' option. Clicking 'Check modem placement' opens the modem placement assistant view (public/modem-placement.html or an in-page section). The existing nav links to Pages 1, 2, and 3 must continue to work. Run npm test to confirm no regressions. Open the PR, run the AI review pass, then merge (🔴 human approval required). |

| **Task 2 of 5  —  Upload controls and privacy message** |
| --- |
| **TODO — IMPLEMENT IN ****public/modem-placement.html**   │   AC ref: CR-02, CR-07 **UI — public/modem-placement.html upload section** **Guard:  **None — client-side only Raise a GitHub Issue before writing any code. Implement two file input controls: one labelled 'Upload modem photo' and one labelled 'Upload floorplan image'. Show a thumbnail or file name preview for each after selection. The privacy message must be visible adjacent to or above the upload controls before the user interacts — do not show it only after upload. Run npm test. Open the PR, run the AI review pass, then merge (🔴 human approval required). |

| **Task 3 of 5  —  Get placement tips button and loading state** |
| --- |
| **TODO — IMPLEMENT IN ****public/modem-placement.html**   │   AC ref: CR-03 **UI — public/modem-placement.html analyse section** **Guard:  **None — UI state management only Raise a GitHub Issue before writing any code. Add a 'Get placement tips' button that is only active when both images have been provided. On click, display a visible loading state (e.g. 'Analysing your home setup...' with a spinner or animation). Disable or hide the button during loading. Do not display results until analysis is complete. Run npm test. Open the PR, run the AI review pass, then merge (🔴 human approval required). |

| **Task 4 of 5  —  Tip generation logic and results section** |
| --- |
| **TODO — IMPLEMENT IN ****public/modem-placement.html**   │   AC ref: CR-04, CR-05, CR-06 **UI — public/modem-placement.html results section** **Guard:  **None — tip generation and display only Raise a GitHub Issue before writing any code. Implement the condition-to-tip logic using the reference table in Section 5. Whether mocked, rule-based, or AI-powered, the correct tip must appear for the correct condition. Display 3 to 5 tips in a clearly labelled results section. The indicative-only disclaimer must appear adjacent to or below the tips. The team must document which approach was used (mock / rule-based / real AI) in the GitHub Issue for showcase reference. Run npm test. Open the PR, run the AI review pass, then merge (🔴 human approval required). |

| **Task 5 of 5  —  Regression verification** |
| --- |
| **TODO — IMPLEMENT IN ****public/modem-placement.html**   │   AC ref: CR-08 **All existing pages and endpoints** **Guard:  **None — verification only Raise a GitHub Issue to track regression verification. Run npm test and confirm all Sprint 1 and Sprint 2 tests pass with zero failures. Manually walk the active address journey (Carlton: Home → Address Result → Details page) and the non-active address journey (Williamstown: Home → Address Result → Providers page). Confirm the modem placement assistant navigation entry does not break any existing route or page. Close the Issue and prepare the end-to-end demo sequence (see Section 7) for the showcase. |

# **7.  Demo Sequence — Showcase Preparation**

The showcase team must demonstrate the following sequence in order to evidence the change request end to end. Rehearse this before the showcase.

- The original address search journey (Home page with a known address).

- The selected address result page showing the correct address and map pin.

- Navigation to the modem placement assistant via 'Improve your Wi-Fi setup' → 'Check modem placement'.

- Upload or simulate two mock images: a modem photo and a floorplan.

- Click 'Get placement tips' and observe the loading state.

- The generated placement tips appear with the indicative-only disclaimer visible.

- A brief explanation of which approach was used (mocked / rule-based / real AI) and how a real AI vision model could replace the mock logic in production.

| **READY FOR SHOWCASE NOTE:  **Note: these tips are indicative only. Actual Wi-Fi performance may depend on walls, building materials, device type, and network conditions. |
| --- |

# **8.  Definition of Done — Sprint 3**

Sprint 3 is complete when all of the following are true:

| **✓** | **Criterion** |
| --- | --- |
| □ | Navigation entry point ('Improve your Wi-Fi setup' → 'Check modem placement') is visible from anywhere in the app and opens the assistant without breaking existing navigation (CR-01). |
| □ | Two upload controls are present with visible previews (thumbnail or file name) after selection (CR-02). |
| □ | A privacy message is visible before or during upload — not only after (CR-07). |
| □ | Clicking 'Get placement tips' with both images provided triggers a visible loading state (CR-03). |
| □ | The results section displays 3 to 5 placement tips after analysis completes (CR-04). |
| □ | Tips respond correctly to the selected modem and floorplan conditions as per the condition-to-tip reference table in Section 5 (CR-05). |
| □ | The indicative-only disclaimer is visible in the results section without requiring any user action (CR-06). |
| □ | npm test passes with zero failures across all Sprint 1, Sprint 2, and Sprint 3 tests (CR-08). |
| □ | Both existing demo journeys — active (Carlton) and non-active (Williamstown) — run end to end without error (CR-08 regression). |
| □ | All five tasks have been built via the GitHub Arc: Issue → Branch → Build → Test → PR → AI Review → Human Merge. |
| □ | No data files have been modified. |
| □ | The team can explain: (1) which tip-generation approach was used, (2) the condition-to-tip mapping, and (3) how a real AI vision model could replace it — all three points ready for the showcase. |
| □ | The full demo sequence in Section 7 has been rehearsed and runs without errors. |

| **READY FOR SHOWCASE:  **With Sprint 3 merged, all twelve acceptance criteria (AC-01 to AC-10 plus CR-01 to CR-08) are met. Rehearse the three-part demo: the active journey (Carlton), the non-active journey (Williamstown), and the modem placement assistant. Name your 🔴 Human Decision moments — the merge approvals and any undefined rules — and be ready to say where Claude helped and where your judgment was the deciding factor. |
| --- |

		Engineer  ·  NBN Co	Confidential  ·  June 2026	Page