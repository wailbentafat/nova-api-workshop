# Step 1 — Backend setup (TypeScript)

Jump here any time: `git checkout step-01`

**Goal:** a TypeScript Node project with Express installed.

```bash
mkdir backend                                   # folder for the API
cd backend                                      # go inside it
npm init -y                                     # create package.json
npm install express cors                        # the libraries the server uses
npm install -D typescript tsx @types/express @types/cors @types/node   # TypeScript tools (dev only)
```

- `express` receives HTTP requests, `cors` lets the browser call us (step 8).
- `typescript` checks types, `tsx` runs `.ts` files directly, `@types/*` describe the libraries' types.

Open `backend/package.json` and set these fields:

```json
"type": "module",
"scripts": {
  "start": "tsx watch server.ts",
  "typecheck": "tsc --noEmit"
}
```

- `"type": "module"` → we can write `import ... from` instead of `require`.
- `tsx watch` restarts the server every time you save.

Create `backend/tsconfig.json`:

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "NodeNext",
    "moduleResolution": "NodeNext",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "noEmit": true
  },
  "include": ["server.ts"]
}
```

- `strict` turns on every type check. `noEmit` → we only check, `tsx` does the running.

**Check:** `node -v` prints v18 or newer, and `backend/node_modules/` exists.

---
[index](README.md) · [step 2 →](02-first-server.md)
