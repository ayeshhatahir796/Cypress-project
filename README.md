# SauceDemo Cypress E2E Tests

CSE482 — Automated Software Testing — Part B (Cypress)

Target site: https://www.saucedemo.com (login: `standard_user` / `secret_sauce`)

## Setup
```
npm install
```

## Running
```
npx cypress open     # interactive runner, pick a spec, watch it run in a real browser
npx cypress run       # headless, prints a terminal summary — take your required screenshot here
```

## Files
```
cypress.config.js              baseUrl + e2e config
cypress/support/commands.js    custom cy.login(username, password) command
cypress/support/e2e.js         loads commands.js before every spec
cypress/e2e/login.cy.js        Task 1 — Login Test 1/2/3
cypress/e2e/navigation.cy.js   Task 1 — Navigation Test 1/2
cypress/e2e/checkout_form.cy.js Task 1 — Form Test 1 (checkout flow as the "form")
cypress/e2e/assertions.cy.js   Task 2 — be.visible / have.text / have.attr + negative assertion
cypress/e2e/aliases.cy.js      Task 2 — .as() / @alias reuse
```

## Notes
- Selectors use the site's own `[data-test="..."]` attributes where they
  exist (these are put there specifically for test automation and are more
  stable than CSS classes/IDs). A couple of elements (page `.title`, the
  product grid `.inventory_item`) don't have `data-test` and use their class
  instead.
- `cy.login()` (in `commands.js`) is the custom command for Task 2; every
  spec after `login.cy.js` uses it in a `beforeEach` instead of repeating
  the three login steps.
- "Form Test 1" uses SauceDemo's checkout form (first name / last name /
  zip → confirmation) since the site has no contact/search form — this
  satisfies "fill out a form, submit it, assert a confirmation message."
- I couldn't execute these against the live site from my sandbox (no
  general internet access there), so selectors are based on SauceDemo's
  well-documented, stable `data-test` attributes rather than a live run.
  **Run `npx cypress open` yourself first** and fix any selector that's
  drifted before you rely on these for submission — if anything fails,
  it's almost always one selector string, not the test logic.
- Paragraph for Task 2 submission (difficulty + how you solved it): write
  this yourself from what you actually hit while running these — that's
  the one part of this lab that has to be your own account.
