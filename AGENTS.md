<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules

- Frontend-only prototype: all data is mock data in `src/lib/data.ts`, and user state (cart, wishlist, addresses, orders, prefs) lives in the `StoreProvider` in `src/lib/store.tsx`, persisted to localStorage — the brief forbids backend/payment integrations at this stage.
- Cart price rules (delivery fee, free-delivery threshold, coupons) live only in `src/lib/pricing.ts` and are covered by `pricing.test.ts`; screens must call these helpers instead of recomputing totals.
- Reusable UI pieces live in `src/components/rc/`; screens compose them so the design maps cleanly onto a later Flutter build.
- The app renders inside a 430px phone-width column (`AppFrame`); fixed bars use `max-w-[430px]` centred so desktop reviewers see the true mobile layout.
- Product image lookup supports CDN asset pointers alongside existing bundled WebP files so catalogue additions do not require migrating older photos.
- Appearance uses the StoreProvider's persisted theme and global semantic token overrides; apply the document theme after hydration so all screens share one preference without SSR mismatches.
- The deals screen reuses promotional banners from data.ts and coupons and delivery terms from pricing.ts to avoid duplicating offer data.
- A banner with a `video` field in data.ts renders as a video slide in `BannerCarousel`; the slider waits for the video to end before advancing, so swapping the clip needs no component change.
- Sub-categories live in `src/lib/subcategories.ts` as id lists per category (a test requires every product to sit in exactly one); the category screen selects one through the `sub` search param so a sub-category is linkable.
- "More types of X" on the product page comes from the explicit groups in `src/lib/varieties.ts`, not name matching, so unrelated items with similar names are never mixed.
- Chat assistant replies come only from the rule-based `botReply` in `src/lib/chatbot.ts`, built from pricing.ts, data.ts search and the store's orders, so answers never drift from the screens and no live service is needed.
- Add-to-order mode is the store's `addToOrderId`; its time window and free-delivery rule live in pricing.ts (`canAddItems`, `computeBill`'s `freeDelivery`) and `placeOrder` merges the cart into that order, so screens never special-case totals.
- Keep standalone database-design deliverables outside this UI application's runtime; their PostgreSQL schema uses a dedicated namespace and separate migration/API access so the reference app stays independent of deployment credentials.
- The self-hosted backend API is a separate deliverable built and tested outside this project (never under `src/`), so the UI reference keeps no server code or credentials.
- Keep the public website and staff portal as a separate Vite/TanStack Router source ZIP, consuming the existing backend API, so this UI reference stays unchanged.
