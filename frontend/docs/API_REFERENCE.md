# API Reference - Backend Canister Methods

This document describes all available methods in the MovieList backend canister. These are **not REST endpoints** but Candid interface methods called via the Internet Computer agent.

## Overview

The backend canister is written in Motoko and exposes methods through the Candid interface. All methods are called using the `@dfinity/agent` library in the frontend or via DFX CLI for testing.

**Method Types:**
- **Query**: Read-only, fast (~2-3s), no state changes
- **Update**: State-changing, slower (~4-6s), requires consensus

## Authentication & Authorization

### `getCallerUserRole()`
**Type**: Query  
**Returns**: `UserRole` (enum: `admin`, `user`, `guest`)  
**Description**: Returns the role of the calling principal.

**Access**: Public (all users)

**Example**:
