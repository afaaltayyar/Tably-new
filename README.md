# Tably UI — CodeSandbox Ready
React + Vite + Tailwind implementation of the Tably spec (Dashboard, Reports, Home) with mock RPC fallbacks.

## Quick Start (CodeSandbox)
1) Import this ZIP into CodeSandbox (Create Sandbox → Import from ZIP).
2) Run `npm install` then `npm run dev`.

## Optional: Supabase
Create `.env`:
```
VITE_SUPABASE_URL=...
VITE_SUPABASE_ANON_KEY=...
```
The app will call RPCs `kpi_asof`, `pnl_series_last6`, `cashflow_series_last6` when env is present; otherwise it uses mock data.

## Structure
- `src/components` → KPI cards, charts, tables
- `src/pages` → Home, Dashboard, Reports (Income/Balance/Cashflow/Trial), Drill-down
- `src/lib` → RPC & Supabase client
- `src/i18n.ts` → Arabic/English translations
