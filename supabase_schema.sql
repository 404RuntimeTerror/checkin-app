-- Run this query in your Supabase SQL editor

CREATE TABLE check_ins (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  phone_number text UNIQUE NOT NULL,
  name text NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Enable Row Level Security (RLS)
ALTER TABLE check_ins ENABLE ROW LEVEL SECURITY;

-- Allow anonymous users to INSERT
CREATE POLICY "Allow public insert" ON check_ins
FOR INSERT
TO public
WITH CHECK (true);

-- Allow anonymous users to SELECT
CREATE POLICY "Allow public select" ON check_ins
FOR SELECT
TO public
USING (true);
