# 🏗️ Arcway Nexus Landing Page - MVVM Architecture Plan

## 1. Folder Structure

```
arcway-nexus-landing-page/
├── .env.local                          # Environment variables
├── .env.example                        # Example env file
├── .gitignore
├── next.config.js                      # Next.js configuration
├── package.json
├── tsconfig.json                       # TypeScript configuration
├── tailwind.config.js                  # Tailwind CSS (if using)
├── postcss.config.js                   # PostCSS config
│
├── public/                             # Static assets
│   ├── images/
│   ├── icons/
│   └── favicon.ico
│
├── src/
│   ├── app/                            # Next.js App Router
│   │   ├── layout.tsx                  # Root layout
│   │   ├── page.tsx                    # Landing page (home)
│   │   ├── api/                        # API routes (if needed)
│   │   │   └── contact/
│   │   │       └── route.ts            # Contact form submission endpoint
│   │   └── globals.css                 # Global styles
│   │
│   ├── components/                     # React components (View layer)
│   │   ├── ui/                         # Reusable UI components
│   │   │   ├── Button.tsx
│   │   │   ├── Input.tsx
│   │   │   ├── Textarea.tsx
│   │   │   ├── Card.tsx
│   │   │   └── ...
│   │   ├── features/                   # Feature-specific components
│   │   │   ├── contact/
│   │   │   │   ├── ContactForm.tsx     # Campaign form (Name, Email, Message)
│   │   │   │   └── FormField.tsx       # Reusable form field component
│   │   │   └── landing/
│   │   │       ├── Hero.tsx
│   │   │       ├── Features.tsx
│   │   │       ├── ContactSection.tsx  # Contact form section
│   │   │       └── ...
│   │   └── layout/                     # Layout components
│   │       ├── Header.tsx
│   │       ├── Footer.tsx
│   │       └── Navigation.tsx
│   │
│   ├── viewmodels/                     # ViewModel layer (Zustand stores)
│   │   ├── contact/
│   │   │   ├── contactViewModel.ts     # Contact form ViewModel store
│   │   │   └── types.ts                # Contact ViewModel types
│   │   ├── landing/
│   │   │   └── landingViewModel.ts     # Landing page ViewModel
│   │   └── index.ts                    # Export all ViewModels
│   │
│   ├── models/                         # Model layer (Data structures)
│   │   ├── contact/
│   │   │   ├── Contact.ts              # Contact entity/model
│   │   │   └── types.ts                # Contact-related types
│   │   └── index.ts                    # Export all models
│   │
│   ├── services/                       # Service layer (External API calls)
│   │   ├── supabase/
│   │   │   ├── client.ts               # Supabase client instance
│   │   │   └── contact.service.ts      # Contact form submission service
│   │   ├── api/                        # Other API services (if needed)
│   │   └── index.ts                    # Export all services
│   │
│   ├── hooks/                          # Custom React hooks
│   │   ├── useContact.ts               # Contact form hook (connects View → ViewModel)
│   │   ├── useViewModel.ts             # Generic ViewModel hook
│   │   └── ...
│   │
│   ├── utils/                          # Utility functions
│   │   ├── constants.ts                # App constants
│   │   ├── helpers.ts                  # Helper functions
│   │   ├── validators.ts               # Validation functions
│   │   └── formatters.ts               # Data formatters
│   │
│   ├── lib/                            # Third-party library configs
│   │   └── supabase.ts                 # Supabase initialization
│   │
│   └── types/                          # Global TypeScript types
│       ├── global.d.ts
│       └── index.ts
│
└── README.md
```

---

## 2. Role Definition

### 📁 `app/` (Next.js App Router)
- **Purpose**: Next.js routing and page-level components
- **Responsibility**: 
  - Define routes and page structure
  - Handle server/client component boundaries
  - Provide layouts for routes
  - Minimal logic - primarily delegates to View layer

### 📁 `components/` (View Layer)
- **Purpose**: React components that render UI
- **Responsibility**:
  - Presentational logic only
  - Receive data via props or hooks
  - Dispatch actions to ViewModels via hooks
  - No direct API calls or business logic
  - Organized by feature (`features/`) and reusability (`ui/`)

### 📁 `viewmodels/` (ViewModel Layer)
- **Purpose**: Business logic coordination and state management
- **Responsibility**:
  - Manage application state using Zustand
  - Coordinate between Views and Services
  - Handle state transformations
  - Expose actions and computed values
  - One ViewModel per feature/domain (e.g., `authViewModel.ts`)
  - Can contain side effects (API calls delegated to Services)

### 📁 `models/` (Model Layer)
- **Purpose**: Data structures and business entities
- **Responsibility**:
  - Define TypeScript interfaces/types for entities
  - Represent business domain objects (User, Product, etc.)
  - No logic - pure data structures
  - Can include validation schemas (e.g., Zod schemas)

### 📁 `services/` (Service Layer)
- **Purpose**: External API and third-party integrations
- **Responsibility**:
  - Abstract Supabase client calls
  - Handle API communication
  - Transform data between API format and Model format
  - Handle errors and retries
  - Return promises that ViewModels consume

### 📁 `hooks/` (ViewModel Bridge)
- **Purpose**: Connect React components to ViewModels
- **Responsibility**:
  - Wrap Zustand store hooks
  - Provide convenient API for components
  - Handle component lifecycle (mount/unmount)
  - Example: `useAuth()` hook that connects to `authViewModel`

### 📁 `utils/` (Utilities)
- **Purpose**: Shared helper functions
- **Responsibility**:
  - Pure functions (no side effects)
  - Validation, formatting, calculations
  - Reusable across layers

### 📁 `lib/` (Library Configurations)
- **Purpose**: Third-party library initialization
- **Responsibility**:
  - Configure Supabase client
  - Setup other external libraries
  - Singleton instances

---

## 3. Data Flow Overview

### Contact Form Submission Flow (Funnel Campaign):

```
┌─────────────┐
│   View      │  (ContactForm.tsx)
│  Component  │
└──────┬──────┘
       │ 1. User enters Name, Email, Message
       │ 2. Submits form
       │ 3. Calls hook: useContact().submitForm(formData)
       ▼
┌─────────────┐
│    Hook     │  (useContact.ts)
│   Bridge    │
└──────┬──────┘
       │ 4. Calls ViewModel action
       ▼
┌─────────────┐
│  ViewModel  │  (contactViewModel.ts)
│   (Zustand) │
└──────┬──────┘
       │ 5. Validates form data
       │ 6. Sets loading state
       │ 7. Calls Service method
       ▼
┌─────────────┐
│   Service   │  (contact.service.ts)
│   Layer     │
└──────┬──────┘
       │ 8. Calls Supabase client
       │ 9. Inserts into contacts/leads table
       ▼
┌─────────────┐
│  Supabase   │  (Supabase Database)
│   Backend   │
└──────┬──────┘
       │ 10. Returns response (success/error)
       ▼
┌─────────────┐
│   Service   │  Transforms to Model format
└──────┬──────┘
       │ 11. Returns Contact data or error
       ▼
┌─────────────┐
│  ViewModel  │  Updates Zustand store
│             │  - Sets success state
│             │  - Sets loading: false
│             │  - Sets error (if any)
│             │  - Resets form (if successful)
└──────┬──────┘
       │ 12. State update triggers re-render
       ▼
┌─────────────┐
│   View      │  Component re-renders with new state
│  Component  │  - Shows success message
│             │  - Shows error message (if any)
│             │  - Resets form fields
└─────────────┘
```

### Key Principles:
- **View → ViewModel**: Components call ViewModel actions via hooks
- **ViewModel → Service**: ViewModels call Services for API operations
- **Service → Supabase**: Services make actual API calls
- **Response Flow**: Data flows back up: Supabase → Service → ViewModel → View
- **State Management**: ViewModels hold all state; Views are reactive

---

## 4. Zustand Integration

### ViewModel as Zustand Store

Each ViewModel is a Zustand store with:
- **State**: Store slice (e.g., `formData`, `isLoading`, `isSuccess`, `error`)
- **Actions**: Methods that modify state (e.g., `submitForm`, `resetForm`, `setFieldValue`)
- **Computed Values**: Getters/selectors (e.g., `isFormValid`, `canSubmit`)

### Example Structure (Conceptual):

```typescript
// viewmodels/contact/contactViewModel.ts
- State: { 
    formData: { name: string, email: string, message: string },
    isLoading: boolean,
    isSuccess: boolean,
    error: string | null,
    touched: { name: boolean, email: boolean, message: boolean }
  }
- Actions: { 
    submitForm(), 
    resetForm(), 
    setFieldValue(field, value),
    clearError(),
    setTouched(field, value)
  }
- Selectors: { isFormValid, isFormDirty, fieldErrors }
```

### Hook Pattern:

```typescript
// hooks/useContact.ts
- Connects component to contactViewModel
- Exposes: { 
    formData, 
    isLoading, 
    isSuccess, 
    error, 
    submitForm, 
    resetForm,
    setFieldValue,
    isFormValid
  }
- Handles component subscriptions
```

### Benefits:
- **Separation**: ViewModels are independent of React
- **Testability**: ViewModels can be tested without React
- **Reusability**: ViewModels can be used in multiple Views
- **Performance**: Zustand's selective subscriptions prevent unnecessary re-renders

---

## 5. Supabase Service Layer

### Service Abstraction

Services abstract Supabase client calls:

```
services/supabase/
├── client.ts              # Single Supabase client instance
└── contact.service.ts     # Contact form submission methods
```

### Service Methods Pattern:

Each service method:
1. Accepts parameters (typed)
2. Calls Supabase client
3. Handles errors
4. Transforms response to Model format
5. Returns Promise<Model | Error>

### Example Service Methods (Conceptual):

```typescript
// services/supabase/contact.service.ts
- submitContact(name, email, message): Promise<Contact | ContactError>
- getContacts(): Promise<Contact[]>  // Optional: for admin/dashboard
```

### Database Table Structure (Supabase):

The service will interact with a `contacts` or `leads` table:

```sql
CREATE TABLE contacts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### Error Handling:
- Services catch Supabase errors
- Transform to application error types
- Return typed errors that ViewModels handle
- Handle network errors, validation errors, and database constraints

### Client Initialization:
- Single Supabase client instance in `lib/supabase.ts`
- Configured with environment variables
- Exported for use in Services
- Can be used client-side (for direct DB access) or server-side (via API routes)

---

## 6. Naming Conventions

### Files and Folders:
- **Components**: PascalCase (`ContactForm.tsx`, `Hero.tsx`, `Textarea.tsx`)
- **ViewModels**: camelCase + `ViewModel` suffix (`contactViewModel.ts`, `landingViewModel.ts`)
- **Models**: PascalCase (`Contact.ts`, `ContactTypes.ts`)
- **Services**: camelCase + `service` suffix (`contact.service.ts`)
- **Hooks**: camelCase + `use` prefix (`useContact.ts`, `useViewModel.ts`)
- **Utils**: camelCase (`helpers.ts`, `validators.ts`)
- **Types**: PascalCase + `Types` suffix (`ContactTypes.ts`)

### Functions and Variables:
- **Components**: PascalCase (React component names)
- **Functions**: camelCase (`submitContact`, `validateEmail`, `formatDate`)
- **Constants**: UPPER_SNAKE_CASE (`MAX_MESSAGE_LENGTH`, `API_TIMEOUT`)
- **Types/Interfaces**: PascalCase (`Contact`, `ContactFormData`, `ContactSubmission`)

### Zustand Stores:
- **Store Name**: camelCase + `Store` suffix (`contactStore`, `landingStore`)
- **Actions**: camelCase verbs (`submitForm`, `resetForm`, `setFieldValue`)
- **State Properties**: camelCase (`formData`, `isLoading`, `isSuccess`, `error`)

### Folder Organization:
- Feature-based folders for features (`contact/`, `landing/`)
- Shared utilities at root level of respective folders
- Index files for clean imports (`index.ts`)

---

## 7. Environment Setup

### Required Dependencies:

```json
{
  "dependencies": {
    "next": "^14.0.0",
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "typescript": "^5.0.0",
    "@supabase/supabase-js": "^2.38.0",
    "@supabase/ssr": "^0.0.10",
    "zustand": "^4.4.0",
    "zod": "^3.22.0"
  },
  "devDependencies": {
    "@types/node": "^20.0.0",
    "@types/react": "^18.2.0",
    "@types/react-dom": "^18.2.0",
    "autoprefixer": "^10.4.16",
    "postcss": "^8.4.31",
    "tailwindcss": "^3.3.5",
    "eslint": "^8.50.0",
    "eslint-config-next": "^14.0.0"
  }
}
```

### Environment Variables (`.env.local`):

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

# Optional: For server-side operations (if using API routes)
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key  # Keep secret, server-only
```

### `.env.example` Template:

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
```

### Supabase Database Setup:

1. Create a `contacts` table in Supabase SQL Editor:
   - Fields: `id`, `name`, `email`, `message`, `created_at`, `updated_at`
2. Set Row Level Security (RLS) policies:
   - Allow public inserts (for form submissions)
   - Restrict reads/updates to authenticated users (optional)
3. Enable API access via anon key

### Configuration Files:

1. **`tsconfig.json`**: TypeScript configuration with strict mode
2. **`next.config.js`**: Next.js configuration (may include Supabase rewrites)
3. **`tailwind.config.js`**: Tailwind CSS configuration (if using)
4. **`postcss.config.js`**: PostCSS configuration

---

## 8. Next Steps (Code Generation Checklist)

Once approved, the following will be generated:

### Phase 1: Project Foundation
- [ ] Initialize Next.js project with TypeScript
- [ ] Install dependencies (Zustand, Supabase, Zod, etc.)
- [ ] Setup TypeScript configuration
- [ ] Create folder structure (all directories)
- [ ] Setup environment files (`.env.example`, `.gitignore`)

### Phase 2: Supabase Integration
- [ ] Create Supabase client configuration (`lib/supabase.ts`)
- [ ] Setup Supabase client instance (`services/supabase/client.ts`)
- [ ] Create Contact service (`services/supabase/contact.service.ts`)
- [ ] Create SQL migration file for `contacts` table (optional)

### Phase 3: Models & Types
- [ ] Define Contact model (`models/contact/Contact.ts`)
- [ ] Define Contact types (`models/contact/types.ts`)
- [ ] Create ContactFormData interface
- [ ] Create global type definitions (`types/global.d.ts`)

### Phase 4: ViewModels (Zustand Stores)
- [ ] Create Contact ViewModel (`viewmodels/contact/contactViewModel.ts`)
- [ ] Define Contact ViewModel types (`viewmodels/contact/types.ts`)
- [ ] Implement form state management (loading, success, error)
- [ ] Implement form validation logic
- [ ] Create ViewModel index exports

### Phase 5: Hooks Bridge
- [ ] Create `useContact` hook (`hooks/useContact.ts`)
- [ ] Create generic ViewModel hook pattern (`hooks/useViewModel.ts`)
- [ ] Connect hooks to ViewModels

### Phase 6: UI Components (View Layer)
- [ ] Create base UI components (`components/ui/Button.tsx`, `Input.tsx`, `Textarea.tsx`)
- [ ] Create ContactForm component (`components/features/contact/ContactForm.tsx`)
- [ ] Create FormField component (`components/features/contact/FormField.tsx`)
- [ ] Create Layout components (`components/layout/Header.tsx`, `Footer.tsx`)
- [ ] Create Landing page components (`components/features/landing/Hero.tsx`, `Features.tsx`)
- [ ] Create ContactSection component (`components/features/landing/ContactSection.tsx`)

### Phase 7: Pages & Routes
- [ ] Create root layout (`app/layout.tsx`)
- [ ] Create landing page (`app/page.tsx`)
- [ ] Setup global styles (`app/globals.css`)
- [ ] Create API route for contact submission (optional - `app/api/contact/route.ts`)

### Phase 8: Utilities & Helpers
- [ ] Create constants file (`utils/constants.ts`)
- [ ] Create validation utilities (`utils/validators.ts` - email, name, message validation)
- [ ] Create helper functions (`utils/helpers.ts`)
- [ ] Create formatters (`utils/formatters.ts`)

### Phase 9: Documentation
- [ ] Create comprehensive README.md
- [ ] Document architecture decisions
- [ ] Add setup instructions
- [ ] Document Supabase table setup
- [ ] Add form submission flow documentation

### Phase 10: Testing Setup (Optional)
- [ ] Setup testing framework (if requested)
- [ ] Add example tests for ViewModels and Services
- [ ] Add form validation tests

---

## 🎯 Summary: Data Flow Architecture

**Runtime Flow (Contact Form Submission):**
1. **User Action** → User fills Name, Email, Message fields and submits form
2. **View Component** → ContactForm component triggers `useContact().submitForm()`
3. **Hook** → `useContact` hook calls ViewModel action
4. **ViewModel** → Validates form data, sets loading state, calls Service
5. **Service** → `contact.service.ts` makes Supabase insert call
6. **Supabase** → Inserts contact into database, returns success/error
7. **Service** → Transforms response to Contact Model, returns to ViewModel
8. **ViewModel** → Updates Zustand store (success state, loading: false, error if any, resets form)
9. **View** → Re-renders automatically via Zustand subscription, shows success/error message

**Form Data Structure:**
- **Name**: string (required, min 2 characters)
- **Email**: string (required, valid email format)
- **Message**: string (required, min 10 characters)

**Key Benefits:**
- ✅ Clear separation of concerns (View → ViewModel → Service → Supabase)
- ✅ Testable ViewModels (independent of React)
- ✅ Reusable Services for future forms
- ✅ Type-safe throughout (TypeScript + Zod validation)
- ✅ Scalable architecture for future features
- ✅ Easy onboarding for new developers
- ✅ Form validation and error handling built-in
- ✅ Clean MVVM pattern implementation

---

## 📋 Review Checklist

Before code generation, please confirm:
- [ ] Folder structure aligns with your preferences
- [ ] MVVM pattern interpretation is correct
- [ ] Zustand integration approach is acceptable
- [ ] Supabase service layer abstraction is appropriate
- [ ] Contact form structure (Name, Email, Message) is correct
- [ ] Naming conventions match your team standards
- [ ] Dependencies list is complete
- [ ] Data flow matches your expectations
- [ ] Database table structure is acceptable

**Ready to proceed with code generation once approved!** 🚀

