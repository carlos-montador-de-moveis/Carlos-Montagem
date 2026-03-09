
import { createClient } from '@supabase/supabase-js';

// Credenciais do projeto Supabase: hzfpajnyuweiavznubuz
const supabaseUrl = 'https://hzfpajnyuweiavznubuz.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imh6ZnBham55dXdlaWF2em51YnV6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjgwODkzNjQsImV4cCI6MjA4MzY2NTM2NH0.9ozd2uoGwqmPFsbGlI2PvcJkwz088wXlUyCWti96-8c';

/**
 * Cliente Supabase configurado para Zero-Auth
 * - Usa anon_key para todas as operações
 * - Não requer autenticação via Supabase Auth
 * - RLS deve estar configurado para permitir operações com role 'anon'
 */
export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    // Zero-Auth Total: Sem persistência de sessão
    persistSession: false,
    autoRefreshToken: false, // Desabilitado pois não usamos sessões de auth
    detectSessionInUrl: false, // Desabilitado pois não usamos OAuth
  },
  global: {
    // Usar globalThis.fetch explicitamente para evitar conflitos em ambientes de desenvolvimento
    fetch: globalThis.fetch.bind(globalThis),
    headers: {
      'X-Client-Info': 'CARLOSMONTAGEM-admin-zero-auth',
    },
  },
  db: {
    schema: 'public',
  },
  // Configuração de realtime (opcional)
  realtime: {
    params: {
      eventsPerSecond: 10,
    },
  },
});

// Helper para verificar conectividade com Supabase
export async function checkSupabaseConnection(): Promise<{ connected: boolean; error?: string }> {
  try {
    // Tenta fazer uma query simples na tabela services para verificar conectividade
    const { error } = await supabase.from('services').select('id').limit(1);

    // Se houver erro que não seja "tabela não existe", é um problema de conectividade
    if (error && !error.message.includes('does not exist')) {
      console.error('🔍 Erro de conectividade:', {
        message: error.message,
        details: error.details,
        hint: error.hint,
        code: error.code
      });
      return { connected: false, error: error.message };
    }

    console.log('✅ Conexão com Supabase estabelecida com sucesso (anon role)');
    return { connected: true };
  } catch (err: unknown) {
    const error = err as Error;
    console.error('❌ Exceção ao verificar conectividade:', {
      message: error?.message,
      name: error?.name,
      stack: error?.stack
    });

    // Diagnóstico detalhado do erro
    let errorMessage = error?.message || 'Erro desconhecido';

    if (errorMessage.includes('Failed to fetch')) {
      errorMessage = 'Failed to fetch - Possíveis causas: 1) Projeto Supabase pausado/inativo, 2) Bloqueio de AdBlocker em *.supabase.co, 3) Problema de rede/CORS, 4) URL do Supabase incorreta';
    }

    return {
      connected: false,
      error: errorMessage
    };
  }
}

