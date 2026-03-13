import { supabase } from './supabaseClient';
import { WHATSAPP_PHONE_E164 } from './contact';

interface LeadData {
  name: string;
  service: string;
  whatsapp: string;
  cep: string;
  address: string;
  photo_url?: string;
}

export const trackAndRedirect = async (data: LeadData, customMessage?: string) => {
  const phone = WHATSAPP_PHONE_E164;

  const defaultMessage = `🛠️ *PEDIDO DE ORÇAMENTO*

👤 *Cliente:* ${data.name}
📱 *WhatsApp:* ${data.whatsapp}
📍 *Localização:* ${data.address}
${data.cep ? `📬 *CEP:* ${data.cep}\n` : ''}
📝 *Detalhes:* 
${data.service}

${data.photo_url ? `📸 *Foto:* ${data.photo_url}\n` : ''}
---
_Solicitado via Carlos Montagem_`;

  const finalMessage = customMessage || defaultMessage;

  try {
    // Persistência do lead no banco de dados para gestão no AdminDashboard
    await supabase.from('leads').insert([
      {
        client_name: data.name,
        whatsapp: data.whatsapp,
        service_type: data.service,
        cep: data.cep,
        full_address: data.address,
        photo_url: data.photo_url || null,
        status: 'novo'
      }
    ]);
  } catch (error) {
    console.error('Erro ao salvar lead:', error);
  } finally {
    // Redirecionamento seguro utilizando encodeURIComponent
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(finalMessage)}`;
    window.location.assign(url);
  }
};