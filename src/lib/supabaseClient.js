import { createClient } from '@supabase/supabase-js';

// Cấu hình kết nối Supabase thực tế dự án Không gian văn hóa Hồ Chí Minh
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://iuglipxdnnrfnaqrqzoo.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Iml1Z2xpcHhkbm5yZm5hcXJxem9vIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODY0Mjc3NjYsImV4cCI6MjEwMjAwMzc2Nn0.jx78lBVd7WeTOGAYGgcqUByWV7uCz-UYvjcm9t9Efao';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export const isSupabaseConfigured = () => {
  return Boolean(supabaseUrl && supabaseAnonKey);
};
