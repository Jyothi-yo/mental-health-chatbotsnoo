
import React from 'react';
import { MentalCondition } from '../types';

interface ConditionModalProps {
  condition: MentalCondition | null;
  isOpen: boolean;
  onClose: () => void;
}

export const ConditionModal: React.FC<ConditionModalProps> = ({ condition, isOpen, onClose }) => {
  if (!isOpen || !condition) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
      <div className="bg-white rounded-[40px] shadow-2xl max-w-lg w-full overflow-hidden animate-in fade-in zoom-in duration-200">
        <div className="bg-indigo-600 p-8 text-white relative">
          <button 
            onClick={onClose}
            className="absolute top-6 right-6 text-white/60 hover:text-white transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"/></svg>
          </button>
          <h2 className="text-2xl font-bold font-quicksand">{condition.title}</h2>
          <p className="mt-2 text-indigo-100 text-sm leading-relaxed">{condition.description}</p>
        </div>
        
        <div className="p-8 space-y-6 max-h-[60vh] overflow-y-auto">
          <div>
            <h3 className="text-xs font-extrabold text-slate-400 uppercase tracking-widest mb-3">Common Symptoms</h3>
            <ul className="grid grid-cols-1 gap-2">
              {condition.symptoms.map((s, i) => (
                <li key={i} className="flex items-center gap-3 text-sm text-slate-600 bg-slate-50 p-3 rounded-xl border border-slate-100">
                  <div className="w-1.5 h-1.5 rounded-full bg-indigo-400"></div>
                  {s}
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h3 className="text-xs font-extrabold text-slate-400 uppercase tracking-widest mb-3">Coping Strategies</h3>
            <div className="space-y-2">
              {condition.coping.map((c, i) => (
                <div key={i} className="flex items-center gap-3 text-sm text-slate-700 font-medium">
                  <svg className="w-5 h-5 text-emerald-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"/></svg>
                  {c}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="p-6 border-t border-slate-50">
          <button 
            onClick={onClose}
            className="w-full bg-slate-100 text-slate-700 py-4 rounded-2xl font-bold hover:bg-slate-200 transition-colors"
          >
            Close Information
          </button>
        </div>
      </div>
    </div>
  );
};
