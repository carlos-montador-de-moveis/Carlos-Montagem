export async function generateWhatsAppMessage(leadData: any): Promise<string | null> {
    const apiKey = import.meta.env.VITE_OPENROUTER_API_KEY;

    if (!apiKey) {
        console.warn('VITE_OPENROUTER_API_KEY not found in environment variables.');
        return null;
    }

    try {
        const promptUser = `
Serviço: ${leadData.service_type === 'microondas' ? 'Conserto de Micro-ondas' : 'Montagem de Móveis'}
Resumo do problema: ${leadData.lead_summary || 'Não informado'}
Local: ${leadData.city_or_neighborhood || 'Não informado'}
Nome: ${leadData.contact_name || 'Não informado'}
WhatsApp do cliente: ${leadData.whatsapp_number || 'Não informado'}
${leadData.photo_url ? `Mídia: ${leadData.photo_url}` : ''}
${leadData.mw_red_flag ? 'PRIORIDADE DE SEGURANÇA: O micro-ondas apresenta sinais de risco (faíscas, barulho estranho ou cheiro de queimado).' : ''}
`.trim();

        const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${apiKey}`,
                'Content-Type': 'application/json',
                'X-OpenRouter-Title': 'Carlos Montagem Chatbot',
            },
            body: JSON.stringify({
                model: 'meta-llama/llama-3.1-8b-instruct',
                messages: [
                    {
                        role: 'system',
                        content: 'Você é um assistente de vendas brasileiro. Gere uma mensagem curta e profissional de WhatsApp para um cliente que solicitou orçamento. Use os dados fornecidos. Retorne APENAS o texto da mensagem.'
                    },
                    {
                        role: 'user',
                        content: promptUser
                    }
                ],
                temperature: 0.3,
            })
        });

        const responseSize = await response.text();
        let data;
        try {
            data = JSON.parse(responseSize);
        } catch (e) {
            console.error('Failed to parse OpenRouter response:', responseSize);
            throw new Error(`OpenRouter API error: ${response.status} ${response.statusText}`);
        }

        if (!response.ok) {
            console.error('OpenRouter Error Body:', data);
            throw new Error(`OpenRouter API error: ${data?.error?.message || response.statusText}`);
        }

        const generatedMessage = data.choices[0]?.message?.content?.trim();
        return generatedMessage || null;
    } catch (error) {
        console.error('Error generating AI message:', error);
        return null;
    }
}
