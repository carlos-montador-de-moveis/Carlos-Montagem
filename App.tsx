import React, { useState, useEffect, createContext, useContext } from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { hasValidAdminSession } from './lib/adminConfig';
import { WizardProvider } from './lib/WizardContext';
import ConversationWizard from './components/ConversationWizard';

// Layouts e Páginas
import LandingPage from './pages/LandingPage';
import AdminDashboard from './pages/AdminDashboard';
import AuthPage from './pages/AuthPage';
import SetupWizard from './pages/SetupWizard';

// Contexto de Autenticação Simplificado (Zero-Auth)
interface AuthContextType {
  isAdmin: boolean;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType>({ isAdmin: false, loading: true });

export const useAuth = () => useContext(AuthContext);

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { isAdmin, loading } = useAuth();

  if (loading) {
    return (
      <div className="h-screen w-full flex items-center justify-center bg-slate-950 text-amber-500 font-black">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-amber-500 border-t-transparent rounded-full animate-spin"></div>
          <p className="tracking-widest uppercase text-xs">Validando Acesso...</p>
        </div>
      </div>
    );
  }

  if (!isAdmin) return <Navigate to="/auth" replace />;

  return <>{children}</>;
};

const App: React.FC = () => {
  const [isAdmin, setIsAdmin] = useState<boolean>(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAdminSession = () => {
      const hasSession = hasValidAdminSession();
      setIsAdmin(hasSession);
      setLoading(false);
    };

    checkAdminSession();

    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'admin_session_token') {
        const hasSession = hasValidAdminSession();
        setIsAdmin(hasSession);
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  return (
    <AuthContext.Provider value={{ isAdmin, loading }}>
      <WizardProvider>
        <Router>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/auth" element={<AuthPage />} />
            <Route path="/setup" element={<SetupWizard />} />
            <Route
              path="/admin"
              element={
                <ProtectedRoute>
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />
            {/* Fallback para rotas não encontradas */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Router>
        <ConversationWizard />
      </WizardProvider>
    </AuthContext.Provider>
  );
};

export default App;