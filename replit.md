# TLFG - The Laundromat Financial Group

## Overview

This is a modern web application for The Laundromat Financial Group (TLFG), a professional funding consultation service for the commercial laundry industry. The application provides information about various funding solutions, includes a loan calculator, and facilitates contact with potential clients through integrated forms and modals.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

The application follows a full-stack architecture with a clear separation between client and server components:

- **Frontend**: React-based SPA using Vite for development and build tooling
- **Backend**: Express.js server with TypeScript
- **Database**: PostgreSQL with Drizzle ORM (configured but minimal usage)
- **Styling**: Tailwind CSS with shadcn/ui component library
- **Routing**: Client-side routing using Wouter
- **State Management**: React Query for server state, React hooks for local state

## Key Components

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite with hot module replacement
- **UI Library**: shadcn/ui components built on Radix UI primitives
- **Styling**: Tailwind CSS with custom TLFG brand colors
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack React Query for API calls and caching

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **Database ORM**: Drizzle ORM configured for PostgreSQL
- **Session Management**: Basic in-memory storage implementation
- **Development**: Hot reloading with tsx

### Database Schema
- **Users Table**: Basic user structure with id, username, password fields
- **Database Provider**: Neon Database (serverless PostgreSQL)
- **ORM**: Drizzle with Zod schema validation
- **Migrations**: Managed through drizzle-kit

### UI Components
- **Design System**: shadcn/ui with "new-york" style variant
- **Component Library**: Comprehensive set including forms, navigation, modals, cards
- **Theming**: CSS variables with light/dark theme support
- **Icons**: Lucide React icon library
- **Responsive Design**: Mobile-first approach with Tailwind breakpoints

## Data Flow

1. **Client-Side Rendering**: React components render pages and handle user interactions
2. **API Communication**: React Query manages HTTP requests to Express endpoints
3. **Contact Forms**: Client-side forms trigger email composition via mailto links
4. **External Integrations**: Direct links to funding partner platforms
5. **Storage Layer**: Minimal database usage with in-memory fallback for development

## External Dependencies

### Core Dependencies
- **@neondatabase/serverless**: PostgreSQL database connection
- **drizzle-orm**: Type-safe database operations
- **@tanstack/react-query**: Server state management
- **express**: Web server framework
- **wouter**: Lightweight React routing

### UI Dependencies
- **@radix-ui/***: Unstyled, accessible UI primitives
- **tailwindcss**: Utility-first CSS framework
- **lucide-react**: Icon library
- **class-variance-authority**: Component variant management

### Development Dependencies
- **vite**: Frontend build tool and dev server
- **typescript**: Type checking and compilation
- **tsx**: TypeScript execution for Node.js
- **@replit/vite-plugin-***: Replit-specific development enhancements

## Deployment Strategy

### Build Process
1. **Frontend Build**: Vite compiles React app to static assets in `dist/public`
2. **Backend Build**: esbuild bundles Express server to `dist/index.js`
3. **Database Migration**: Drizzle Kit handles schema deployment

### Environment Configuration
- **Development**: Local development with Vite dev server and Express
- **Production**: Node.js server serves both API and static frontend assets
- **Database**: Environment variable `DATABASE_URL` for PostgreSQL connection

### Hosting Requirements
- Node.js runtime environment
- PostgreSQL database (Neon serverless recommended)
- Static file serving capability
- Environment variable support

### Key Features
- **Funding Solutions**: Startup funding, business financing, and acquisition funding information
- **Interactive Calculator**: Loan payment calculator with recommendations
- **Contact Integration**: Modal-based contact forms with email integration
- **Responsive Design**: Mobile-optimized user experience
- **Professional Branding**: Custom TLFG color scheme and typography