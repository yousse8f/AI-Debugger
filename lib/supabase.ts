import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

// Create a mock client for build time if environment variables are missing
const createMockClient = () => ({
  auth: {
    getSession: () => Promise.resolve({ data: { session: null }, error: null }),
    signInWithPassword: () => Promise.resolve({ data: { session: null }, error: new Error('Mock client') }),
    signUp: () => Promise.resolve({ data: { session: null }, error: new Error('Mock client') }),
    signOut: () => Promise.resolve({ error: null }),
  },
  from: () => ({
    select: () => ({
      eq: () => ({
        single: () => Promise.resolve({ data: null, error: new Error('Mock client') }),
        data: [],
        error: new Error('Mock client')
      })
    }),
    insert: () => ({
      eq: () => Promise.resolve({ data: null, error: new Error('Mock client') })
    }),
    update: () => ({
      eq: () => Promise.resolve({ data: null, error: new Error('Mock client') })
    }),
    delete: () => ({
      eq: () => Promise.resolve({ data: null, error: new Error('Mock client') })
    })
  })
})

export const supabase = supabaseUrl && supabaseAnonKey 
  ? createClient(supabaseUrl, supabaseAnonKey)
  : createMockClient() as any
