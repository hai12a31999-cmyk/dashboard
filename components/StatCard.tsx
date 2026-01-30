
import React from 'react';

interface StatCardProps {
  label: string;
  value: string | number;
  suffix?: string;
  trend?: {
    value: number;
    isUp: boolean;
  };
  icon?: React.ReactNode;
}

const StatCard: React.FC<StatCardProps> = ({ label, value, suffix, trend, icon }) => {
  return (
    <div className="group relative bg-white p-6 rounded-3xl border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-blue-50/50 rounded-full group-hover:scale-150 transition-transform duration-500 opacity-50"></div>
      
      <div className="relative z-10 flex items-start justify-between">
        <div className="space-y-3">
          <div className="p-2.5 bg-slate-50 text-slate-400 group-hover:bg-blue-600 group-hover:text-white rounded-2xl transition-colors duration-300 w-fit shadow-inner">
            {icon}
          </div>
          <div>
            <p className="text-[11px] font-black text-slate-400 uppercase tracking-widest mb-1">{label}</p>
            <h3 className="text-3xl font-black text-slate-800 tracking-tight">
              {value}
              {suffix && <span className="text-sm font-bold text-slate-400 ml-1">{suffix}</span>}
            </h3>
          </div>
          
          {trend ? (
            <p className={`text-[10px] font-black uppercase flex items-center gap-1.5 px-2 py-1 rounded-full w-fit ${trend.isUp ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}`}>
              <span className="text-sm">{trend.isUp ? '↑' : '↓'}</span>
              {Math.abs(trend.value)}% so với năm trước
            </p>
          ) : (
            <div className="h-5"></div>
          )}
        </div>
      </div>
    </div>
  );
};

export default StatCard;
