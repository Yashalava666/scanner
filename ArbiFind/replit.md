# ArbitrageHub - Deal Finder Application

## Overview

ArbitrageHub is a web-based arbitrage monitoring application that helps users discover deals from various online marketplaces. The application provides a clean, iOS-inspired interface for browsing recently posted items with prices, filtering opportunities, and managing bot settings that monitor multiple sources like Craigslist, Facebook Marketplace, OfferUp, and Mercari.

The system consists of a REST API backend built with Express.js that manages posts, filters, and bot configuration, paired with a React-based frontend using shadcn/ui components for a polished, mobile-first user experience.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React with TypeScript using Vite as the build tool

**UI Component System**: shadcn/ui (Radix UI primitives) with a custom "new-york" style configuration. The design follows Apple Human Interface Guidelines (HIG) for an iOS-native aesthetic, prioritizing content visibility and gesture-friendly interactions.

**Styling Approach**: 
- TailwindCSS with custom theme extensions for iOS-like styling
- Custom CSS variables for light/dark mode support
- Elevation system using `hover-elevate` and `active-elevate-2` classes for interactive feedback
- San Francisco font stack (system-ui) matching iOS typography

**State Management**: 
- TanStack Query (React Query) for server state with aggressive caching (staleTime: Infinity)
- Local React state for UI interactions (search, filters, likes)
- Custom query client configured with JSON API requests and credential inclusion

**Routing**: Wouter for lightweight client-side routing with bottom navigation pattern

**Key Pages**:
- Dashboard: Bot status monitoring with start/stop/restart controls
- Alerts (Home): Post browsing with search, sort, and like functionality  
- Filters: Keyword-based include/exclude filtering with price range controls
- Settings: Bot configuration (REST API URL, Telegram credentials, operational mode)

**Design Patterns**:
- Mobile-first responsive design with fixed bottom navigation
- Card-based layout for content presentation
- Real-time status polling (5-second intervals for bot status)
- Optimistic UI updates with mutation callbacks

### Backend Architecture

**Framework**: Express.js (Node.js) with TypeScript in ESM module format

**API Design**: RESTful JSON API with the following endpoints:
- `GET /api/status` - Bot operational status and metrics
- `GET /api/alerts?limit=N` - Paginated post listings
- `POST /api/control` - Bot lifecycle management (start/stop/restart)
- `GET/POST /api/filters` - Filter configuration CRUD
- `GET/POST /api/settings` - Bot settings management

**Data Layer**: 
- In-memory storage implementation (`MemStorage` class) for development/demo
- Schema definitions prepared for PostgreSQL via Drizzle ORM
- Seeded mock data for immediate functionality without external dependencies

**Development Features**:
- Vite integration for HMR in development mode
- Request logging middleware with duration tracking
- JSON body parsing with raw body preservation
- Error handling with appropriate HTTP status codes

**Storage Schema**:
- Users: Authentication entities
- Posts: Arbitrage listings with title, price, images, source, location
- FilterConfig: Include/exclude keywords, price min/max
- BotStatus: Running state, last check timestamp, daily alert count
- BotSettings: API URLs, Telegram credentials, operational mode

### Data Storage

**Current Implementation**: In-memory storage using TypeScript Maps and objects

**Prepared Migration Path**: Drizzle ORM configured for PostgreSQL with:
- Schema definitions in `shared/schema.ts`
- Neon Database serverless driver integration
- Migration configuration via `drizzle.config.ts`
- Zod schema validation via `drizzle-zod`

**Data Models**:
- Strong typing through TypeScript interfaces and Zod schemas
- UUID primary keys using `gen_random_uuid()`
- Timestamp tracking for posts and configuration updates
- Array fields for keyword lists (include/exclude filters)

### External Dependencies

**UI Component Library**: 
- Radix UI primitives (@radix-ui/*) for accessible, unstyled components
- shadcn/ui configuration for styled component variants

**State & Data Fetching**:
- TanStack Query v5 for server state management
- React Hook Form with Zod resolvers for form validation

**Styling**:
- TailwindCSS v3 with PostCSS
- class-variance-authority for component variant management
- clsx/tailwind-merge for conditional class composition

**Date Handling**: date-fns v3 for relative time formatting (e.g., "45 minutes ago")

**Development Tools**:
- Vite plugins: @replit/vite-plugin-runtime-error-modal, cartographer, dev-banner
- tsx for TypeScript execution
- esbuild for production builds

**Planned Integrations**:
- Telegram Bot API (direct message sending capability)
- Custom REST API endpoints for bot management
- PostgreSQL database via Neon serverless
- Session management via connect-pg-simple

**Design System Reference**: Apple Human Interface Guidelines with custom implementation through `design_guidelines.md` specifying typography scales, spacing systems, and component specifications for an iOS-native feel.