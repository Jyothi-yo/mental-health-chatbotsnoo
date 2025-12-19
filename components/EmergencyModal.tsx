
import React from 'react';
import { HELPLINES } from '../constants';

interface EmergencyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const EmergencyModal: React.FC<EmergencyModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full overflow-hidden animate-in fade-in zoom-in duration-200">
        <div className="bg-red-500 p-6 text-white">
          <h2 className="text-2xl font-bold font-quicksand">Emergency Support Resources</h2>
          <p className="mt-2 text-red-100">If you are in immediate danger, please call your local emergency services (like 911) right away.</p>
        </div>
        
        <div className="p-6">
          <div className="space-y-4 max-h-[60vh] overflow-y-auto">
            {HELPLINES.map((line, idx) => (
              <div key={idx} className="border-b border-gray-100 pb-4 last:border-0">
                <div className="flex justify-between items-center">
                  <div>
                    <span className="text-sm font-semibold text-gray-400 uppercase tracking-wider">{line.country}</span>
                    <h3 className="text-lg font-bold text-gray-800">{line.name}</h3>
                  </div>
                  {line.phone ? (
                    <a href={`tel:${line.phone}`} className="bg-red-100 text-red-600 px-4 py-2 rounded-full font-bold hover:bg-red-200 transition-colors">
                      Call {line.phone}
                    </a>
                  ) : line.link ? (
                    <a href={line.link} target="_blank" rel="noopener noreferrer" className="bg-blue-100 text-blue-600 px-4 py-2 rounded-full font-bold hover:bg-blue-200 transition-colors">
                      Visit Website
                    </a>
                  ) : null}
                </div>
              </div>
            ))}
          </div>
          
          <button 
            onClick={onClose}
            className="w-full mt-6 bg-gray-100 text-gray-700 py-3 rounded-xl font-bold hover:bg-gray-200 transition-colors"
          >
            I understand, take me back
          </button>
        </div>
      </div>
    </div>
  );
};
