# Specification

## Summary
**Goal:** Align the project documentation and backend persistence with the actual Internet Computer architecture (Motoko canister + Internet Identity), and provide clear, practical local API testing guidance.

**Planned changes:**
- Add documentation clarifying the real backend/persistence model (Motoko canister, stable storage) and explicitly stating that Spring Boot/MySQL/Google login/JWT/OAuth are not part of this codebase.
- Expand documentation with an API reference that maps the app’s features (profile, watchlist, favourites, recently watched, trailer tracking) to the existing Motoko canister methods.
- Add step-by-step local run + testing instructions using DFX, including concrete `dfx canister call ...` examples for each key method and guidance on authenticated calls via an Internet Identity-backed identity (and clarify Postman limitations vs Candid/agent-based calls).
- Update the Motoko backend to persist user profiles and user lists using stable storage so data survives canister upgrades, while keeping existing access control checks; add an upgrade/migration module only if required by schema changes.

**User-visible outcome:** The repo clearly documents the Motoko/Internet Identity architecture and provides repeatable local API testing steps, and user profile + watchlist/favourites/recently watched data remains intact across canister upgrades.
