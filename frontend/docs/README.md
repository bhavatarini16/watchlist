# MovieList - Personal Movie Watchlist Application

A mobile-first movie watchlist application built on the Internet Computer, featuring TMDB integration for movie discovery and YouTube trailer playback.

## Architecture Overview

This application uses a **decentralized architecture** powered by the Internet Computer blockchain:

- **Frontend**: React + TypeScript single-page application
- **Backend**: Motoko smart contract (canister) deployed on the Internet Computer
- **Authentication**: Internet Identity (decentralized identity system)
- **External APIs**: TMDB (movie data) and YouTube (trailer playback)

See [ARCHITECTURE.mmd](./ARCHITECTURE.mmd) for a visual diagram.

## Backend & Persistence Model (Internet Computer)

### Motoko Canister Backend

Unlike traditional web applications that use separate backend servers (e.g., Node.js, Spring Boot), this application uses a **Motoko canister** as its backend. A canister is a smart contract that runs on the Internet Computer blockchain.

**Key characteristics:**
- **Single backend actor**: All backend logic is contained in `backend/main.mo`
- **Stable storage**: Data persists across canister upgrades using Motoko's stable variables
- **Query vs Update calls**:
  - **Query calls**: Read-only operations, fast (2-3 seconds), no consensus required
  - **Update calls**: State-changing operations, slower (4-6 seconds), require blockchain consensus
- **Built-in access control**: Role-based permissions (admin, user, guest) enforced at the canister level

### Persistence & Data Storage

Data is stored **directly in the canister's stable memory**, not in an external database:

- **User profiles**: Name, avatar URL, bio
- **Watchlist**: List of TMDB movie IDs per user
- **Favourites**: List of TMDB movie IDs per user
- **Recently watched**: List of (TMDB ID, timestamp) tuples tracking trailer views

Data persists across canister upgrades through Motoko's stable variable system and migration logic (see `backend/migration.mo`).

### Authentication: Internet Identity

This application uses **Internet Identity**, the Internet Computer's native authentication system:

- **Decentralized**: No central authentication server
- **Privacy-focused**: Each user gets a unique principal ID per application
- **Cryptographic**: Based on WebAuthn/passkeys
- **No passwords**: Users authenticate via biometrics, security keys, or device authentication

**How it works:**
1. User clicks "Login" and is redirected to Internet Identity
2. User authenticates using their chosen method (Face ID, fingerprint, security key, etc.)
3. User is redirected back with a cryptographic identity (Principal)
4. All canister calls are signed with this identity

See the [authorization component usage](#authorization--access-control) section for implementation details.

### Out of Scope / Not Implemented

The following technologies are **NOT used** in this project and are out of scope:

- ❌ **Spring Boot** (Java backend framework)
- ❌ **MySQL** or any SQL database
- ❌ **Google OAuth / Google Login**
- ❌ **JWT tokens** or OAuth2 flows
- ❌ **REST APIs** in the traditional sense (canisters use Candid interface, not REST)
- ❌ **Firebase Authentication**
- ❌ **Traditional backend servers** (Node.js, Express, etc.)

This is an Internet Computer application with a fundamentally different architecture than traditional web apps.

## Data Model

The application manages the following user data:

- **UserProfile**: `{ name: Text, avatarUrl: Text, bio: Text }`
- **Watchlist**: Array of TMDB movie IDs
- **Favourites**: Array of TMDB movie IDs
- **Recently Watched**: Array of `(tmdbId, timestamp)` tuples

See [DATA_MODEL.mmd](./DATA_MODEL.mmd) for entity relationships.

## API Methods

The backend canister exposes the following methods. See [API_REFERENCE.md](./API_REFERENCE.md) for detailed documentation.

### Authentication & Authorization
- `getCallerUserRole()`: Get current user's role
- `isCallerAdmin()`: Check if caller is admin
- `assignCallerUserRole(user, role)`: Assign role (admin only)

### User Profile
- `getCallerUserProfile()`: Get current user's profile
- `saveCallerUserProfile(profile)`: Save/update profile
- `getUserProfile(user)`: Get another user's profile (admin only)

### Watchlist
- `addToWatchlist(tmdbId)`: Add movie to watchlist
- `removeFromWatchlist(tmdbId)`: Remove movie from watchlist
- `getWatchlist()`: Get user's watchlist

### Favourites
- `addToFavourites(tmdbId)`: Add movie to favourites
- `removeFromFavourites(tmdbId)`: Remove movie from favourites
- `getFavourites()`: Get user's favourites

### Recently Watched
- `markAsWatched(tmdbId)`: Mark movie as watched (called when trailer is opened)
- `getRecentlyWatched()`: Get recently watched movies with timestamps

### Movie Management (Admin Only)
- `addMovie(tmdbId, title, genre, trailerUrl)`: Add movie to system
- `getMovie(tmdbId)`: Get movie details
- `getMoviesByGenre(genre)`: Get movies by genre
- `getTrendingMovies()`: Get all movies

**Note**: Movie data is primarily fetched from TMDB API client-side. The canister methods above are for potential future server-side movie management.

## External API Integration

### TMDB (The Movie Database)

Used for movie discovery, search, and metadata:

- **Discovery**: Popular, trending, top-rated movies
- **Search**: Search movies by title
- **Details**: Movie metadata (title, poster, rating, release date, genres)
- **Videos**: Trailer URLs

**Configuration**: Requires TMDB API key in `.env` file (see `.env.example`).

### YouTube

Used for trailer playback via embedded player. Trailer URLs are obtained from TMDB's video API.

## Authorization & Access Control

This application uses role-based access control with three roles:

- **Guest**: Anonymous users (not logged in)
- **User**: Authenticated users via Internet Identity
- **Admin**: First authenticated user becomes admin automatically

**Implementation**: See the [authorization component usage](../src/hooks/useInternetIdentity.ts) for login/logout patterns.

**Key patterns:**
- User must be logged in to access watchlist, favourites, and recently watched
- Profile setup dialog appears on first login
- All user data is scoped to the authenticated principal
- Admin role is assigned automatically to the first user

## Folder Structure

