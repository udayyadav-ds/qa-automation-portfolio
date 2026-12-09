# QA Automation Portfolio

Automated UI and API tests I wrote to practise test automation.

- **UI tests:** Playwright (TypeScript) against [Sauce Demo](https://www.saucedemo.com), a public practice shop. 12 tests covering login, session handling, cart, sorting and checkout. Each test runs on Chromium, Firefox and WebKit.
- **API tests:** Postman collection run from the command line with Newman against [JSONPlaceholder](https://jsonplaceholder.typicode.com). 9 requests covering GET, POST, PUT, PATCH and DELETE with status, schema, filter, negative and response-time assertions.
- **CI:** GitHub Actions runs both suites on every push and uploads the Playwright HTML report.

## Run it

```bash
npm install
npx playwright install
npm run test:ui     # Playwright, all three browsers
npm run test:api    # Newman
npm run report      # open the Playwright HTML report
```

## What the tests check

| Area | Examples |
| --- | --- |
| Login | valid login, wrong password, empty username, empty password, locked-out user |
| Session | protected page without login, back button after logout shows no records |
| Cart and checkout | badge count, remove item, price sort order, missing first name, full order |
| API | status codes, response schema, 100 posts returned, filter by userId, 404 for a missing post, create/update/patch/delete, valid comment emails |

## Notes

The test targets are public practice sites, so results can change if the sites change.
