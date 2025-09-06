# Educational Cards App

## Overview

This is a full-stack educational application designed to help users learn Arabic and English vocabulary through interactive cards and PECS (Picture Exchange Communication System) games. The app features a modern, responsive interface with bilingual support (Arabic/English), audio playback capabilities, progress tracking, and gamified learning experiences.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **UI Components**: shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with custom CSS variables for theming and dark mode support
- **State Management**: React hooks with local storage persistence for user data
- **Routing**: Wouter for lightweight client-side routing
- **Data Fetching**: TanStack React Query for server state management

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **API Design**: RESTful endpoints with `/api` prefix
- **Development Setup**: Hot module replacement with Vite integration
- **Error Handling**: Centralized error middleware with structured error responses

### Data Storage Solutions
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Cloud Database**: Neon serverless PostgreSQL for production deployment
- **Local Storage**: Browser localStorage for client-side data persistence (settings, progress, game state)
- **Schema Management**: Drizzle Kit for database migrations and schema management

### Authentication and Authorization
- **Session Management**: PostgreSQL-backed sessions using connect-pg-simple
- **User Model**: Basic user schema with username and ID fields
- **Storage Interface**: Abstracted storage layer supporting both in-memory and database implementations

### Component Design Patterns
- **Shared Schema**: Zod schemas for runtime validation and TypeScript type generation
- **Custom Hooks**: Reusable hooks for audio playback, local storage, mobile detection, and toast notifications
- **Responsive Design**: Mobile-first approach with adaptive layouts
- **Internationalization**: Built-in bilingual support with RTL (right-to-left) text for Arabic

### Key Features
- **Educational Cards**: Interactive vocabulary cards with images, audio, and progress tracking
- **PECS Games**: Gamified learning experience with scoring and level progression
- **Progress Tracking**: User statistics including words learned, games played, and streak tracking
- **Audio System**: Sound playback with volume controls and audio-enabled settings
- **Settings Management**: User preferences for language, audio, volume, and dark mode
- **Achievement System**: Structured achievement tracking with Arabic and English descriptions

## External Dependencies

### Core Framework Dependencies
- **React Ecosystem**: React 18, React DOM, React Hook Form with Zod validation
- **Build Tools**: Vite, TypeScript, ESBuild for production builds
- **Development Tools**: tsx for TypeScript execution, Replit development plugins

### UI and Styling
- **Component Library**: Radix UI primitives for accessible components
- **Styling**: Tailwind CSS, PostCSS, Autoprefixer
- **Fonts**: Google Fonts (Inter for Latin text, Noto Sans Arabic for Arabic text)
- **Icons**: Lucide React icon library
- **Utilities**: clsx and tailwind-merge for conditional styling

### Database and Backend
- **Database**: PostgreSQL via Neon serverless platform
- **ORM**: Drizzle ORM with Drizzle Kit for migrations
- **Session Storage**: connect-pg-simple for PostgreSQL session management
- **Server Framework**: Express.js with middleware for JSON parsing and CORS

### Data Management
- **Validation**: Zod for schema validation and type safety
- **State Management**: TanStack React Query for server state
- **Storage**: Browser localStorage with custom hooks for persistence
- **Date Handling**: date-fns for date manipulation and formatting

### Interactive Components
- **Carousel**: Embla Carousel for image/content carousels
- **Command Interface**: cmdk for command palette functionality
- **Audio**: Native Web Audio API with custom audio management hooks
- **Routing**: Wouter for lightweight client-side navigation