# Quick Setup Guide

## 🚀 Getting Started

### Step 1: Install Dependencies

```bash
npm install
```

### Step 2: Setup Supabase

1. Create a new project at [supabase.com](https://supabase.com)
2. Go to SQL Editor
3. Run the SQL migration file: `supabase/migrations/001_create_contacts_table.sql`
4. Copy your project URL and anon key from Settings > API

### Step 3: Configure Environment Variables

Create a `.env.local` file in the root:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

### Step 4: Run Development Server

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

## 📝 Form Fields

The contact form collects:
- **Name**: Required, 2-100 characters
- **Email**: Required, valid email format
- **Message**: Required, 10-1000 characters

## ✅ Testing the Form

1. Navigate to the landing page
2. Scroll to the "Get in Touch" section
3. Fill out the form with test data
4. Submit and check your Supabase `contacts` table

## 🔍 Troubleshooting

### Supabase Connection Issues
- Verify your environment variables are set correctly
- Check that your Supabase project is active
- Ensure RLS policies allow public inserts

### Form Not Submitting
- Check browser console for errors
- Verify Supabase table exists and has correct schema
- Check network tab for API response

## 📚 Next Steps

- Customize the styling in `src/app/globals.css`
- Modify components in `src/components/`
- Add more features following the MVVM pattern

