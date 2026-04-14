-- Run this in your Supabase SQL Editor to fix permissions

-- Disable RLS on all tables
ALTER TABLE users DISABLE ROW LEVEL SECURITY;
ALTER TABLE bots DISABLE ROW LEVEL SECURITY;
ALTER TABLE orders DISABLE ROW LEVEL SECURITY;
ALTER TABLE trials DISABLE ROW LEVEL SECURITY;

-- Grant full permissions to authenticated role
GRANT ALL ON users TO authenticated;
GRANT ALL ON bots TO authenticated;
GRANT ALL ON orders TO authenticated;
GRANT ALL ON trials TO authenticated;

-- Grant permissions to anon role for public access
GRANT SELECT ON users TO anon;
GRANT SELECT ON bots TO anon;
GRANT ALL ON orders TO anon;
GRANT ALL ON trials TO anon;

-- Grant permissions to service_role (for server-side operations)
GRANT ALL ON users TO service_role;
GRANT ALL ON bots TO service_role;
GRANT ALL ON orders TO service_role;
GRANT ALL ON trials TO service_role;
