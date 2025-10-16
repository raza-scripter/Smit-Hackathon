import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://ppyqslwbwzryqniwxvbb.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBweXFzbHdid3pyeXFuaXd4dmJiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjA1MDc1MTcsImV4cCI6MjA3NjA4MzUxN30.B9kOb3JLtZHzMr5prjqkUN9qY-48WVR9Q3b0Fndx0p0'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

