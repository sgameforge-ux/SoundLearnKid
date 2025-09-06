# Educational Cards App

## Overview

"علم ابنك بصوتك" (Teach Your Child with Your Voice) is an educational application designed to help children learn Arabic and English vocabulary through interactive cards and PECS (Picture Exchange Communication System) games. The app features a modern, responsive interface with bilingual support (Arabic/English), audio playback capabilities, progress tracking, and gamified learning experiences with separate interfaces for children and parents.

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
- **Primary Storage**: Browser localStorage for complete offline functionality
- **Settings Persistence**: App settings, user progress, game state, and parent preferences
- **Data Schema**: Zod schemas for type-safe data validation and persistence
- **Future Scalability**: Architecture ready for database integration and multi-user support

### Security and Access Control
- **Parent Protection**: Password-protected parent settings section (default: "1234")
- **Child Safety**: Simplified child interface with restricted access to administrative features
- **Mode Switching**: Secure toggle between parent and child interfaces

### Component Design Patterns
- **Shared Schema**: Zod schemas for runtime validation and TypeScript type generation
- **Custom Hooks**: Reusable hooks for audio playback, local storage, mobile detection, and toast notifications
- **Responsive Design**: Mobile-first approach with adaptive layouts
- **Internationalization**: Built-in bilingual support with RTL (right-to-left) text for Arabic

### Key Features

#### Child Interface
- **Educational Cards**: Interactive vocabulary cards with images, audio, and progress tracking
- **PECS Games**: Gamified learning experience with scoring and level progression
- **Child-Friendly Navigation**: Large, colorful buttons with animations and encouraging feedback
- **Audio Feedback**: Sound playback with visual animations and success indicators
- **Welcome Flow**: Interactive onboarding for first-time users with language selection

#### Parent Interface (Password Protected)
- **Card Management**: Add, edit, and delete educational cards
- **Game Administration**: Manage PECS game questions and settings
- **Progress Analytics**: Detailed child progress tracking with performance insights
- **Settings Control**: Complete access to app configuration and data management

#### Shared Features
- **Bilingual Support**: Seamless Arabic/English switching with RTL/LTR text direction
- **Progress Tracking**: Comprehensive statistics including words learned, games played, and streak tracking
- **Audio System**: Volume controls and audio-enabled settings with feedback
- **Offline Functionality**: Complete app functionality without internet connection
- **Achievement System**: Structured achievement tracking with bilingual descriptions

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

### Backend Architecture
- **Current Implementation**: Lightweight Express.js server for development
- **Data Storage**: Client-side localStorage for complete offline functionality
- **Future Expansion**: Ready for database integration and cloud synchronization
- **Scalability**: Architecture supports multiple child profiles and cloud backup

### Data Management
- **Validation**: Zod for schema validation and type safety
- **State Management**: React hooks with localStorage persistence
- **Custom Hooks**: useLocalStorage for automatic data persistence
- **Data Integrity**: All settings and progress automatically saved and restored
- **Export Ready**: Data structure prepared for future cloud synchronization

### Interactive Components
- **Carousel**: Embla Carousel for image/content carousels
- **Command Interface**: cmdk for command palette functionality
- **Audio**: Native Web Audio API with custom audio management hooks
- **Routing**: Wouter for lightweight client-side navigation

## Recent Updates and Features

### Enhanced User Experience
- **Welcome Screen**: Interactive onboarding flow for new users with language selection
- **Dual Interface Modes**: Child-friendly interface with large, colorful elements and simplified parent mode
- **Visual Feedback**: Success animations, toast notifications, and audio-visual indicators
- **Accessibility**: RTL/LTR text direction support with proper Arabic typography

### Security Implementation
- **Parent Protection**: Settings section protected with password authentication (default: "1234")
- **Child Safety**: Restricted access prevents children from accessing administrative features
- **Data Integrity**: All changes properly validated and persistently stored

### Data Persistence Strategy
- **Complete Offline Functionality**: All app data stored in browser localStorage
- **Automatic Persistence**: Settings, progress, and game state automatically saved and restored
- **No Data Loss**: App state maintains across browser sessions and device restarts
- **Privacy Focused**: No external data transmission required for core functionality

### Future Expansion Opportunities
- **Analytics Enhancement**: Ready for advanced learning analytics and reporting
- **Database Integration**: Architecture prepared for cloud storage and synchronization
- **Multi-Child Support**: Structure supports multiple child profiles and progress tracking
- **Cloud Backup**: Data format compatible with future cloud synchronization features
- **Advanced Reporting**: Parent dashboard expandable for detailed learning insights

### Developer Information
- **Developer**: بجاوي زكرياء (Begaoui Zakaria)
- **Contact**: WhatsApp +213772021226
- **Architecture**: Scalable, maintainable, and expansion-ready codebase