import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://hzfpajnyuweiavznubuz.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imh6ZnBham55dXdlaWF2em51YnV6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjgwODkzNjQsImV4cCI6MjA4MzY2NTM2NH0.9ozd2uoGwqmPFsbGlI2PvcJkwz088wXlUyCWti96-8c';

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: false,
    autoRefreshToken: false,
    detectSessionInUrl: false,
  },
  global: {
    fetch: globalThis.fetch.bind(globalThis),
    headers: {
      'X-Client-Info': 'CARLOSMONTAGEM-v2',
    },
  },
});

export async function checkSupabaseConnection(): Promise<{ connected: boolean; error?: string }> {
  try {
    const { error } = await supabase.from('services').select('id').limit(1);
    if (error && !error.message.includes('does not exist')) {
      return { connected: false, error: error.message };
    }
    return { connected: true };
  } catch (err: any) {
    return { connected: false, error: err?.message || 'Erro de conexão' };
  }
}
