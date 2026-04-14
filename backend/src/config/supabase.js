import bcrypt from 'bcryptjs';

let _supabase = null;

export const getSupabaseClient = async () => {
  if (_supabase) return _supabase;
  
  const supabaseUrl = process.env.SUPABASE_URL;
  const supabaseKey = process.env.SUPABASE_ANON_KEY;
  
  console.log('🔍 Supabase Config Check:');
  console.log('   URL:', supabaseUrl ? '✅ Set' : '❌ Missing');
  console.log('   Key:', supabaseKey ? '✅ Set' : '❌ Missing');
  
  if (!supabaseUrl || !supabaseKey) {
    console.warn('❌ Supabase credentials not configured');
    return null;
  }
  
  const { createClient } = await import('@supabase/supabase-js');
  _supabase = createClient(supabaseUrl, supabaseKey);
  return _supabase;
};

export const isSupabaseConfigured = async () => {
  const supabaseUrl = process.env.SUPABASE_URL;
  const supabaseKey = process.env.SUPABASE_ANON_KEY;
  return !!(supabaseUrl && supabaseKey);
};

export const getSupabase = () => _supabase;

export const hashPassword = async (password) => {
  return await bcrypt.hash(password, 12);
};

export const comparePassword = async (password, hashedPassword) => {
  return await bcrypt.compare(password, hashedPassword);
};

export const generateToken = (userId) => {
  return Buffer.from(`${userId}:${Date.now()}`).toString('base64');
};
