
import React, { useState, useEffect } from 'react';

interface BreathingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type Phase = 'Inhale' | 'Hold' | 'Exhale';

export const BreathingModal: React.FC<BreathingModalProps> = ({ isOpen, onClose }) => {
  const [phase, setPhase] = useState<Phase>('Inhale');
  const [counter, setCounter] = useState(4);

  useEffect(() => {
    if (!isOpen) return;

    const timer = setInterval(() => {
      setCounter((prev) => {
        if (prev <= 1) {
          if (phase === 'Inhale') {
            setPhase('Hold');
            return 7;
          } else if (phase === 'Hold') {
            setPhase('Exhale');
            return 8;
          } else {
            setPhase('Inhale');
            return 4;
          }
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isOpen, phase]);

  if (!isOpen) return null;

  const getScale = () => {
    if (phase === 'Inhale') return 'scale-150';
    if (phase === 'Hold') return 'scale-150';
    return 'scale-100';
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#5D45DB]/20 backdrop-blur-md">
      <div className="bg-white rounded-[40px] shadow-2xl max-w-md w-full overflow-hidden p-10 flex flex-col items-center text-center animate-in fade-in zoom-in duration-300">
        <h2 className="text-2xl font-bold text-slate-800 font-quicksand mb-2">4-7-8 Breathing</h2>
        <p className="text-slate-400 text-sm mb-12">Calm your nervous system and reduce anxiety.</p>

        <div className="relative flex items-center justify-center h-48 w-48 mb-12">
          <div className={`absolute inset-0 bg-[#5D45DB]/10 rounded-full transition-transform duration-[4000ms] ease-in-out ${getScale()}`}></div>
          <div className={`absolute inset-4 bg-[#5D45DB]/20 rounded-full transition-transform duration-[4000ms] ease-in-out ${getScale()}`}></div>
          <div className="relative z-10 flex flex-col items-center">
            <span className="text-4xl font-bold text-[#5D45DB]">{counter}</span>
            <span className="text-xs font-bold text-[#5D45DB] uppercase tracking-widest mt-1">{phase}</span>
          </div>
        </div>

        <div className="w-full space-y-4">
            <div className="flex justify-between text-[10px] font-bold text-slate-300 uppercase tracking-widest px-4">
                <span className={phase === 'Inhale' ? 'text-[#5D45DB]' : ''}>In (4s)</span>
                <span className={phase === 'Hold' ? 'text-[#5D45DB]' : ''}>Hold (7s)</span>
                <span className={phase === 'Exhale' ? 'text-[#5D45DB]' : ''}>Out (8s)</span>
            </div>
            <button 
                onClick={onClose}
                className="w-full bg-[#5D45DB] text-white py-4 rounded-2xl font-bold hover:bg-[#4a36b5] transition-all shadow-lg shadow-indigo-100"
            >
                Close Exercise
            </button>
        </div>
      </div>
    </div>
  );
};
