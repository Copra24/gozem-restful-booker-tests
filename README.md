# Gozem QA Engineer Assessment — Exercise 2: restful-booker Automated Suite

Automated API test suite for the [restful-booker](https://restful-booker.herokuapp.com/apidoc/index.html) booking flow, built with **Playwright (TypeScript)** using a Page Object Model pattern adapted for APIs (a "service object" per resource) and **Allure** reporting.

## Why Playwright

Matches the stack used in production QA work (Playwright/TS), gives a built-in `APIRequestContext` for pure API testing with no browser overhead, and has first-class TypeScript + parallel execution support out of the box.

## Architecture

```
src/
  api/            Service objects — one class per REST resource (AuthApi, BookingApi)
  types/          Shared TypeScript interfaces for request/response payloads
  data/           Test data builders (no hardcoded literals scattered across specs)
  fixtures/       Custom Playwright fixtures — inject a ready BookingApi/AuthApi/token per test
tests/
  booking-crud.spec.ts         Required scenarios: create → get → update → delete
  booking-security.spec.ts     Auth/authorization boundary and input-validation cases
  booking-performance.spec.ts  Response-time assertions on core endpoints
```

This mirrors the intent of the Page Object Model for UI tests: specs never call `request.post(...)` directly — they go through a service object, so if the API contract changes, only one file needs an edit.

## Coverage against the assessment brief

| Requirement | Where |
#1 | Create a booking | `booking-crud.spec.ts`  |
#2 | Get the booking created above | `booking-crud.spec.ts`  |
#3 | Update booking (checkout date + additional needs) | `booking-crud.spec.ts` , re-verified in  |
#5 | Delete a booking | `booking-crud.spec.ts`, re-verified in  |
#6 | API security testing | `booking-security.spec.ts` - missing/invalid token rejections, bad credentials, unauthorized mutation attempts |
#7 | Performance testing | `booking-performance.spec.ts` - response-time thresholds on ping/create/list |
#8 | Reporting (Allure) | `allure-playwright` reporter wired into `playwright.config.ts`, published by CI |
#9 | CI (bonus) | `.github/workflows/api-tests.yml` - runs the suite on every push/PR |
#10| PATCH coverage (extra) | `booking-crud.spec.ts` #5 - partial update, verifies untouched fields are preserved |

## Setup

```bash
npm install
npx playwright install --with-deps chromium   

## Running the suite

```bash
npm test                 # run all tests headlessly
npm run test:report      # open the Playwright HTML report
npm run allure:generate  # build the Allure report from allure-results/
npm run allure:open      # serve the Allure report
```

## Notes on API behaviour worth flagging to the team

- `POST /auth` returns **HTTP 200** with `{"reason": "Bad credentials"}` on a wrong password rather than a 401/403 - documented in `booking-security.spec.ts` so it isn't mistaken for a test bug later.
- `PUT`/`DELETE` without a valid `Cookie: token=...` (or Basic auth) return **403**.
- `DELETE` and `POST /ping` both return **201 Created**, not 200/204, per the documented contract.
- The suite targets the shared public Heroku instance, which is occasionally rate-limited or slow; `MAX_RESPONSE_TIME_MS` in `booking-performance.spec.ts` is intentionally generous (3s) for that reason - tighten it against a dedicated test environment.

## CI

`.github/workflows/api-tests.yml` runs the suite on every push/PR to `main` and publishes the Playwright HTML report and Allure results as build artifacts.

## Possible next steps (not implemented here, flagged for scope)

- Contract/schema validation (e.g. `zod` or `ajv`) instead of shape-checking via TypeScript interfaces alone.
- A dedicated load-testing pass (k6/Gatling) for real performance testing beyond single-request latency checks.
- Cucumber/Gherkin preprocessor layer (mentioned as an optional bonus) — not added since it would duplicate the scenarios already expressed as Playwright tests; happy to add if the team prefers Gherkin-style specs for non-technical stakeholders.
