# Contributing to @skylink/aviation-sdk

Thank you for your interest in contributing! This guide covers everything you need to get started.

## Development Setup

```bash
# Clone the repo
git clone https://github.com/skylinkapi/aviation-sdk.git
cd aviation-sdk

# Install dependencies
npm install

# Build
npm run build

# Run tests
npm test

# Run tests in watch mode
npm run test:watch

# Type check
npm run typecheck

# Lint
npm run lint
```

## Project Structure

```
src/
  client.ts          # SkyLinkClient root class
  http.ts            # HTTP layer (ky wrapper + cleanParams)
  error.ts           # SkyLinkError class
  retry.ts           # Backoff utilities
  types/             # All TypeScript types (one file per domain)
  resources/         # One class per resource (weather, airports, etc.)

tests/
  unit/              # Pure unit tests (error, retry, http)
  resources/         # Integration-style tests per resource (MSW mocking)
  mocks/
    handlers.ts      # MSW v2 request handlers for all 29 endpoints
    fixtures/        # JSON sample response files
```

## Adding a New Endpoint

1. **Add types** in the relevant `src/types/*.ts` file (or create a new one)
2. **Export the type** from `src/types/index.ts`
3. **Add the method** to the appropriate resource class in `src/resources/`
4. **Add a fixture** in `tests/mocks/fixtures/`
5. **Add an MSW handler** in `tests/mocks/handlers.ts`
6. **Write a test** in the relevant `tests/resources/*.test.ts` file
7. **Export** any new public types from `src/index.ts`

## Code Style

- Follow existing TypeScript patterns (strict mode, ESM `.js` imports)
- Use `type` imports wherever possible (`import type { ... }`)
- Keep resource methods focused: one HTTP call per method
- Add JSDoc comments for all public methods

## Releasing

This project uses [Changesets](https://github.com/changesets/changesets).

```bash
# Create a changeset for your changes
npx changeset

# Follow the prompts to describe your change
# Commit the generated .changeset/*.md file
```

The release workflow will automatically publish to npm when changesets are merged to `main`.

## Pull Request Checklist

- [ ] `npm run typecheck` passes with zero errors
- [ ] `npm run lint` passes
- [ ] `npm run test:coverage` passes with ≥85% line coverage
- [ ] `npm run build` produces both `dist/index.js` and `dist/index.cjs`
- [ ] A changeset file is included (run `npx changeset`)
- [ ] New public APIs are documented with JSDoc
