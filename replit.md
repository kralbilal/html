# Overview

This is a Turkish dialogue AI platform with a comprehensive machine learning pipeline for training conversational AI models. The application provides a full-stack dashboard for managing data sources, training models through curriculum learning, testing chatbots, collecting feedback, and monitoring safety metrics. The system is designed to handle Turkish language datasets with emphasis on data privacy, PII protection, and systematic model training workflows.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React with TypeScript and Vite for development
- **UI Components**: Shadcn/ui component library with Radix UI primitives
- **Styling**: Tailwind CSS with CSS variables for theming
- **State Management**: TanStack Query for server state management
- **Routing**: Wouter for client-side routing
- **Form Handling**: React Hook Form with Zod validation

## Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **Development**: Development server with hot module replacement via Vite middleware
- **API Design**: RESTful endpoints with structured error handling and request logging
- **Schema Validation**: Zod schemas for request/response validation

## Database Layer
- **ORM**: Drizzle ORM for type-safe database operations
- **Database**: PostgreSQL with schema-first approach
- **Connection**: Neon serverless PostgreSQL adapter
- **Migrations**: Drizzle Kit for schema management and migrations
- **Data Privacy**: Built-in user ID hashing for PII protection

## Core Data Models
- **Data Sources**: Multiple dataset types (dialog, QA, FAQ, empathetic, support, subtitle, instruction)
- **Training Pipeline**: Curriculum learning stages with progress tracking
- **Chat System**: Conversation management with message threading
- **Feedback Loop**: User feedback collection with regeneration tracking
- **Safety Monitoring**: PII detection, toxicity filtering, and safety event logging
- **System Metrics**: Performance monitoring and resource usage tracking

## Training Pipeline Architecture
- **Curriculum Learning**: Multi-stage training approach (warm-up, core dialogs, QA/knowledge, final fine-tune)
- **Data Processing**: Automated cleaning, PII detection, categorization, and augmentation
- **Variant Generation**: Paraphrasing and style variation for data augmentation
- **Progress Tracking**: Real-time monitoring of training metrics and checkpoints
- **Model Management**: Checkpoint saving with best model selection

## Authentication & Security
- **User Privacy**: SHA-256 hashing of user identifiers to protect PII
- **Data Sanitization**: Automated PII detection and anonymization
- **Content Safety**: Toxicity detection and content moderation
- **Rate Limiting**: Built-in safety controls for API usage

# External Dependencies

## Core Framework Dependencies
- **@neondatabase/serverless**: Serverless PostgreSQL database connection
- **drizzle-orm**: Type-safe ORM for database operations
- **express**: Web application framework for Node.js
- **react**: Frontend UI library
- **@tanstack/react-query**: Server state management
- **wouter**: Lightweight client-side routing

## UI and Styling
- **@radix-ui/***: Comprehensive set of accessible UI primitives
- **tailwindcss**: Utility-first CSS framework
- **class-variance-authority**: Component variant management
- **clsx**: Conditional className utility

## Development Tools
- **vite**: Build tool and development server
- **typescript**: Type safety and enhanced developer experience
- **@replit/vite-plugin-runtime-error-modal**: Development error handling
- **@replit/vite-plugin-cartographer**: Replit-specific development tools

## Data Processing & Validation
- **zod**: Schema validation for TypeScript
- **drizzle-zod**: Integration between Drizzle ORM and Zod
- **react-hook-form**: Form handling and validation
- **@hookform/resolvers**: Form validation resolvers

## Utilities
- **date-fns**: Date manipulation and formatting
- **nanoid**: Unique ID generation
- **connect-pg-simple**: PostgreSQL session store
- **embla-carousel-react**: Carousel component functionality