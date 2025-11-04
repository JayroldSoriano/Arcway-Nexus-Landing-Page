# Arcway Nexus Landing Page

A modern, scalable Next.js landing page built with TypeScript, Zustand, and Supabase, following the MVVM (Model-View-ViewModel) architecture pattern.

## 🏗️ Architecture

This project follows the **MVVM (Model-View-ViewModel)** pattern with clear separation of concerns:

- **Models**: Data structures and business entities
- **Views**: React components (presentation layer)
- **ViewModels**: Zustand stores (state management and business logic)
- **Services**: External API integrations (Supabase)

## 🚀 Features

- ✅ Next.js 14 with App Router
- ✅ TypeScript for type safety
- ✅ Zustand for state management
- ✅ Supabase for database and backend
- ✅ Contact form with validation (Name, Email, Message)
- ✅ MVVM architecture pattern
- ✅ Tailwind CSS for styling
- ✅ Form validation with Zod
- ✅ Responsive design

## 📋 Prerequisites

- Node.js 18+ and npm/yarn/pnpm
- Supabase account and project

## 🛠️ Setup

### 1. Install Dependencies

```bash
npm install
# or
yarn install
# or
pnpm install
```

### 2. Environment Variables

Create a `.env.local` file in the root directory:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 3. Supabase Database Setup

Run this SQL in your Supabase SQL Editor to create the `contacts` table:

```sql
CREATE TABLE contacts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE contacts ENABLE ROW LEVEL SECURITY;

-- Create policy to allow public inserts (for form submissions)
CREATE POLICY "Allow public inserts" ON contacts
  FOR INSERT
  TO public
  WITH CHECK (true);

-- Optional: Create policy to allow authenticated users to read
-- CREATE POLICY "Allow authenticated reads" ON contacts
--   FOR SELECT
--   TO authenticated
--   USING (true);
```

### 4. Run Development Server

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Landing page
│   ├── api/               # API routes
│   └── globals.css        # Global styles
├── components/            # React components (View layer)
│   ├── ui/               # Reusable UI components
│   ├── features/         # Feature-specific components
│   └── layout/           # Layout components
├── viewmodels/           # ViewModel layer (Zustand stores)
│   ├── contact/         # Contact form ViewModel
│   └── landing/         # Landing page ViewModel
├── models/              # Model layer (Data structures)
│   └── contact/        # Contact model
├── services/           # Service layer (External APIs)
│   └── supabase/      # Supabase services
├── hooks/             # Custom React hooks
├── utils/            # Utility functions
├── lib/              # Library configurations
└── types/            # Global TypeScript types
```

## 🧩 Data Flow

1. **User Action** → User fills form and submits
2. **View Component** → ContactForm triggers `useContact().submitForm()`
3. **Hook** → `useContact` calls ViewModel action
4. **ViewModel** → Validates data, sets loading, calls Service
5. **Service** → Makes Supabase API call
6. **Supabase** → Inserts contact into database
7. **Service** → Returns result to ViewModel
8. **ViewModel** → Updates Zustand store (success/error)
9. **View** → Re-renders with updated state

## 🧪 Form Validation

The contact form validates:
- **Name**: Required, min 2 characters, max 100 characters
- **Email**: Required, valid email format
- **Message**: Required, min 10 characters, max 1000 characters

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 🔧 Technologies

- **Next.js 14** - React framework
- **TypeScript** - Type safety
- **Zustand** - State management
- **Supabase** - Backend and database
- **Tailwind CSS** - Styling
- **Zod** - Schema validation

## 📚 Architecture Decisions

### MVVM Pattern
- **Models**: Pure data structures, no logic
- **Views**: React components, presentation only
- **ViewModels**: Zustand stores, business logic and state
- **Services**: External API calls, data transformation

### State Management
- Zustand stores act as ViewModels
- Hooks bridge Views to ViewModels
- Clear separation allows for easy testing

### Type Safety
- TypeScript throughout
- Zod for runtime validation
- Type-safe API calls

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy

### Other Platforms

Build the project and deploy the `.next` folder:

```bash
npm run build
```

## 📄 License

This project is private and proprietary.

## 🤝 Contributing

This is a private project. For questions or issues, please contact the project maintainers.

---

Built with ❤️ using Next.js, TypeScript, Zustand, and Supabase

