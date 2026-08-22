// =========================================================================
// ACTION REQUIRED: Replace SUPABASE_ANON_KEY with your actual anon/public
// JWT key from: Supabase Dashboard → Project Settings → API
// It starts with: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
// =========================================================================
const SUPABASE_URL = 'https://iicwtrjcfexkcgwgxbno.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_3CyZwyV1u6C8CArQpAGPwg_VyfhMWcd';

// Use `supabaseClient` to avoid colliding with the CDN's `window.supabase`
const { createClient } = window.supabase;
const supabaseClient = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
