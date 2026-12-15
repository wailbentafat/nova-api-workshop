# NOVA 2.0 — APIs workshop: how the bookstore talks to its server

An Express API and a React frontend for the NOVA Online Bookstore, **in TypeScript**, built in 14 small steps.
Every line of code has a comment explaining it. Every step is a git tag, so you can jump to it or catch up.

```bash
git checkout step-05          # go to step 5
git diff step-04 step-05      # see exactly what step 5 added
git checkout main             # back to the final version
```

## Run the final version

```bash
cd backend && npm install && npm start      # API on http://localhost:3000
cd frontend && npm install && npm run dev   # React on http://localhost:5173
```

## The steps

Follow them in order: [guide/README.md](guide/README.md)

| Part | Steps |
| ---- | ----- |
| Express API (`backend/server.ts`) | 1 setup · 2 first server · 3 JSON · 4 one book · 5 search · 6 POST · 7 PUT & DELETE |
| React frontend (`frontend/src`) | 8 setup · 9 types + client.ts · 10 books.ts · 11 useBooks · 12 BookCard · 13 AddBookForm · 14 filters |

Slides: [slides/nova-api-workshop.pdf](slides/nova-api-workshop.pdf) · Session plan: [WORKSHOP.md](WORKSHOP.md)

The slides show the code in plain JavaScript to keep it short; the repo is the TypeScript version.

## Requirements

Node.js 18 or newer (`node -v`), a terminal and VS Code.
