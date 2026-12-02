# API Testing Report
Endpoints discovered via Chrome DevTools > Network > Fetch/XHR while using the app.
Import `campuspe.postman_collection.json`, set variables, replace TEMPLATE requests with real endpoints.

| # | Endpoint | Method | Scenario | Expected | Actual | Status | Evidence |
|---|---|---|---|---|---|---|---|
| 1 | | | Valid request | 200 + correct schema | | | |
| 2 | | | Missing required field | 400 + message | | | |
| 3 | | | No/invalid token | 401/403 | | | |
| 4 | | | Invalid ID | 404 | | | |
| 5 | | | Oversized payload | 4xx, never 500 | | | |
| 6 | | | Response time | under 2s | | | |
Also check: no stack traces or sensitive data in responses, sensible CORS.
