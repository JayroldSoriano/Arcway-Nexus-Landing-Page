-- Create landing_page_forms table for contact page form submissions
CREATE TABLE IF NOT EXISTS landing_page_forms (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  company VARCHAR(255),
  phone VARCHAR(50),
  message TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE landing_page_forms ENABLE ROW LEVEL SECURITY;

-- Create policy to allow public inserts (for form submissions)
CREATE POLICY "Allow public inserts" ON landing_page_forms
  FOR INSERT
  TO public
  WITH CHECK (true);

-- Optional: Create policy to allow authenticated users to read
-- Uncomment if you want authenticated users to read landing_page_forms
-- CREATE POLICY "Allow authenticated reads" ON landing_page_forms
--   FOR SELECT
--   TO authenticated
--   USING (true);

-- Create index on email for faster queries
CREATE INDEX IF NOT EXISTS idx_landing_page_forms_email ON landing_page_forms(email);

-- Create index on created_at for sorting
CREATE INDEX IF NOT EXISTS idx_landing_page_forms_created_at ON landing_page_forms(created_at DESC);


