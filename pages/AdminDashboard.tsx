
import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard, Users, Briefcase, Settings, LogOut, Plus,
  TrendingUp, CheckCircle2, MessageSquare, Search, Bell,
  Image as ImageIcon, Wrench, Trash2, Edit3, X, Save, Loader2, Menu,
  Phone, Calendar, User as UserIcon, MapPin, ExternalLink, Copy
} from 'lucide-react';
import { supabase, checkSupabaseConnection } from '../lib/supabaseClient';
import ImageUpload from '../components/ImageUpload';

const AdminDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'leads' | 'services' | 'portfolio'>('leads');
  const [data, setData] = useState<{ leads: any[], services: any[], portfolio: any[] }>({
    leads: [],
    services: [],
    portfolio: []
  });
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<any>(null);
  const [uploadedImageUrl, setUploadedImageUrl] = useState<string>('');
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' | 'warning' } | null>(null);

  useEffect(() => {
    validateConnectionAndFetch();
  }, []);

  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(null), 5000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  const showToast = (message: string, type: 'success' | 'error' | 'warning') => {
    setToast({ message, type });
  };

  const fetchContent = useCallback(async () => {
    setLoading(true);
    try {
      const { data: leads } = await supabase.from('leads').select('*').order('created_at', { ascending: false });
      const { data: services } = await supabase.from('services').select('*').order('order_index', { ascending: true });
      const { data: portfolio } = await supabase.from('portfolio_items').select('*').order('order_index', { ascending: true });

      setData({
        leads: leads || [],
        services: services || [],
        portfolio: portfolio || []
      });
    } catch (err) {
      showToast('Erro ao carregar dados.', 'error');
    } finally {
      setLoading(false);
    }
  }, []);

  const validateConnectionAndFetch = useCallback(async () => {
    const { connected } = await checkSupabaseConnection();
    if (!connected) {
      showToast('⚠️ Falha de conectividade.', 'error');
      setLoading(false);
      return;
    }
    fetchContent();
  }, [fetchContent]);

  const handleDelete = async (table: string, id: string) => {
    if (!confirm('Excluir este item permanentemente?')) return;
    try {
      const { error } = await supabase.from(table).delete().eq('id', id);
      if (error) throw error;
      showToast('Item removido.', 'success');
      fetchContent();
    } catch (err: any) {
      showToast('Erro ao excluir.', 'error');
    }
  };

  const handleSave = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const form = e.target as HTMLFormElement;
      const formData = new FormData(form);
      const payload: Record<string, any> = Object.fromEntries(formData.entries());

      let table = '';
      if (activeTab === 'services') table = 'services';
      else if (activeTab === 'portfolio') table = 'portfolio_items';
      else if (activeTab === 'leads') table = 'leads';

      if (activeTab === 'portfolio') {
        payload.image_url = uploadedImageUrl || editingItem?.image_url;
        if (!payload.image_url) {
          showToast('Imagem obrigatória.', 'warning');
          setSaving(false);
          return;
        }
      }

      let result;
      if (editingItem?.id) {
        result = await supabase.from(table).update(payload).eq('id', editingItem.id);
      } else {
        result = await supabase.from(table).insert([payload]);
      }

      if (result.error) throw result.error;

      setIsModalOpen(false);
      setEditingItem(null);
      setUploadedImageUrl('');
      fetchContent();
      showToast('Publicado com sucesso!', 'success');
    } catch (err: any) {
      showToast(`Erro: ${err.message}`, 'error');
    } finally {
      setSaving(false);
    }
  }, [activeTab, uploadedImageUrl, editingItem, fetchContent]);

  const handleLogout = async () => {
    const { clearAdminSession } = await import('../lib/adminConfig');
    clearAdminSession();
    window.location.replace('/');
  };

  const openModal = (item?: any) => {
    setEditingItem(item || null);
    setUploadedImageUrl(item?.image_url || '');
    setIsModalOpen(true);
  };

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('pt-BR', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' });
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    showToast('Copiado para área de transferência', 'success');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col lg:flex-row font-sans pb-32 lg:pb-0 selection:bg-amber-500 selection:text-slate-900">
      {/* Sidebar Desktop */}
      <aside className="w-80 bg-slate-900/80 backdrop-blur-3xl border-r border-white/5 p-8 hidden lg:flex flex-col sticky top-0 h-screen z-50">
        <div className="flex items-center gap-3 mb-12">
          <div className="bg-amber-500 p-3 rounded-2xl shadow-xl shadow-amber-500/20">
            <LayoutDashboard size={24} className="text-slate-950" />
          </div>
          <span className="text-2xl font-black italic uppercase tracking-tighter">Carlos<span className="text-amber-500">Admin</span></span>
        </div>

        <nav className="space-y-2 flex-1">
          {[
            { id: 'leads', icon: Users, label: 'Central de Leads' },
            { id: 'services', icon: Wrench, label: 'Gerenciar Serviços' },
            { id: 'portfolio', icon: ImageIcon, label: 'Galeria de Projetos' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl text-[11px] font-black uppercase tracking-widest transition-all ${activeTab === tab.id ? 'bg-amber-500 text-slate-950 shadow-xl shadow-amber-500/20' : 'text-slate-400 hover:bg-white/5'}`}
            >
              <tab.icon size={18} /> {tab.label}
            </button>
          ))}
        </nav>

        <button onClick={handleLogout} className="mt-auto flex items-center gap-4 px-6 py-4 text-slate-500 hover:text-red-400 font-black uppercase text-[10px] tracking-widest transition-colors">
          <LogOut size={18} /> Encerrar Sessão
        </button>
      </aside>

      {/* Main Container */}
      <main className="flex-1 p-5 md:p-10 lg:p-12 bg-gradient-to-br from-slate-950 via-slate-950 to-slate-900 overflow-x-hidden min-h-screen">
        
        {/* Mobile Header */}
        <header className="flex lg:hidden justify-between items-center mb-8 bg-slate-900/50 p-4 rounded-[2rem] border border-white/5 backdrop-blur-xl">
          <div className="flex items-center gap-3">
             <div className="bg-amber-500 p-2 rounded-xl">
                <LayoutDashboard size={18} className="text-slate-950" />
             </div>
             <span className="font-black italic uppercase text-sm tracking-tighter">Carlos<span className="text-amber-500">Admin</span></span>
          </div>
          <button onClick={handleLogout} className="p-3 bg-white/5 rounded-xl text-slate-400 active:text-red-500 active:bg-red-500/10 transition-all">
            <LogOut size={20} />
          </button>
        </header>

        {/* Title Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 md:mb-12 gap-6">
          <div className="space-y-1">
            <h1 className="text-3xl md:text-5xl font-black tracking-tighter uppercase leading-none">
              Gestão de <span className="text-amber-500 italic block md:inline">{activeTab}</span>
            </h1>
            <p className="text-slate-500 text-[10px] font-black uppercase tracking-[0.2em] ml-1">Ambiente de Operações Críticas</p>
          </div>
          
          <button 
            onClick={() => openModal()} 
            className="flex bg-amber-500 text-slate-950 px-8 py-5 rounded-2xl font-black items-center justify-center gap-3 hover:scale-105 transition-all shadow-2xl shadow-amber-500/30 uppercase text-xs tracking-widest"
          >
            <Plus size={20} /> Adicionar Novo
          </button>
        </div>

        {/* Content Area */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-40 gap-6">
            <div className="w-16 h-16 border-[6px] border-amber-500/20 border-t-amber-500 rounded-full animate-spin"></div>
            <p className="text-slate-500 font-black uppercase text-[10px] tracking-[0.3em] animate-pulse">Sincronizando com Nuvem...</p>
          </div>
        ) : (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
            {/* Aba de Leads */}
            {activeTab === 'leads' && (
              <div className="grid grid-cols-1 gap-4 lg:gap-6">
                {data.leads.length > 0 ? (
                  data.leads.map((lead, idx) => (
                    <motion.div 
                      key={lead.id}
                      {...({ initial: { opacity: 0, x: -20 }, animate: { opacity: 1, x: 0 }, transition: { delay: idx * 0.05 } } as any)}
                      className="bg-slate-900/40 border border-white/5 hover:border-amber-500/20 p-6 md:p-8 rounded-[2.5rem] backdrop-blur-md group transition-all"
                    >
                      <div className="flex flex-col md:flex-row justify-between gap-6">
                        <div className="space-y-4 flex-1">
                          <div className="flex justify-between items-start">
                            <div>
                              <p className="text-slate-500 text-[9px] font-black uppercase tracking-widest mb-1">{formatDate(lead.created_at)}</p>
                              <h3 className="font-black text-2xl text-white tracking-tight uppercase group-hover:text-amber-500 transition-colors">{lead.client_name}</h3>
                            </div>
                            <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${lead.status === 'novo' ? 'bg-blue-500/10 text-blue-400 border border-blue-400/20' : 'bg-green-500/10 text-green-400 border border-green-400/20'}`}>
                              {lead.status}
                            </span>
                          </div>
                          
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4">
                            <div className="space-y-1">
                              <label className="text-[9px] font-black text-slate-600 uppercase tracking-widest block">Serviço Solicitado</label>
                              <div className="flex items-center gap-3 text-slate-300 font-bold">
                                <div className="p-2 bg-amber-500/10 rounded-lg text-amber-500"><Wrench size={14}/></div>
                                {lead.service_type}
                              </div>
                            </div>
                            <div className="space-y-1">
                              <label className="text-[9px] font-black text-slate-600 uppercase tracking-widest block">Localização</label>
                              <div className="flex items-center gap-3 text-slate-400 text-sm italic">
                                <div className="p-2 bg-white/5 rounded-lg text-slate-500"><MapPin size={14}/></div>
                                <span className="truncate">{lead.full_address || lead.cep}</span>
                              </div>
                            </div>
                          </div>
                          {lead.photo_url && (
                            <div className="mt-6">
                              <label className="text-[9px] font-black text-slate-600 uppercase tracking-widest block mb-3">Mídia Anexada</label>
                              <div className="flex gap-4">
                                <a 
                                  href={lead.photo_url} 
                                  target="_blank" 
                                  rel="noreferrer" 
                                  className="w-32 h-32 rounded-[1.5rem] overflow-hidden border border-white/10 hover:border-amber-500 transition-all group/img relative"
                                >
                                  <img src={lead.photo_url} className="w-full h-full object-cover group-hover/img:scale-110 transition-transform duration-500" alt="Midia" />
                                  <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover/img:opacity-100 transition-opacity flex items-center justify-center">
                                    <ExternalLink size={20} className="text-white" />
                                  </div>
                                </a>
                              </div>
                            </div>
                          )}
                        </div>

                        <div className="flex flex-row md:flex-col gap-3 justify-end items-stretch border-t md:border-t-0 md:border-l border-white/5 pt-6 md:pt-0 md:pl-8">
                          <a 
                            href={`https://wa.me/55${lead.whatsapp.replace(/\D/g, '')}`} 
                            target="_blank" 
                            className="flex-1 md:w-44 bg-green-500 hover:bg-green-400 text-slate-950 py-4 rounded-2xl font-black uppercase text-[11px] flex items-center justify-center gap-3 shadow-lg shadow-green-500/20 active:scale-95 transition-all"
                          >
                            <MessageSquare size={16} fill="currentColor"/> WhatsApp
                          </a>
                          <div className="flex gap-3">
                            <button 
                              onClick={() => openModal(lead)}
                              className="flex-1 p-4 bg-white/5 text-slate-400 hover:text-amber-500 rounded-2xl active:bg-white/10 transition-all border border-white/5"
                              title="Editar lead"
                            >
                              <Edit3 size={18}/>
                            </button>
                            <button 
                              onClick={() => copyToClipboard(lead.whatsapp)}
                              className="flex-1 p-4 bg-white/5 text-slate-400 hover:text-white rounded-2xl active:bg-white/10 transition-all border border-white/5"
                              title="Copiar número"
                            >
                              <Copy size={18}/>
                            </button>
                            <button 
                              onClick={() => handleDelete('leads', lead.id)}
                              className="flex-1 p-4 bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white rounded-2xl active:scale-90 transition-all border border-red-500/10"
                            >
                              <Trash2 size={18}/>
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))
                ) : (
                  <div className="flex flex-col items-center justify-center py-32 bg-slate-900/20 rounded-[3rem] border border-dashed border-white/5">
                    <div className="p-6 bg-white/5 rounded-full mb-6">
                      <Search size={40} className="text-slate-700" />
                    </div>
                    <p className="text-slate-600 font-black uppercase tracking-[0.3em] text-xs">Caixa de entrada vazia</p>
                  </div>
                )}
              </div>
            )}

            {/* Abas de Serviços e Portfólio */}
            {(activeTab === 'services' || activeTab === 'portfolio') && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {(activeTab === 'services' ? data.services : data.portfolio).map((item) => (
                  <div key={item.id} className="bg-slate-900/60 border border-white/5 p-6 rounded-[2.5rem] flex flex-col group hover:border-amber-500/30 transition-all backdrop-blur-xl">
                    {activeTab === 'portfolio' && (
                      <div className="relative aspect-video rounded-3xl overflow-hidden mb-6 border border-white/10 shadow-2xl">
                        <img src={item.image_url} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 to-transparent"></div>
                        <div className="absolute top-4 left-4 bg-amber-500 text-slate-950 text-[10px] font-black uppercase px-4 py-1.5 rounded-xl shadow-2xl">{item.category}</div>
                      </div>
                    )}
                    <div className="flex-grow space-y-3">
                      <h3 className="text-xl font-black text-white uppercase tracking-tight leading-tight">{item.title}</h3>
                      <p className="text-[12px] text-slate-500 leading-relaxed line-clamp-3 font-medium">{item.description || item.category}</p>
                    </div>
                    <div className="flex justify-end gap-3 border-t border-white/5 pt-6 mt-6">
                      <button onClick={() => openModal(item)} className="flex-1 md:flex-none p-4 bg-white/5 hover:bg-amber-500 hover:text-slate-950 rounded-2xl transition-all shadow-lg active:scale-90 flex justify-center"><Edit3 size={18} /></button>
                      <button onClick={() => handleDelete(activeTab === 'services' ? 'services' : 'portfolio_items', item.id)} className="flex-1 md:flex-none p-4 bg-white/5 hover:bg-red-500 text-slate-400 hover:text-white rounded-2xl transition-all shadow-lg active:scale-90 flex justify-center"><Trash2 size={18} /></button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </main>

      {/* Bottom Navigation Mobile */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-slate-950/80 backdrop-blur-2xl border-t border-white/10 z-[100] flex items-center justify-around p-4 h-24 rounded-t-[3rem] shadow-[0_-20px_50px_rgba(0,0,0,0.5)]">
        {[
          { id: 'leads', icon: Users, label: 'Leads' },
          { id: 'services', icon: Wrench, label: 'Serviços' },
          { id: 'portfolio', icon: ImageIcon, label: 'Fotos' }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex flex-col items-center gap-1.5 transition-all ${activeTab === tab.id ? 'text-amber-500' : 'text-slate-600'}`}
          >
            <div className={`p-3 rounded-2xl transition-all ${activeTab === tab.id ? 'bg-amber-500/10 shadow-[0_0_20px_rgba(245,158,11,0.15)]' : ''}`}>
              <tab.icon size={24} strokeWidth={activeTab === tab.id ? 3 : 2} />
            </div>
            <span className="text-[10px] font-black uppercase tracking-[0.1em]">{tab.label}</span>
          </button>
        ))}
      </nav>

      {/* Modal Sistema */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[200] flex items-end md:items-center justify-center p-0 md:p-4">
            <motion.div {...({ initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 }, onClick: () => setIsModalOpen(false), className: "absolute inset-0 bg-slate-950/95 backdrop-blur-md" } as any)} />
            <motion.div {...({ initial: { y: "100%" }, animate: { y: 0 }, exit: { y: "100%" }, transition: { type: 'spring', damping: 25, stiffness: 200 }, className: "relative bg-slate-900 border-t md:border border-white/10 w-full max-w-2xl rounded-t-[3rem] md:rounded-[3rem] overflow-hidden max-h-[95vh] flex flex-col shadow-2xl" } as any)}>
              <div className="p-8 md:p-10 border-b border-white/5 flex justify-between items-center bg-slate-900/50 backdrop-blur sticky top-0 z-10">
                <div className="space-y-1">
                  <h2 className="text-2xl font-black uppercase text-white tracking-tighter leading-none">{editingItem ? 'Editar' : 'Publicar'} <span className="text-amber-500 italic block md:inline">{activeTab === 'services' ? 'Serviço' : activeTab === 'portfolio' ? 'Novo Projeto' : 'Lead Manual'}</span></h2>
                  <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest">Preencha todos os campos</p>
                </div>
                <button onClick={() => setIsModalOpen(false)} className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center text-slate-500 hover:text-white transition-colors border border-white/5"><X size={24} /></button>
              </div>
              
              <div className="p-8 md:p-10 overflow-y-auto custom-scrollbar flex-1">
                <form id="admin-form" onSubmit={handleSave} className="space-y-8">
                  {activeTab === 'leads' ? (
                    <div className="space-y-6">
                      <div>
                        <label className="block text-[11px] font-black uppercase text-slate-500 mb-3 ml-2 tracking-widest">Nome do Cliente</label>
                        <input name="client_name" defaultValue={editingItem?.client_name} required placeholder="Ex: João da Silva" className="w-full bg-slate-950 border border-white/10 rounded-2xl p-5 outline-none focus:border-amber-500/50 text-white transition-all shadow-inner font-bold" />
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-[11px] font-black uppercase text-slate-500 mb-3 ml-2 tracking-widest">WhatsApp</label>
                          <input name="whatsapp" defaultValue={editingItem?.whatsapp} required placeholder="(11) 99999-9999" className="w-full bg-slate-950 border border-white/10 rounded-2xl p-5 outline-none focus:border-amber-500/50 text-white transition-all shadow-inner font-bold" />
                        </div>
                        <div>
                          <label className="block text-[11px] font-black uppercase text-slate-500 mb-3 ml-2 tracking-widest">Status do Lead</label>
                          <select name="status" defaultValue={editingItem?.status || 'novo'} className="w-full bg-slate-950 border border-white/10 rounded-2xl p-5 outline-none focus:border-amber-500/50 text-white transition-all shadow-inner font-bold appearance-none">
                            <option value="novo">Novo</option>
                            <option value="atendido">Atendido</option>
                            <option value="agendado">Agendado</option>
                            <option value="cancelado">Cancelado</option>
                          </select>
                        </div>
                      </div>
                      <div>
                        <label className="block text-[11px] font-black uppercase text-slate-500 mb-3 ml-2 tracking-widest">Serviço Pretendido</label>
                        <input name="service_type" defaultValue={editingItem?.service_type} required placeholder="Ex: Montagem de Guarda-roupa" className="w-full bg-slate-950 border border-white/10 rounded-2xl p-5 outline-none focus:border-amber-500/50 text-white transition-all shadow-inner font-bold" />
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div>
                          <label className="block text-[11px] font-black uppercase text-slate-500 mb-3 ml-2 tracking-widest">CEP</label>
                          <input name="cep" defaultValue={editingItem?.cep} placeholder="00000-000" className="w-full bg-slate-950 border border-white/10 rounded-2xl p-5 outline-none focus:border-amber-500/50 text-white transition-all shadow-inner font-bold" />
                        </div>
                        <div className="md:col-span-2">
                          <label className="block text-[11px] font-black uppercase text-slate-500 mb-3 ml-2 tracking-widest">Endereço Completo</label>
                          <input name="full_address" defaultValue={editingItem?.full_address} placeholder="Rua, Número, Bairro - Cidade" className="w-full bg-slate-950 border border-white/10 rounded-2xl p-5 outline-none focus:border-amber-500/50 text-white transition-all shadow-inner font-bold" />
                        </div>
                      </div>
                      <div>
                        <label className="block text-[11px] font-black uppercase text-slate-500 mb-3 ml-2 tracking-widest">Link da Foto / Mídia</label>
                        <input name="photo_url" defaultValue={editingItem?.photo_url} placeholder="https://..." className="w-full bg-slate-950 border border-white/10 rounded-2xl p-5 outline-none focus:border-amber-500/50 text-white transition-all shadow-inner font-bold" />
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className="space-y-6">
                        <div>
                          <label className="block text-[11px] font-black uppercase text-slate-500 mb-3 ml-2 tracking-widest">Título Principal</label>
                          <input name="title" defaultValue={editingItem?.title} required placeholder="Ex: Montagem de Cozinha Planejada" className="w-full bg-slate-950 border border-white/10 rounded-2xl p-5 outline-none focus:border-amber-500/50 text-white transition-all shadow-inner text-lg font-bold" />
                        </div>
                        {activeTab === 'portfolio' && (
                          <div>
                            <label className="block text-[11px] font-black uppercase text-slate-500 mb-3 ml-2 tracking-widest">Ambiente / Categoria</label>
                            <input name="category" defaultValue={editingItem?.category} required placeholder="Ex: Dormitório, Escritório..." className="w-full bg-slate-950 border border-white/10 rounded-2xl p-5 outline-none focus:border-amber-500/50 text-white transition-all shadow-inner font-bold" />
                          </div>
                        )}
                      </div>
                      
                      {activeTab === 'services' ? (
                        <div>
                          <label className="block text-[11px] font-black uppercase text-slate-500 mb-3 ml-2 tracking-widest">Resumo do Serviço</label>
                          <textarea name="description" defaultValue={editingItem?.description} required rows={5} placeholder="Descreva os detalhes técnicos e diferenciais..." className="w-full bg-slate-950 border border-white/10 rounded-2xl p-5 outline-none focus:border-amber-500/50 text-white transition-all resize-none shadow-inner leading-relaxed" />
                        </div>
                      ) : (
                        <div>
                          <label className="block text-[11px] font-black uppercase text-slate-500 mb-3 ml-2 tracking-widest">Arquivo de Mídia</label>
                          <ImageUpload onUploadSuccess={(url) => setUploadedImageUrl(url)} defaultImageUrl={editingItem?.image_url} />
                        </div>
                      )}
                    </>
                  )}
                </form>
              </div>

              <div className="p-8 md:p-10 bg-slate-900 border-t border-white/5">
                <button 
                  form="admin-form"
                  type="submit" 
                  disabled={saving} 
                  className="w-full bg-amber-500 text-slate-950 py-6 rounded-3xl font-black uppercase text-sm tracking-[0.2em] flex items-center justify-center gap-4 shadow-[0_20px_50px_-10px_rgba(245,158,11,0.4)] active:scale-95 disabled:opacity-50 transition-all"
                >
                  {saving ? <Loader2 size={24} className="animate-spin" /> : <Save size={24} />} 
                  {saving ? 'Gravando...' : 'Confirmar Alterações'}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Toasts */}
      <AnimatePresence>
        {toast && (
          <motion.div {...({ initial: { opacity: 0, y: 50, scale: 0.9 }, animate: { opacity: 1, y: 0, scale: 1 }, exit: { opacity: 0, scale: 0.9 }, className: "fixed bottom-28 lg:bottom-12 right-6 left-6 md:left-auto md:w-96 z-[300]" } as any)}>
            <div className={`p-6 rounded-[2rem] border backdrop-blur-3xl shadow-2xl flex items-center gap-4 ${toast.type === 'success' ? 'bg-green-500/20 border-green-500/30' : 'bg-red-500/20 border-red-500/30'}`}>
               <div className={`p-2 rounded-xl ${toast.type === 'success' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                 {toast.type === 'success' ? <CheckCircle2 size={20} /> : <AlertCircle size={20} />}
               </div>
               <p className="text-[12px] font-black uppercase tracking-widest text-white flex-1">{toast.message}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const AlertCircle = ({ size = 20, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
  </svg>
);

export default AdminDashboard;
