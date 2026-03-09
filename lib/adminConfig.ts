/**
 * Configuração de Acesso Administrativo - CarlosMontagem
 */

export const ADMIN_EMAIL = 'CarlosAdmin';
export const ADMIN_PASSWORD = 'CarlosAdmin';

export const ADMIN_MOCK_USER = {
  id: 'admin-carlos-001',
  email: ADMIN_EMAIL,
  role: 'admin',
  user_metadata: {
    full_name: 'Carlos Montador'
  }
};

export function validateAdminCredentials(email: string, password: string): boolean {
  return email.trim() === ADMIN_EMAIL && password === ADMIN_PASSWORD;
}

export function saveAdminSession(): void {
  const sessionToken = btoa(`${ADMIN_EMAIL}:${ADMIN_PASSWORD}`);
  localStorage.setItem('admin_session_token', sessionToken);
  localStorage.setItem('admin_user', JSON.stringify(ADMIN_MOCK_USER));
}

export function clearAdminSession(): void {
  localStorage.removeItem('admin_session_token');
  localStorage.removeItem('admin_user');
}

export function hasValidAdminSession(): boolean {
  const token = localStorage.getItem('admin_session_token');
  if (!token) return false;

  try {
    const decoded = atob(token);
    const [email, password] = decoded.split(':');
    return validateAdminCredentials(email, password);
  } catch {
    return false;
  }
}