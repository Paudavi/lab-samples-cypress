# LabSamples · Cypress + TypeScript + Cucumber
 
[![E2E tests](https://github.com/Paudavi/lab-samples-cypress/actions/workflows/e2e.yml/badge.svg)](https://github.com/Paudavi/lab-samples-cypress/actions/workflows/e2e.yml)
 
Practice project for end-to-end and API test automation on a small sample-management web app.
 
## Stack
 
Cypress · TypeScript · Cucumber (Gherkin / BDD) · esbuild · GitHub Actions
 
## Highlights
 
- **Page Object Model** built from reusable components
- **Custom commands** for UI and API login, cached with `cy.session`
- **Fixtures** for test data and **`cy.intercept`** for network stubbing
- **API tests** with `cy.request` and token-based auth
- **Scenario Outlines and Data Tables** in Gherkin
- **Tagged suites** (`@smoke`, `@regression`, `@api`), retries and HTML reports
- **CI** on every push and PR, with smoke and regression running in parallel
 
## Getting started
 
```bash
npm install
npm run app              # start the app
npm run test:smoke       # quick check
npm run test:regression  # full suite
```
 
Other scripts are in `package.json`.