
import React from 'react';
import { MentalAssessment, MentalCondition } from '../types';
import { Gauge } from './Gauge';
import { MENTAL_CONDITIONS } from '../constants';

interface SidebarProps {
  assessment: MentalAssessment | null;
  onEmergencyClick: () => void;
  onBreathingClick: () => void;
  onConditionClick: (condition: MentalCondition) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ assessment, onEmergencyClick, onBreathingClick, onConditionClick }) => {
  return (
    <div className="w-80 bg-[#F9FAFB] border-r border-slate-100 flex flex-col h-full overflow-y-auto p-6 hidden md:flex">
      {/* Brand */}
      <div className="flex items-center gap-3 mb-10">
        <div className="w-10 h-10 bg-[#5D45DB] rounded-2xl flex items-center justify-center text-white shadow-lg shadow-indigo-100">
          <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12,2L4.5,20.29L5.21,21L12,18L18.79,21L19.5,20.29L12,2Z" />
          </svg>
        </div>
        <div>
          <h1 className="text-lg font-bold text-slate-800 leading-none">SerenityMind</h1>
          <span className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Always Here</span>
        </div>
      </div>

      {/* Assessment */}
      <div className="mb-10">
        <h2 className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-4">Current Assessment</h2>
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-50 flex flex-col items-center justify-center min-h-[180px] transition-all">
          {assessment ? (
            <Gauge percentage={assessment.percentage} label={assessment.label || 'Moderate Level'} />
          ) : (
            <div className="text-center py-4">
              <div className="w-12 h-12 bg-slate-50 rounded-full mx-auto mb-3 flex items-center justify-center text-slate-300">
                 <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/></svg>
              </div>
              <p className="text-xs text-slate-400 font-semibold px-4 leading-relaxed tracking-tight">Share your feelings to generate an assessment</p>
            </div>
          )}
        </div>
      </div>

      {/* Health Resources */}
      <div className="mb-10">
        <h2 className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-4">Health Resources</h2>
        <div className="space-y-3">
          <ResourceCard 
            icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/></svg>}
            title="Nearby Counselor"
            subtitle="Professional Consultation"
            href="https://www.google.com/maps/search/mental+health+counselor+near+me"
            primary
          />
          <ResourceCard 
            icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>}
            title="Crisis Lifeline"
            subtitle="Call or Text 988"
            onClick={onEmergencyClick}
          />
          <ResourceCard 
            icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/></svg>}
            title="Safe Breathing"
            subtitle="4-7-8 Technique"
            onClick={onBreathingClick}
          />
        </div>
      </div>

      {/* Common Conditions Section */}
      <div className="flex-1">
        <h2 className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-4">Common Conditions</h2>
        <div className="grid grid-cols-2 gap-3">
          {MENTAL_CONDITIONS.map((condition) => (
            <button
              key={condition.id}
              onClick={() => onConditionClick(condition)}
              className="bg-white border border-slate-50 p-4 rounded-2xl text-left shadow-sm hover:border-indigo-100 hover:shadow-indigo-50/40 transition-all flex flex-col gap-2 group"
            >
              <span className="text-xs font-bold text-slate-700 group-hover:text-indigo-600 transition-colors">{condition.title}</span>
              <span className="text-[9px] text-slate-400 line-clamp-2 leading-tight">Learn about symptoms & coping</span>
            </button>
          ))}
        </div>
      </div>

      {/* Info Box */}
      <div className="mt-6 bg-[#EEF2FF] rounded-2xl p-4 border border-indigo-50">
        <div className="flex gap-2 text-[#5D45DB]">
          <svg className="w-5 h-5 shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd"/></svg>
          <p className="text-[11px] font-semibold leading-relaxed">
            Your health matters. If you have any difficulties, please consult a nearby counselor or a medical professional.
          </p>
        </div>
      </div>
    </div>
  );
};

interface ResourceCardProps {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  primary?: boolean;
  onClick?: () => void;
  href?: string;
}

const ResourceCard: React.FC<ResourceCardProps> = ({ icon, title, subtitle, primary, onClick, href }) => {
  const content = (
    <>
      <div className={`p-2 rounded-xl ${primary ? 'bg-white/20' : 'bg-slate-50 text-slate-400'}`}>
        {icon}
      </div>
      <div>
        <h3 className="text-xs font-bold leading-tight tracking-tight">{title}</h3>
        <p className={`text-[10px] font-medium ${primary ? 'text-indigo-100' : 'text-slate-400'}`}>{subtitle}</p>
      </div>
    </>
  );

  const className = `w-full flex items-center gap-4 p-4 rounded-2xl text-left transition-all hover:scale-[1.02] active:scale-[0.98] ${
    primary 
    ? 'bg-[#5D45DB] text-white shadow-lg shadow-indigo-100' 
    : 'bg-white border border-slate-50 text-slate-700 shadow-sm'
  }`;

  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
        {content}
      </a>
    );
  }

  return (
    <button onClick={onClick} className={className}>
      {content}
    </button>
  );
};
