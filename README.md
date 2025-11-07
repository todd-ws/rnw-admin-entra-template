
# RNW Admin Template — Expo Router + Entra External ID + REST/GraphQL

A production-ready scaffold that converges:
- **React‑Native‑Web (Expo SDK 52)** for cross‑platform UI
- **Expo Router** for file‑based routing
- **Entra External ID / Entra ID (AAD)** sign‑in via **expo-auth-session** (PKCE)
- **Bootstrap 5** (web only) for responsive grids/utilities
- **Recharts** (web-only) for charts
- **REST (axios)** and **GraphQL (@apollo/client)** data layers with bearer token propagation

## Quick start
```bash
npm i
npm run web        # http://localhost:8081 by default
```
> Native runs too; Bootstrap and Recharts are web‑focused. Replace with native components for a full mobile experience.

## Entra configuration (External ID / AAD)
1. Create an **App registration** in Entra (External ID/B2C or Entra ID).
2. Set **Redirect URIs**:
   - Web: `http://localhost:8081`
   - Native (Expo): `rnwadmin://` (matches `app.json` -> `scheme`)
3. Expose an API scope (optional) and add it to `SCOPES` (e.g., `api://<CLIENT_ID>/user_impersonation`).

Update environment (see `.env.example`):
```
AUTH_TYPE=b2c            # 'b2c' or 'aad'
TENANT_ID=your-tenant.onmicrosoft.com
CLIENT_ID=00000000-0000-0000-0000-000000000000
B2C_POLICY=B2C_1_signupsignin
APP_SCHEME=rnwadmin
SCOPES=openid,profile,offline_access
API_BASE_URL=https://api.example.com
GRAPHQL_URL=https://api.example.com/graphql
```

> For B2C, endpoints look like: `https://{tenant}.b2clogin.com/{tenant}/{policy}/oauth2/v2.0/authorize` / `token`  
> For Entra ID (AAD), endpoints look like: `https://login.microsoftonline.com/{tenant}/oauth2/v2.0/authorize` / `token`

## Routing
- `app/_layout.tsx` — providers
- `app/index.tsx` — Dashboard (auth‑gated)
- `app/login.tsx` — Sign‑in
- `app/users.tsx` — REST example (axios)
- `app/settings.tsx` — settings form (web controls)
- `app/graphql-demo.tsx` — GraphQL sample

## Auth flow
- `src/auth/entra.ts` — authority & discovery helpers (B2C/AAD)
- `src/auth/AuthContext.tsx` — PKCE, token storage (SecureStore), optional `/userinfo`
- `src/auth/RequireAuth.tsx` — route guard

## Data layers
- REST: `src/data/http.ts` (axios w/ bearer injection)
- GraphQL: `src/data/graphql.ts` (ApolloClient + auth link)

## UI
- Shell (sidebar layout): `src/ui/Shell.tsx`
- Dashboard, KPI cards, web‑only charts

## Bootstrap & Charts
- Bootstrap is loaded in `web/index.html` (web only)
- Recharts renders only on web (fallback text on native)

## Hardening to‑dos
- Replace sample endpoints & GraphQL URL
- Persist settings to your backend
- Add refresh‑token and sign‑out redirect flows
- Wire feature flags, i18n, and RBAC
