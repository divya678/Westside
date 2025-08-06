import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://qvvmemtwaqtvhienbqmj.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InF2dm1lbXR3YXF0dmhpZW5icW1qIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTA3NDg2NTEsImV4cCI6MjA2NjMyNDY1MX0.cOYrYY3ovw-HIpv5A2Z01r54lKAeuYY6z85C6P5bRwA';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
