import mongoose from 'mongoose';
import { mockUsers, addRegisteredUser, findRegisteredUser } from '../utils/mockData.js';
import { getSupabaseClient, isSupabaseConfigured, hashPassword, comparePassword } from '../config/supabase.js';

export const isMongoDBConnected = () => {
  return mongoose.connection.readyState === 1;
};

export const isSupabaseConnected = async () => {
  return await isSupabaseConfigured();
};

export class SupabaseUser {
  constructor(data) {
    this._id = data.id || data._id;
    this.id = data.id;
    this.name = data.name;
    this.email = data.email;
    this.password = data.password;
    this.role = data.role || 'user';
    this.isActive = data.is_active !== undefined ? data.is_active : (data.isActive !== undefined ? data.isActive : true);
    this.createdAt = data.created_at || data.createdAt;
    this.updatedAt = data.updated_at || data.updatedAt;
  }

  async save() {
    if (!this.password) {
      throw new Error('Password is required');
    }
    
    const supabase = await getSupabaseClient();
    const hashedPassword = await hashPassword(this.password);
    
    const { data, error } = await supabase
      .from('users')
      .insert({
        name: this.name,
        email: this.email,
        password: hashedPassword,
        role: this.role || 'user',
        is_active: this.isActive
      })
      .select()
      .single();
    
    if (error) throw error;
    
    this._id = data.id;
    this.id = data.id;
    return this;
  }

  async comparePassword(candidatePassword) {
    return await comparePassword(candidatePassword, this.password);
  }

  toObject() {
    return {
      _id: this._id,
      id: this.id,
      name: this.name,
      email: this.email,
      role: this.role,
      isActive: this.isActive,
      createdAt: this.createdAt
    };
  }
}

export class MockUser {
  constructor(data) {
    Object.assign(this, data);
    this._id = data._id || Date.now().toString();
    this.createdAt = data.createdAt || new Date();
    this.updatedAt = data.updatedAt || new Date();
    this.isActive = data.isActive !== undefined ? data.isActive : true;
  }

  async save() {
    if (!this.password) {
      throw new Error('Password is required');
    }
    
    if (this.email !== 'admin@fxautobots.com') {
      const userWithPassword = {
        _id: this._id,
        name: this.name,
        email: this.email,
        password: this.password,
        role: this.role || 'user',
        isActive: this.isActive,
        createdAt: this.createdAt,
        updatedAt: new Date()
      };
      addRegisteredUser(userWithPassword);
    }
    
    return this;
  }

  async comparePassword(candidatePassword) {
    return this.password === candidatePassword;
  }

  toObject() {
    const { password, ...userWithoutPassword } = this;
    return userWithoutPassword;
  }
}

export class UserService {
  static async findOne(query) {
    const supabaseConnected = await isSupabaseConnected();
    
    if (supabaseConnected) {
      try {
        const supabase = await getSupabaseClient();
        const { data, error } = await supabase
          .from('users')
          .select('*')
          .eq('email', query.email)
          .single();
        
        if (data) {
          return new SupabaseUser(data);
        }
      } catch (error) {
        console.warn('Supabase query failed:', error.message);
      }
    }
    
    if (isMongoDBConnected()) {
      try {
        const User = (await import('../models/User.js')).default;
        return await User.findOne(query).select('+password');
      } catch (error) {
        console.warn('MongoDB query failed, falling back to mock data:', error.message);
      }
    }
    
    const user = findRegisteredUser(query.email) || mockUsers.find(u => u.email === query.email);
    if (user) {
      const mockUser = new MockUser(user);
      return mockUser;
    }
    return null;
  }

  static async findById(id) {
    const supabaseConnected = await isSupabaseConnected();
    
    if (supabaseConnected) {
      try {
        const supabase = await getSupabaseClient();
        const { data, error } = await supabase
          .from('users')
          .select('*')
          .eq('id', id)
          .single();
        
        if (data) {
          return new SupabaseUser(data);
        }
      } catch (error) {
        console.warn('Supabase query failed:', error.message);
      }
    }
    
    if (isMongoDBConnected()) {
      try {
        const User = (await import('../models/User.js')).default;
        return await User.findById(id);
      } catch (error) {
        console.warn('MongoDB query failed, falling back to mock data:', error.message);
      }
    }
    
    let user = mockUsers.find(u => u._id === id);
    if (!user) {
      const { getRegisteredUsers } = await import('../utils/mockData.js');
      const registeredUsers = getRegisteredUsers();
      user = registeredUsers.find(u => u._id === id);
    }
    
    if (user) {
      return new MockUser(user);
    }
    return null;
  }

  static async create(userData) {
    const supabaseConnected = await isSupabaseConnected();
    
    if (supabaseConnected) {
      try {
        const supabase = await getSupabaseClient();
        const hashedPassword = await hashPassword(userData.password);
        
        console.log('📝 Attempting to create user in Supabase:', userData.email);
        
        const { data, error } = await supabase
          .from('users')
          .insert({
            name: userData.name,
            email: userData.email,
            password: hashedPassword,
            role: userData.role || 'user',
            is_active: true
          })
          .select()
          .single();
        
        if (error) {
          console.error('❌ Supabase insert error:', error);
          throw error;
        }
        
        console.log('✅ User created in Supabase:', data.email);
        return new SupabaseUser(data);
      } catch (error) {
        console.error('❌ Supabase create failed:', error.message);
        throw error;
      }
    }
    
    if (isMongoDBConnected()) {
      try {
        const User = (await import('../models/User.js')).default;
        return await User.create(userData);
      } catch (error) {
        console.warn('MongoDB create failed, falling back to mock data:', error.message);
      }
    }
    
    const mockUser = new MockUser(userData);
    await mockUser.save();
    return mockUser;
  }

  static async findAll() {
    const supabaseConnected = await isSupabaseConnected();
    
    if (supabaseConnected) {
      try {
        const supabase = await getSupabaseClient();
        const { data, error } = await supabase
          .from('users')
          .select('*');
        
        if (data) {
          return data.map(user => new SupabaseUser(user));
        }
      } catch (error) {
        console.warn('Supabase query failed:', error.message);
      }
    }
    
    if (isMongoDBConnected()) {
      try {
        const User = (await import('../models/User.js')).default;
        return await User.find();
      } catch (error) {
        console.warn('MongoDB query failed, falling back to mock data:', error.message);
      }
    }
    
    const { getAllUsers } = await import('../utils/mockData.js');
    return getAllUsers();
  }
}

export default UserService;
