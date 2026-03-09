
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { supabase } from '../lib/supabaseClient';
import { ChevronRight, ChevronLeft, Check, Loader2 } from 'lucide-react';

// Definição das perguntas do questionário
interface Question {
  key: string;
  label: string;
  type: 'text' | 'textarea' | 'multiselect' | 'number';
  placeholder?: string;
  options?: string[];
  required?: boolean;
}

const QUESTIONS: Question[] = [
  {
    key: 'professional_name',
    label: 'Qual é o seu nome profissional?',
    type: 'text',
    placeholder: 'Ex: João Silva - Montador Profissional',
    required: true,
  },
  {
    key: 'cities',
    label: 'Em quais cidades você atua?',
    type: 'textarea',
    placeholder: 'Ex: São Paulo, Guarulhos, Osasco',
    required: true,
  },
  {
    key: 'experience_years',
    label: 'Quantos anos de experiência você tem?',
    type: 'number',
    placeholder: 'Ex: 5',
    required: true,
  },
  {
    key: 'specialties',
    label: 'Quais são suas especialidades?',
    type: 'multiselect',
    options: [
      'Cozinhas Planejadas',
      'Guarda-roupas',
      'Estantes e Racks',
      'Móveis de Escritório',
      'Berços e Móveis Infantis',
      'Móveis sob Medida',
      'Reparos e Manutenção',
      'Outros',
    ],
    required: true,
  },
  {
    key: 'social_instagram',
    label: 'Link do seu Instagram (opcional)',
    type: 'text',
    placeholder: 'https://instagram.com/seu_perfil',
    required: false,
  },
  {
    key: 'social_facebook',
    label: 'Link do seu Facebook (opcional)',
    type: 'text',
    placeholder: 'https://facebook.com/seu_perfil',
    required: false,
  },
];

const SetupWizard: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [direction, setDirection] = useState(1); // 1 = forward, -1 = backward
  const [accessGranted, setAccessGranted] = useState(false);
  const [accessKey, setAccessKey] = useState('');

  // Access key simples (pode ser alterado conforme necessidade)
  const SETUP_ACCESS_KEY = 'setup2026';

  // Carregar respostas existentes do Supabase
  useEffect(() => {
    if (!accessGranted) return;
    
    const loadExistingAnswers = async () => {
      try {
        const { data, error } = await supabase
          .from('site_content')
          .select('key, value');

        if (error) {
          console.error('Erro ao carregar dados existentes:', error);
          setLoading(false);
          return;
        }

        if (data) {
          const existingAnswers: Record<string, string> = {};
          data.forEach((item) => {
            existingAnswers[item.key] = item.value || '';
          });

          setAnswers(existingAnswers);

          // Encontrar a primeira pergunta não respondida
          const firstUnanswered = QUESTIONS.findIndex(
            (q) => !existingAnswers[q.key] || existingAnswers[q.key].trim() === ''
          );

          if (firstUnanswered !== -1) {
            setCurrentStep(firstUnanswered);
          } else {
            // Todas as perguntas foram respondidas
            setCurrentStep(QUESTIONS.length - 1);
          }
        }

        setLoading(false);
      } catch (err) {
        console.error('Exceção ao carregar dados:', err);
        setLoading(false);
      }
    };

    loadExistingAnswers();
  }, [accessGranted]);

  // Salvar resposta no Supabase
  const saveAnswer = async (key: string, value: string) => {
    try {
      const { error } = await supabase
        .from('site_content')
        .upsert({ key, value }, { onConflict: 'key' });

      if (error) {
        console.error('Erro ao salvar resposta:', error);
        throw error;
      }
    } catch (err) {
      console.error('Exceção ao salvar:', err);
      throw err;
    }
  };

  // Validar acesso
  const handleAccessSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (accessKey === SETUP_ACCESS_KEY) {
      setAccessGranted(true);
    } else {
      alert('Chave de acesso inválida!');
    }
  };

  // Avançar para próxima pergunta
  const handleNext = async () => {
    const currentQuestion = QUESTIONS[currentStep];
    const currentAnswer = answers[currentQuestion.key] || '';

    // Validar resposta obrigatória
    if (currentQuestion.required && currentAnswer.trim() === '') {
      alert('Por favor, responda esta pergunta antes de continuar.');
      return;
    }

    setSaving(true);
    try {
      await saveAnswer(currentQuestion.key, currentAnswer);
      setDirection(1);
      
      if (currentStep < QUESTIONS.length - 1) {
        setCurrentStep(currentStep + 1);
      }
    } catch (err) {
      alert('Erro ao salvar resposta. Tente novamente.');
    } finally {
      setSaving(false);
    }
  };

  // Voltar para pergunta anterior
  const handlePrevious = () => {
    if (currentStep > 0) {
      setDirection(-1);
      setCurrentStep(currentStep - 1);
    }
  };

  // Atualizar resposta
  const handleAnswerChange = (key: string, value: string) => {
    setAnswers({ ...answers, [key]: value });
  };

  // Alternar seleção múltipla
  const toggleMultiSelect = (key: string, option: string) => {
    const current = answers[key] || '';
    const selected = current.split(',').map((s) => s.trim()).filter(Boolean);
    
    if (selected.includes(option)) {
      const updated = selected.filter((s) => s !== option);
      handleAnswerChange(key, updated.join(', '));
    } else {
      handleAnswerChange(key, [...selected, option].join(', '));
    }
  };

  // Renderizar campo de input baseado no tipo
  const renderInput = (question: Question) => {
    const value = answers[question.key] || '';

    switch (question.type) {
      case 'textarea':
        return (
          <textarea
            value={value}
            onChange={(e) => handleAnswerChange(question.key, e.target.value)}
            placeholder={question.placeholder}
            className="w-full px-6 py-4 bg-slate-800/50 border-2 border-amber-500/30 rounded-xl text-white text-lg placeholder-slate-500 focus:outline-none focus:border-amber-500 transition-colors resize-none"
            rows={4}
            autoFocus
          />
        );

      case 'number':
        return (
          <input
            type="number"
            value={value}
            onChange={(e) => handleAnswerChange(question.key, e.target.value)}
            placeholder={question.placeholder}
            className="w-full px-6 py-4 bg-slate-800/50 border-2 border-amber-500/30 rounded-xl text-white text-lg placeholder-slate-500 focus:outline-none focus:border-amber-500 transition-colors"
            autoFocus
          />
        );

      case 'multiselect':
        const selected = value.split(',').map((s) => s.trim()).filter(Boolean);
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {question.options?.map((option) => {
              const isSelected = selected.includes(option);
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => toggleMultiSelect(question.key, option)}
                  className={`px-6 py-4 rounded-xl border-2 transition-all text-left font-medium ${
                    isSelected
                      ? 'bg-amber-500 border-amber-500 text-slate-950'
                      : 'bg-slate-800/50 border-amber-500/30 text-white hover:border-amber-500/60'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-6 h-6 rounded-md border-2 flex items-center justify-center ${
                        isSelected ? 'bg-slate-950 border-slate-950' : 'border-amber-500/50'
                      }`}
                    >
                      {isSelected && <Check className="w-4 h-4 text-amber-500" />}
                    </div>
                    <span>{option}</span>
                  </div>
                </button>
              );
            })}
          </div>
        );

      default: // text
        return (
          <input
            type="text"
            value={value}
            onChange={(e) => handleAnswerChange(question.key, e.target.value)}
            placeholder={question.placeholder}
            className="w-full px-6 py-4 bg-slate-800/50 border-2 border-amber-500/30 rounded-xl text-white text-lg placeholder-slate-500 focus:outline-none focus:border-amber-500 transition-colors"
            autoFocus
          />
        );
    }
  };

  // Tela de acesso
  if (!accessGranted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center p-6">
        {/* FIX: Apply any cast to motion props to resolve environment-specific type mismatches */}
        <motion.div
          {...({ initial: { opacity: 0, scale: 0.9 }, animate: { opacity: 1, scale: 1 }, className: "bg-slate-900/50 backdrop-blur-xl border-2 border-amber-500/30 rounded-2xl p-8 max-w-md w-full" } as any)}
        >
          <h1 className="text-3xl font-black text-amber-500 mb-2">Setup Wizard</h1>
          <p className="text-slate-400 mb-6">
            Configure seu site profissional de forma rápida e intuitiva.
          </p>

          <form onSubmit={handleAccessSubmit}>
            <label className="block text-sm font-semibold text-slate-300 mb-2">
              Chave de Acesso
            </label>
            <input
              type="password"
              value={accessKey}
              onChange={(e) => setAccessKey(e.target.value)}
              placeholder="Digite a chave de acesso"
              className="w-full px-4 py-3 bg-slate-800/50 border-2 border-amber-500/30 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-amber-500 transition-colors mb-4"
              autoFocus
            />

            <button
              type="submit"
              className="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold py-3 rounded-xl transition-colors"
            >
              Acessar
            </button>
          </form>

          <p className="text-xs text-slate-500 mt-4 text-center">
            Dica: A chave padrão é <code className="bg-slate-800 px-2 py-1 rounded">setup2026</code>
          </p>
        </motion.div>
      </div>
    );
  }

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="w-12 h-12 text-amber-500 animate-spin" />
          <p className="text-slate-400 font-semibold">Carregando suas respostas...</p>
        </div>
      </div>
    );
  }

  const currentQuestion = QUESTIONS[currentStep];
  const progress = ((currentStep + 1) / QUESTIONS.length) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center p-6">
      <div className="max-w-3xl w-full">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-semibold text-slate-400">
              Pergunta {currentStep + 1} de {QUESTIONS.length}
            </span>
            <span className="text-sm font-semibold text-amber-500">{Math.round(progress)}%</span>
          </div>
          <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
            {/* FIX: Apply any cast to motion props to resolve environment-specific type mismatches */}
            <motion.div
              {...({ className: "h-full bg-gradient-to-r from-amber-500 to-amber-600", initial: { width: 0 }, animate: { width: `${progress}%` }, transition: { duration: 0.5, ease: 'easeOut' } } as any)}
            />
          </div>
        </div>

        {/* Question Card */}
        <AnimatePresence mode="wait">
          {/* FIX: Apply any cast to motion props to resolve environment-specific type mismatches */}
          <motion.div
            key={currentStep}
            {...({ initial: { opacity: 0, x: direction * 100 }, animate: { opacity: 1, x: 0 }, exit: { opacity: 0, x: direction * -100 }, transition: { duration: 0.3, ease: 'easeInOut' }, className: "bg-slate-900/50 backdrop-blur-xl border-2 border-amber-500/30 rounded-2xl p-8 md:p-12" } as any)}
          >
            <h2 className="text-2xl md:text-3xl font-black text-white mb-6">
              {currentQuestion.label}
            </h2>

            {renderInput(currentQuestion)}

            {!currentQuestion.required && (
              <p className="text-sm text-slate-500 mt-2">Campo opcional</p>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Navigation Buttons */}
        <div className="flex gap-4 mt-8">
          <button
            onClick={handlePrevious}
            disabled={currentStep === 0}
            className="flex items-center gap-2 px-6 py-3 bg-slate-800 hover:bg-slate-700 text-white font-semibold rounded-xl transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <ChevronLeft className="w-5 h-5" />
            Anterior
          </button>

          <button
            onClick={handleNext}
            disabled={saving}
            className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold rounded-xl transition-colors disabled:opacity-50"
          >
            {saving ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Salvando...
              </>
            ) : currentStep === QUESTIONS.length - 1 ? (
              <>
                <Check className="w-5 h-5" />
                Concluir
              </>
            ) : (
              <>
                Próximo
                <ChevronRight className="w-5 h-5" />
              </>
            )}
          </button>
        </div>

        {/* Completion Message */}
        {currentStep === QUESTIONS.length - 1 && answers[currentQuestion.key] && (
          /* FIX: Apply any cast to motion props to resolve environment-specific type mismatches, using JS comment outside JSX */
          <motion.div
            {...({ initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, className: "mt-8 p-6 bg-green-500/20 border-2 border-green-500/50 rounded-xl" } as any)}
          >
            <p className="text-green-400 font-semibold text-center">
              ✅ Parabéns! Você completou todas as perguntas. Suas respostas foram salvas com sucesso!
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default SetupWizard;
