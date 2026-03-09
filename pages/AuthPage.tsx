import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { validateAdminCredentials, saveAdminSession } from '../lib/adminConfig';
import { Hammer, ArrowRight, User, Lock, AlertCircle } from 'lucide-react';

const AuthPage: React.FC = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    await new Promise(resolve => setTimeout(resolve, 500));

    if (validateAdminCredentials(username, password)) {
      saveAdminSession();
      // Redireciona para o admin e recarrega para atualizar o contexto global
      navigate('/admin');
      window.location.reload();
    } else {
      setError('Credenciais incorretas para acesso ao CarlosAdmin.');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-6 font-sans">
      <div className="w-full max-w-md">
        <div className="bg-slate-900 p-10 rounded-[2.5rem] border border-white/5 shadow-2xl relative overflow-hidden">
          <div className="flex flex-col items-center mb-10 text-center">
            <div className="bg-amber-500 p-4 rounded-2xl mb-6 shadow-xl shadow-amber-500/20">
              <Hammer size={32} className="text-slate-950" />
            </div>
            <h1 className="text-2xl font-black text-white uppercase tracking-tighter italic">
              Carlos<span className="text-amber-500">Admin</span>
            </h1>
            <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest mt-2">Acesso Restrito</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-[10px] font-black uppercase text-slate-500 tracking-widest mb-2 ml-1 flex items-center gap-2">
                <User size={12} /> Usuário de Acesso
              </label>
              <input
                type="text"
                required
                placeholder="Ex: CarlosAdmin"
                className="w-full bg-slate-950 border border-white/5 rounded-2xl p-4 text-white focus:border-amber-500/50 outline-none transition-all placeholder:text-slate-800"
                value={username}
                onChange={(e) => { setUsername(e.target.value); setError(''); }}
                autoFocus
              />
            </div>

            <div>
              <label className="block text-[10px] font-black uppercase text-slate-500 tracking-widest mb-2 ml-1 flex items-center gap-2">
                <Lock size={12} /> Senha
              </label>
              <input
                type="password"
                required
                placeholder="********"
                className="w-full bg-slate-950 border border-white/5 rounded-2xl p-4 text-white focus:border-amber-500/50 outline-none transition-all placeholder:text-slate-800"
                value={password}
                onChange={(e) => { setPassword(e.target.value); setError(''); }}
              />
            </div>

            {error && (
              <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-2xl flex items-center gap-3">
                <AlertCircle size={18} className="text-red-400 shrink-0" />
                <p className="text-red-400 text-xs font-bold">{error}</p>
              </div>
            )}

            <button
              type="submit"
              disabled={loading || !username || !password}
              className="w-full bg-amber-500 text-slate-950 py-5 rounded-2xl font-black text-lg flex items-center justify-center gap-3 hover:scale-[1.02] active:scale-95 transition-all shadow-xl shadow-amber-500/30 disabled:opacity-50"
            >
              {loading ? 'Validando...' : 'Acessar Painel'}
              {!loading && <ArrowRight size={20} />}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;