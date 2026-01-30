
import React, { useMemo, useState, useEffect } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, 
  AreaChart, Area, LineChart, Line, PieChart, Pie, Cell 
} from 'recharts';
import { 
  FileText, Award, CalendarDays, BookText, Sparkles, Filter, 
  DollarSign, TrendingUp, RotateCcw, BarChart3, Activity, PieChart as PieIcon 
} from 'lucide-react';
import StatCard from '../components/StatCard';
import { Project, ProjectLevel, ProjectStatus, Publication } from '../types';

interface DashboardProps {
  projects: Project[];
  publications: Publication[];
  humanResources: any[];
  commercials: any[];
  awards: any[];
  coops: any[];
}

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'];

const Dashboard: React.FC<DashboardProps> = ({ projects, publications }) => {
  const availableYears = useMemo(() => {
    const yearsSet = new Set<number>();
    const currentYear = new Date().getFullYear();
    yearsSet.add(currentYear);
    projects.forEach(p => yearsSet.add(p.approvalYear));
    publications.forEach(p => yearsSet.add(p.year));
    const sorted = Array.from(yearsSet).sort((a, b) => a - b);
    const min = sorted[0] || 2020;
    const max = sorted[sorted.length - 1] || 2025;
    const continuousYears = [];
    for (let y = min; y <= max; y++) continuousYears.push(y);
    return continuousYears;
  }, [projects, publications]);

  const minYear = availableYears[0];
  const maxYear = availableYears[availableYears.length - 1];
  const [yearRange, setYearRange] = useState<[number, number]>([minYear, maxYear]);
  
  const [chartTypes, setChartTypes] = useState({
    pubTrend: 'bar',
    projTrend: 'area',
    levelDist: 'pie',
    statusDist: 'bar'
  });

  useEffect(() => {
    setYearRange([minYear, maxYear]);
  }, [minYear, maxYear]);

  const stats = useMemo(() => {
    const filteredProjects = projects.filter(p => p.approvalYear >= yearRange[0] && p.approvalYear <= yearRange[1]);
    const filteredPubs = publications.filter(p => p.year >= yearRange[0] && p.year <= yearRange[1]);

    const yearDataMap: Record<number, any> = {};
    for (let y = yearRange[0]; y <= yearRange[1]; y++) {
      yearDataMap[y] = { year: y, approved: 0, isi: 0, scopus: 0, university: 0 };
    }

    filteredProjects.forEach(p => { 
      if (yearDataMap[p.approvalYear]) {
        yearDataMap[p.approvalYear].approved += 1;
        if (p.level === ProjectLevel.UNIVERSITY) yearDataMap[p.approvalYear].university += 1;
      }
    });

    filteredPubs.forEach(p => { 
      if (yearDataMap[p.year]) {
        if (p.type === 'ISI') yearDataMap[p.year].isi += 1;
        if (p.type === 'Scopus') yearDataMap[p.year].scopus += 1;
      }
    });

    const levelCounts: Record<string, number> = {};
    filteredProjects.forEach(p => { levelCounts[p.level] = (levelCounts[p.level] || 0) + 1; });
    const levelData = Object.entries(levelCounts).map(([name, value]) => ({ name, value }));

    const statusCounts: Record<string, number> = {};
    filteredProjects.forEach(p => { statusCounts[p.status] = (statusCounts[p.status] || 0) + 1; });
    const statusData = Object.entries(statusCounts).map(([name, value]) => ({ name, value }));
    
    const completed = filteredProjects.filter(p => p.status === ProjectStatus.COMPLETED);
    const onTime = completed.filter(p => p.isCompletedOnTime).length;
    
    return {
      totalProj: filteredProjects.length,
      totalPubs: filteredPubs.length,
      onTimeRatio: completed.length > 0 ? ((onTime / completed.length) * 100).toFixed(1) : 0,
      yearData: Object.values(yearDataMap).sort((a, b) => a.year - b.year),
      levelData,
      statusData,
      transferRevenue: filteredProjects.reduce((acc, p) => acc + (p.transferRevenue || 0), 0)
    };
  }, [projects, publications, yearRange]);

  const ChartHeader = ({ title, type, onToggle, icons }: any) => (
    <div className="flex items-center justify-between mb-6">
      <h3 className="text-lg font-black text-slate-800 tracking-tight">{title}</h3>
      <div className="flex bg-slate-100 p-1 rounded-xl">
        {icons.map((item: any) => (
          <button 
            key={item.id}
            onClick={() => onToggle(item.id)}
            className={`p-1.5 rounded-lg transition-all ${type === item.id ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
          >
            {item.icon}
          </button>
        ))}
      </div>
    </div>
  );

  return (
    <div className="space-y-8 pb-20 animate-in fade-in duration-500">
      <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 text-blue-600 font-black uppercase text-[10px] tracking-[0.2em] mb-1">
            <Sparkles size={14} /> Hệ thống quản trị tập trung
          </div>
          <h1 className="text-4xl font-black text-slate-800 tracking-tight">Tổng quan Hệ thống</h1>
          <p className="text-slate-500 font-medium mt-1 italic">Đã lọc dữ liệu từ năm {yearRange[0]} đến {yearRange[1]}</p>
        </div>
      </div>

      {/* STICKY FILTER BAR - MATCHING DETAILED REPORT STYLE EXACTLY */}
      <div className="bg-white/95 backdrop-blur-md border border-slate-200 rounded-3xl p-5 shadow-xl flex flex-col md:flex-row items-center gap-8 sticky top-[137px] z-30 no-print transition-all">
        <div className="flex items-center gap-3 min-w-[140px]">
          <div className="w-10 h-10 bg-blue-600 text-white rounded-xl flex items-center justify-center shadow-lg"><Filter size={18} /></div>
          <span className="text-xs font-black text-slate-700 uppercase tracking-widest">Bộ lọc năm</span>
        </div>
        
        <div className="flex-grow w-full flex items-center gap-6">
          <span className="text-xs font-black text-slate-400">{minYear}</span>
          <div className="flex-grow relative h-8 flex flex-col justify-center">
            <div className="relative h-1.5 bg-slate-100 rounded-full">
                {/* Year Dots */}
                {availableYears.map((y, idx) => (
                  <div 
                    key={y} 
                    className={`absolute w-1.5 h-1.5 rounded-full top-1/2 -translate-y-1/2 pointer-events-none z-10 ${
                      y >= yearRange[0] && y <= yearRange[1] ? 'bg-blue-600' : 'bg-slate-200'
                    }`}
                    style={{ left: `${(idx / (availableYears.length - 1)) * 100}%` }}
                  />
                ))}

                <div 
                  className="absolute h-full bg-blue-600 rounded-full z-20 pointer-events-none" 
                  style={{ 
                    left: `${((yearRange[0] - minYear) / (maxYear - minYear || 1)) * 100}%`, 
                    right: `${100 - ((yearRange[1] - minYear) / (maxYear - minYear || 1)) * 100}%` 
                  }} 
                />
                
                {/* RANGE INPUTS */}
                <input 
                  type="range" 
                  min={minYear} 
                  max={maxYear} 
                  step="1" 
                  value={yearRange[0]} 
                  onChange={(e) => setYearRange([Math.min(Number(e.target.value), yearRange[1]), yearRange[1]])} 
                  className="absolute w-full top-0 h-1.5 appearance-none bg-transparent pointer-events-none z-40 [&::-webkit-slider-thumb]:pointer-events-auto cursor-pointer" 
                />
                <input 
                  type="range" 
                  min={minYear} 
                  max={maxYear} 
                  step="1" 
                  value={yearRange[1]} 
                  onChange={(e) => setYearRange([yearRange[0], Math.max(Number(e.target.value), yearRange[0])])} 
                  className="absolute w-full top-0 h-1.5 appearance-none bg-transparent pointer-events-none z-50 [&::-webkit-slider-thumb]:pointer-events-auto cursor-pointer" 
                />
            </div>
            
            <div className="flex justify-between mt-4 pointer-events-none">
              {availableYears.map(y => (
                <span key={y} className={`text-[8px] font-black tracking-tighter transition-colors ${y >= yearRange[0] && y <= yearRange[1] ? 'text-blue-600' : 'text-slate-300'}`}>
                  {y}
                </span>
              ))}
            </div>
          </div>
          <span className="text-xs font-black text-slate-400">{maxYear}</span>
        </div>

        <div className="flex items-center gap-2">
          <div className="bg-blue-50 border border-blue-100 px-4 py-2 rounded-2xl text-xs font-black text-blue-700 shadow-sm min-w-[100px] text-center">
            {yearRange[0]} - {yearRange[1]}
          </div>
          <button onClick={() => setYearRange([minYear, maxYear])} className="p-2 text-slate-400 hover:text-blue-600 transition-colors" title="Khôi phục bộ lọc">
            <RotateCcw size={16} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard label="Tổng đề tài" value={stats.totalProj} icon={<FileText size={20} />} trend={{ value: 5, isUp: true }} />
        <StatCard label="Công báo QT" value={stats.totalPubs} icon={<BookText size={20} />} trend={{ value: 12, isUp: true }} />
        <StatCard label="Đúng hạn" value={stats.onTimeRatio} suffix="%" icon={<Award size={20} />} />
        <StatCard label="Doanh thu" value={(stats.transferRevenue/1000000).toFixed(0)} suffix="Tr" icon={<DollarSign size={20} />} trend={{ value: 8, isUp: true }} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* CHART 1: INTERNATIONAL PUBLICATIONS (ISI/Scopus) */}
        <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
          <ChartHeader 
            title="Công bố Quốc tế theo Năm" 
            type={chartTypes.pubTrend} 
            onToggle={(id: any) => setChartTypes({...chartTypes, pubTrend: id})}
            icons={[{id: 'bar', icon: <BarChart3 size={16} title="Biểu đồ cột"/>}, {id: 'line', icon: <Activity size={16} title="Biểu đồ đường"/>}]}
          />
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              {chartTypes.pubTrend === 'bar' ? (
                <BarChart data={stats.yearData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="year" tick={{fontSize: 11, fontWeight: 'bold'}} />
                  <YAxis tick={{fontSize: 11, fontWeight: 'bold'}} />
                  <Tooltip />
                  <Legend verticalAlign="bottom" height={36}/>
                  <Bar dataKey="isi" name="ISI" fill="#3b82f6" radius={[6, 6, 0, 0]} barSize={30} />
                  <Bar dataKey="scopus" name="Scopus" fill="#10b981" radius={[6, 6, 0, 0]} barSize={30} />
                </BarChart>
              ) : (
                <LineChart data={stats.yearData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="year" tick={{fontSize: 11, fontWeight: 'bold'}} />
                  <YAxis tick={{fontSize: 11, fontWeight: 'bold'}} />
                  <Tooltip />
                  <Legend verticalAlign="bottom" height={36}/>
                  <Line type="monotone" dataKey="isi" name="ISI" stroke="#3b82f6" strokeWidth={3} dot={{r: 4}} />
                  <Line type="monotone" dataKey="scopus" name="Scopus" stroke="#10b981" strokeWidth={3} dot={{r: 4}} />
                </LineChart>
              )}
            </ResponsiveContainer>
          </div>
        </div>

        {/* CHART 2: UNIVERSITY PROJECTS TREND */}
        <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
          <ChartHeader 
            title="Nhiệm vụ KH&CN cấp Cơ sở" 
            type={chartTypes.projTrend} 
            onToggle={(id: any) => setChartTypes({...chartTypes, projTrend: id})}
            icons={[{id: 'area', icon: <TrendingUp size={16} title="Biểu đồ miền"/>}, {id: 'bar', icon: <BarChart3 size={16} title="Biểu đồ cột"/>}]}
          />
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              {chartTypes.projTrend === 'area' ? (
                <AreaChart data={stats.yearData}>
                  <defs>
                    <linearGradient id="colorUni" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="year" tick={{fontSize: 11, fontWeight: 'bold'}} />
                  <YAxis tick={{fontSize: 11, fontWeight: 'bold'}} />
                  <Tooltip />
                  <Area type="monotone" dataKey="university" name="Số nhiệm vụ" stroke="#8b5cf6" fill="url(#colorUni)" strokeWidth={3} />
                </AreaChart>
              ) : (
                <BarChart data={stats.yearData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="year" tick={{fontSize: 11, fontWeight: 'bold'}} />
                  <YAxis tick={{fontSize: 11, fontWeight: 'bold'}} />
                  <Tooltip />
                  <Bar dataKey="university" name="Số nhiệm vụ" fill="#8b5cf6" radius={[6, 6, 0, 0]} barSize={40} />
                </BarChart>
              )}
            </ResponsiveContainer>
          </div>
        </div>

        {/* CHART 3: PROJECT LEVEL DISTRIBUTION */}
        <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
          <ChartHeader 
            title="Phân bổ Đề tài theo Cấp" 
            type={chartTypes.levelDist} 
            onToggle={(id: any) => setChartTypes({...chartTypes, levelDist: id})}
            icons={[{id: 'pie', icon: <PieIcon size={16} title="Biểu đồ tròn"/>}, {id: 'bar', icon: <BarChart3 size={16} title="Biểu đồ cột"/>}]}
          />
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              {chartTypes.levelDist === 'pie' ? (
                <PieChart>
                  <Pie data={stats.levelData} dataKey="value" cx="50%" cy="50%" outerRadius={80} label>
                    {stats.levelData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                  </Pie>
                  <Tooltip />
                  <Legend verticalAlign="bottom" />
                </PieChart>
              ) : (
                <BarChart data={stats.levelData} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                  <XAxis type="number" hide />
                  <YAxis dataKey="name" type="category" width={100} tick={{fontSize: 10, fontWeight: 'bold'}} />
                  <Tooltip />
                  <Bar dataKey="value" name="Số lượng" fill="#3b82f6" radius={[0, 6, 6, 0]} barSize={30} />
                </BarChart>
              )}
            </ResponsiveContainer>
          </div>
        </div>

        {/* CHART 4: PROJECT STATUS DISTRIBUTION */}
        <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
          <ChartHeader 
            title="Tình trạng Thực hiện" 
            type={chartTypes.statusDist} 
            onToggle={(id: any) => setChartTypes({...chartTypes, statusDist: id})}
            icons={[{id: 'bar', icon: <BarChart3 size={16} title="Biểu đồ cột"/>}, {id: 'pie', icon: <PieIcon size={16} title="Biểu đồ tròn"/>}]}
          />
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              {chartTypes.statusDist === 'bar' ? (
                <BarChart data={stats.statusData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="name" tick={{fontSize: 10, fontWeight: 'bold'}} />
                  <YAxis tick={{fontSize: 10, fontWeight: 'bold'}} />
                  <Tooltip />
                  <Bar dataKey="value" name="Số lượng" fill="#ef4444" radius={[6, 6, 0, 0]} barSize={40} />
                </BarChart>
              ) : (
                <PieChart>
                  <Pie data={stats.statusData} dataKey="value" cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={5} label>
                    {stats.statusData.map((_, i) => <Cell key={i} fill={COLORS[(i+2) % COLORS.length]} />)}
                  </Pie>
                  <Tooltip />
                  <Legend verticalAlign="bottom" />
                </PieChart>
              )}
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
