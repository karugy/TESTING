# Shopping List App

## Overview

A modern, mobile-first shopping list application built with React, TypeScript, and Express. The app helps users organize their grocery shopping with categorized items (Protein, Groceries, Vegetables, Fruits) and provides a clean, efficient interface for managing shopping lists. Features include real-time item management, category-based filtering, progress tracking, and a responsive design optimized for in-store use.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development
- **UI Components**: Radix UI primitives with shadcn/ui component library for accessible, customizable components
- **Styling**: Tailwind CSS with custom design system following Material Design principles
- **State Management**: TanStack Query (React Query) for server state management and caching
- **Routing**: Wouter for lightweight client-side routing
- **Form Handling**: React Hook Form with Zod validation for type-safe form management

### Backend Architecture  
- **Runtime**: Node.js with Express.js web framework
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Authentication**: Replit Auth integration with OpenID Connect for secure user management
- **Session Management**: Express sessions with PostgreSQL session store for persistent login state
- **API Design**: RESTful API endpoints with proper HTTP status codes and error handling

### Database Design
- **Users Table**: Stores user profile information required for Replit Auth integration
- **Shopping Items Table**: Contains item name, category, completion status, and user association
- **Sessions Table**: Manages user authentication sessions (required for Replit Auth)
- **Schema Validation**: Drizzle-Zod integration for runtime type checking and data validation

### Design System
- **Color Palette**: Teal-green primary theme with category-specific accent colors
- **Typography**: Inter font family via Google Fonts CDN with consistent sizing hierarchy
- **Layout**: Mobile-first responsive design with Tailwind spacing units (2, 4, 6, 8)
- **Components**: Card-based layouts, floating action buttons, swipe gestures, and category filtering

### Development Tooling
- **Build System**: Vite for fast development and optimized production builds
- **Type Checking**: Strict TypeScript configuration with path mapping for clean imports
- **Code Quality**: ESBuild for production bundling with tree-shaking optimization
- **Development Experience**: Hot module replacement, runtime error overlays, and Replit integration

## External Dependencies

- **Database**: Neon PostgreSQL serverless database via `@neondatabase/serverless`
- **Authentication**: Replit OAuth/OpenID Connect service for user authentication
- **UI Framework**: Radix UI component primitives for accessible interface elements
- **Fonts**: Google Fonts CDN for Inter and additional font families
- **Development**: Replit development environment with integrated deployment pipeline