# Qalamari Lab - Playwright Practice Sandbox

A small, static site designed to practice real-world Playwright locator decisions:
- getByRole / getByLabel / getByText
- data-testid
- CSS selectors
- XPath (only when needed)
- timing/visibility issues
- hover reveals
- iframe + shadow DOM basics

## Run locally
Option A: open `index.html` directly in a browser.

Option B (recommended): run a simple static server
- Node:
  - `npx http-server -p 3000`
  - open http://localhost:3000

## How to practice with Playwright
1) Install Playwright in any project:
   - `npm init -y`
   - `npm i -D @playwright/test`
   - `npx playwright install`

2) Use Codegen against the site:
   - `npx playwright codegen http://localhost:3000`

Rules of thumb to practice:
- Prefer getByRole/getByLabel first
- Use data-testid when semantics are ambiguous
- Avoid brittle CSS based on layout or long ancestry
- Use XPath only when it adds real value
- Let runtime DOM truth win (visibility, attached, enabled)