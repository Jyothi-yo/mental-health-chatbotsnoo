
import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage, MentalAssessment, AppState, MentalCondition } from './types';
import { geminiService } from './services/geminiService';
import { Sidebar } from './components/Sidebar';
import { EmergencyModal } from './components/EmergencyModal';
import { BreathingModal } from './components/BreathingModal';
import { ConditionModal } from './components/ConditionModal';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>({
    messages: [
      {
        role: 'assistant',
        content: "Hello. I'm SerenityMind, your supportive mental health companion. How are you feeling today? I'm here to listen, and everything we talk about stays between us.",
        timestamp: Date.now()
      }
    ],
    lastAssessment: null,
    isLoading: false,
    isEmergencyModalOpen: false,
    isBreathingModalOpen: false,
    isConditionModalOpen: false,
    selectedCondition: null
  });

  const [input, setInput] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [state.messages, state.isLoading]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || state.isLoading) return;

    const userMsg: ChatMessage = {
      role: 'user',
      content: input,
      timestamp: Date.now()
    };

    const newMessages = [...state.messages, userMsg];
    setState(prev => ({ ...prev, messages: newMessages, isLoading: true }));
    setInput('');

    try {
      const assessment = await geminiService.analyzeMentalState(
        newMessages.map(m => ({ role: m.role, content: m.content }))
      );

      const botMsg: ChatMessage = {
        role: 'assistant',
        content: assessment.validation,
        assessment: assessment,
        timestamp: Date.now()
      };

      setState(prev => ({
        ...prev,
        messages: [...prev.messages, botMsg],
        lastAssessment: assessment,
        isLoading: false
      }));
    } catch (error) {
      console.error(error);
      setState(prev => ({ ...prev, isLoading: false }));
    }
  };

  const handleConditionClick = (condition: MentalCondition) => {
    setState(prev => ({
      ...prev,
      selectedCondition: condition,
      isConditionModalOpen: true
    }));
  };

  return (
    <div className="h-screen w-screen bg-[#F3F4F6] flex items-center justify-center font-sans">
      <div className="w-full h-full md:max-w-[1400px] md:max-h-[900px] bg-white md:rounded-[40px] shadow-2xl overflow-hidden flex flex-row">
        
        {/* Sidebar */}
        <Sidebar 
          assessment={state.lastAssessment} 
          onEmergencyClick={() => setState(p => ({...p, isEmergencyModalOpen: true}))} 
          onBreathingClick={() => setState(p => ({...p, isBreathingModalOpen: true}))}
          onConditionClick={handleConditionClick}
        />

        {/* Chat Area */}
        <div className="flex-1 flex flex-col bg-white">
          {/* Header */}
          <header className="px-8 py-5 border-b border-slate-50 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-10 h-10 bg-[#5D45DB] rounded-full flex items-center justify-center text-white text-xs font-bold">SM</div>
                <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-500 border-2 border-white rounded-full"></div>
              </div>
              <div>
                <h2 className="text-sm font-bold text-slate-800">Mental Wellness Companion</h2>
                <div className="flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></span>
                  <span className="text-[10px] font-bold text-emerald-500 uppercase tracking-widest">Listening Live</span>
                </div>
              </div>
            </div>
            <button 
              onClick={() => setState(prev => ({ 
                ...prev, 
                messages: [prev.messages[0]], 
                lastAssessment: null,
                selectedCondition: null
              }))}
              className="p-2 text-slate-300 hover:text-slate-500 transition-colors"
              title="Clear Chat"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/></svg>
            </button>
          </header>

          {/* Messages */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto px-8 py-6 space-y-6">
            {state.messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                {msg.role === 'user' ? (
                  <div className="flex flex-col items-end gap-1 max-w-[70%]">
                    <div className="bg-[#5D45DB] text-white px-6 py-4 rounded-[30px] rounded-tr-none shadow-sm">
                      <p className="text-sm leading-relaxed">{msg.content}</p>
                    </div>
                    <span className="text-[10px] font-bold text-slate-300 px-2 uppercase">
                      {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                ) : (
                  <div className="flex flex-col gap-2 max-w-[85%]">
                    <div className="bg-white border border-slate-100 p-6 rounded-[30px] rounded-tl-none shadow-sm space-y-4">
                      <p className="text-sm text-slate-700 leading-relaxed font-medium">
                        {msg.content}
                      </p>
                      
                      {msg.assessment && (
                        <div className="bg-white border border-slate-50 rounded-2xl p-5 space-y-4">
                          <div className="flex items-center justify-between border-b border-slate-50 pb-3">
                            <span className="text-[10px] font-bold text-slate-300 uppercase tracking-widest">Helpful Insight</span>
                            <span className={`text-[10px] font-bold px-3 py-1 rounded-full border ${
                              msg.assessment.percentage >= 60 ? 'bg-emerald-50 text-emerald-500 border-emerald-100' : 'bg-orange-50 text-orange-500 border-orange-100'
                            }`}>
                              {msg.assessment.percentage >= 80 ? 'Optimal' : msg.assessment.percentage >= 60 ? 'Healthy' : 'Moderate Risk'} ({msg.assessment.percentage}%)
                            </span>
                          </div>
                          
                          <div className="space-y-2">
                            <h4 className="text-[10px] font-bold text-[#5D45DB] uppercase tracking-widest">Simple steps for you:</h4>
                            <div className="bg-[#F9FAFB] p-4 rounded-xl border border-slate-50">
                              <p className="text-xs text-slate-600 leading-relaxed italic">
                                {msg.assessment.suggestions.join(" ")} {msg.assessment.reassurance}
                              </p>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                    <span className="text-[10px] font-bold text-slate-300 px-2 uppercase">
                      {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                )}
              </div>
            ))}
            {state.isLoading && (
              <div className="flex justify-start">
                <div className="bg-slate-50 px-6 py-4 rounded-full flex gap-1.5 items-center">
                  <div className="w-1.5 h-1.5 bg-[#5D45DB] rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                  <div className="w-1.5 h-1.5 bg-[#5D45DB] rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                  <div className="w-1.5 h-1.5 bg-[#5D45DB] rounded-full animate-bounce"></div>
                </div>
              </div>
            )}
          </div>

          {/* Input */}
          <div className="px-8 py-6 bg-white border-t border-slate-50">
            <form onSubmit={handleSubmit} className="relative flex items-center">
              <input 
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="What's on your mind?..."
                className="w-full bg-[#F3F4F6] border-none rounded-[30px] px-8 py-4 text-sm focus:ring-2 focus:ring-[#5D45DB]/20 focus:bg-white transition-all pr-16"
                disabled={state.isLoading}
              />
              <button 
                type="submit"
                disabled={state.isLoading || !input.trim()}
                className="absolute right-2 w-12 h-12 bg-indigo-50 text-[#5D45DB] rounded-full flex items-center justify-center hover:bg-[#5D45DB] hover:text-white transition-all disabled:opacity-30"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
                </svg>
              </button>
            </form>
            <div className="mt-4 flex justify-center items-center gap-4">
               <span className="text-[10px] font-bold text-slate-300 uppercase tracking-[0.2em]">Empathetic Support</span>
               <span className="w-1 h-1 bg-slate-200 rounded-full"></span>
               <span className="text-[10px] font-bold text-slate-300 uppercase tracking-[0.2em]">Health Priority</span>
            </div>
          </div>
        </div>
      </div>

      <EmergencyModal 
        isOpen={state.isEmergencyModalOpen} 
        onClose={() => setState(prev => ({ ...prev, isEmergencyModalOpen: false }))} 
      />
      <BreathingModal
        isOpen={state.isBreathingModalOpen}
        onClose={() => setState(prev => ({ ...prev, isBreathingModalOpen: false }))}
      />
      <ConditionModal
        isOpen={state.isConditionModalOpen}
        condition={state.selectedCondition}
        onClose={() => setState(prev => ({ ...prev, isConditionModalOpen: false, selectedCondition: null }))}
      />
    </div>
  );
};

export default App;
