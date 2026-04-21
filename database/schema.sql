-- Create users table (managed by Supabase Auth, but we can reference it)
-- No need to create, Supabase Auth handles this

-- Create answers table
CREATE TABLE answers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  question TEXT NOT NULL,
  answer TEXT NOT NULL,
  evaluation_result JSONB NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create index on user_id for faster queries
CREATE INDEX answers_user_id_idx ON answers(user_id);
CREATE INDEX answers_created_at_idx ON answers(created_at DESC);

-- Enable Row Level Security (RLS)
ALTER TABLE answers ENABLE ROW LEVEL SECURITY;

-- Create policy: Users can only view their own evaluations
CREATE POLICY "Users can view their own evaluations"
  ON answers FOR SELECT
  USING (auth.uid() = user_id);

-- Create policy: Users can only insert their own evaluations
CREATE POLICY "Users can insert their own evaluations"
  ON answers FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Create policy: Users can only update their own evaluations
CREATE POLICY "Users can update their own evaluations"
  ON answers FOR UPDATE
  USING (auth.uid() = user_id);

-- Create policy: Users can only delete their own evaluations
CREATE POLICY "Users can delete their own evaluations"
  ON answers FOR DELETE
  USING (auth.uid() = user_id);

-- Optional: Create storage bucket for answer images
-- Run in Supabase dashboard:
-- CREATE BUCKET answer-images;

-- Optional RLS policy for storage:
-- ALTER ROLE authenticated SET statement_timeout = '5min';
