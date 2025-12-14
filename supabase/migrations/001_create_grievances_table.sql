-- Create the grievances table
CREATE TABLE IF NOT EXISTS public.grievances (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    severity TEXT NOT NULL CHECK (severity IN ('mild', 'moderate', 'severe')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create an index on created_at for better query performance
CREATE INDEX IF NOT EXISTS idx_grievances_created_at ON public.grievances(created_at DESC);

-- Enable Row Level Security (RLS)
ALTER TABLE public.grievances ENABLE ROW LEVEL SECURITY;

-- Create a policy that allows anyone to insert (since this is a private app)
-- In production, you might want to add authentication
CREATE POLICY "Allow public insert" ON public.grievances
    FOR INSERT TO anon
    WITH CHECK (true);

-- Create a policy that allows reading (for potential admin dashboard later)
CREATE POLICY "Allow public read" ON public.grievances
    FOR SELECT TO anon
    USING (true);

-- Create a function to automatically update the updated_at column
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create a trigger to automatically update updated_at
CREATE TRIGGER update_grievances_updated_at
    BEFORE UPDATE ON public.grievances
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();