import mongoose from 'mongoose';
import { isSupabaseConfigured, getSupabaseClient } from './supabase.js';

const connectDB = async () => {
  const usingSupabase = await isSupabaseConfigured();
  
  if (usingSupabase) {
    console.log('✅ Using Supabase as database');
    await createSupabaseDefaultAdmin();
    return;
  }

  try {
    const options = {
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
      bufferCommands: false,
    };

    await mongoose.connect(process.env.MONGODB_URI, options);
    console.log(`✅ MongoDB Connected: ${mongoose.connection.host}`);
    await createDefaultAdmin();
  } catch (error) {
    console.warn(`⚠️ Database not available, running in mock mode: ${error.message}`);
    console.log('🤖 Application will use mock data for development');
  }
};

const createDefaultAdmin = async () => {
  try {
    const { UserService } = await import('../services/databaseService.js');
    
    const adminExists = await UserService.findOne({ email: 'admin@fxautobots.com' });
    
    if (!adminExists) {
      await UserService.create({
        name: 'Admin',
        email: 'admin@fxautobots.com',
        password: 'Admin@123456',
        role: 'admin',
      });
      console.log('✅ Default admin user created');
      console.log('📧 Email: admin@fxautobots.com');
      console.log('🔑 Password: Admin@123456');
    }
  } catch (error) {
    console.warn('Admin creation skipped (running in mock mode):', error.message);
  }
};

const createSupabaseDefaultAdmin = async () => {
  try {
    const supabase = await getSupabaseClient();
    if (!supabase) return;
    
    const { data: existingAdmin } = await supabase
      .from('users')
      .select('*')
      .eq('email', 'admin@fxautobots.com')
      .single();
    
    if (!existingAdmin) {
      const { UserService } = await import('../services/databaseService.js');
      await UserService.create({
        name: 'Admin',
        email: 'admin@fxautobots.com',
        password: 'Admin@123456',
        role: 'admin',
      });
      console.log('✅ Default admin user created');
      console.log('📧 Email: admin@fxautobots.com');
      console.log('🔑 Password: Admin@123456');
    }
  } catch (error) {
    console.warn('Admin creation skipped:', error.message);
  }
};

export default connectDB;
