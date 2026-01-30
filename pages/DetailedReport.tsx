
import React, { useState, useMemo, useEffect } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, 
  PieChart, Pie, Cell, LineChart, Line, AreaChart, Area 
} from 'recharts';
import { 
  GraduationCap, Briefcase, BookOpen, Award, BadgeCheck, Building2, FileSpreadsheet,
  ArrowRight, Filter, Calendar, Sparkles, Edit, Printer,
  BarChart3, PieChart as PieIcon, Activity, LayoutList, TrendingUp, RotateCcw
} from 'lucide-react';
import * as ReactRouterDOM from 'react-router-dom';
const { useNavigate } = ReactRouterDOM as any;
import { Project, Publication, HumanResource, Commercialization, AwardData, EnterpriseCoop } from '../types';

interface DetailedReportProps {
  projects: Project[];
  publications: Publication[];
  humanResources: HumanResource[];
  commercials: Commercialization[];
  awards: AwardData[];
  coops: EnterpriseCoop[];
}

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#06b6d4', '#64748b'];

const REPORT_TABS = [
  { id: 'pl01', name: 'Nhân lực KH&CN', icon: <GraduationCap size={20} />, color: 'blue' },
  { id: 'pl02', name: 'Thương mại hóa', icon: <Briefcase size={20} />, color: 'emerald' },
  { id: 'pl03', name: 'Công báo QT', icon: <BookOpen size={20} />, color: 'amber' },
  { id: 'pl04', name: 'Giải thưởng', icon: <Award size={20} />, color: 'purple' },
  { id: 'pl05', name: 'Bài báo ĐMST', icon: <BadgeCheck size={20} />, color: 'rose' },
  { id: 'pl06', name: 'Hợp tác DN', icon: <Building2 size={20} />, color: 'indigo' },
  { id: 'pl07', name: 'Đề tài NCKH', icon: <FileSpreadsheet size={20} />, color: 'slate' },
];

const DetailedReport: React.FC<DetailedReportProps> = ({
  projects, publications, humanResources, commercials, awards, coops
}) => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState(REPORT_TABS[0].id);
  
  const [chartTypes, setChartTypes] = useState<Record<string, string>>({
    pl01_degree: 'pie', pl01_unit: 'bar_h', pl01_field: 'bar_v',
    pl02_status: 'bar_v', pl02_growth: 'line',
    pl03_type: 'pie', pl03_journal: 'bar_h',
    pl04_unit: 'bar_v',
    pl05_type: 'pie', pl05_journal: 'bar_h', pl05_field: 'bar_v', pl05_trend: 'area',
    pl06_field: 'bar_v', pl06_unit: 'bar_h',
    pl07_budget: 'pie', pl07_status: 'bar_v', pl07_level_count: 'bar_v'
  });

  const toggleChartType = (id: string, type: string) => {
    setChartTypes(prev => ({ ...prev, [id]: type }));
  };

  const availableYears = useMemo(() => {
    const yearsSet = new Set<number>();
    projects.forEach(p => yearsSet.add(p.approvalYear));
    publications.forEach(p => yearsSet.add(p.year));
    commercials.forEach(c => yearsSet.add(Number(c.year)));
    coops.forEach(cp => yearsSet.add(Number(cp.year)));
    const sorted = Array.from(yearsSet).sort((a, b) => a - b);
    const min = sorted[0] || 2020;
    const max = sorted[sorted.length - 1] || 2025;
    const res = [];
    for (let i = min; i <= max; i++) res.push(i);
    return res;
  }, [projects, publications, commercials, coops]);

  const minYear = availableYears[0];
  const maxYear = availableYears[availableYears.length - 1];
  const [yearRange, setYearRange] = useState<[number, number]>([minYear, maxYear]);

  useEffect(() => {
    if (availableYears.length > 0) {
      setYearRange([minYear, maxYear]);
    }
  }, [minYear, maxYear, availableYears]);

  const filteredData = useMemo(() => {
    return {
      projects: projects.filter(p => p.approvalYear >= yearRange[0] && p.approvalYear <= yearRange[1]),
      publications: publications.filter(p => p.year >= yearRange[0] && p.year <= yearRange[1]),
      commercials: commercials.filter(c => Number(c.year) >= yearRange[0] && Number(c.year) <= yearRange[1]),
      awards: awards.filter(a => {
        const y = new Date(a.date).getFullYear();
        return y >= yearRange[0] && y <= yearRange[1];
      }),
      coops: coops.filter(c => Number(c.year) >= yearRange[0] && Number(c.year) <= yearRange[1]),
      humanResources
    };
  }, [projects, publications, commercials, awards, coops, humanResources, yearRange]);

  const countBy = (arr: any[], key: string) => {
    return arr.reduce((acc, curr) => {
      const val = curr[key] || 'Chưa xác định';
      acc[val] = (acc[val] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);
  };

  const getChartData = (counts: Record<string, number>) => {
    return Object.entries(counts).map(([name, value]) => ({ name, value }));
  };

  const ChartHeader = ({ title, id, options }: { title: string, id: string, options: { type: string, icon: React.ReactNode, label: string }[] }) => (
    <div className="flex justify-between items-center mb-6 no-print">
      <h3 className="text-lg font-black text-slate-800 tracking-tight">{title}</h3>
      <div className="flex bg-slate-100 p-1 rounded-xl">
        {options.map(opt => (
          <button
            key={opt.type}
            onClick={() => toggleChartType(id, opt.type)}
            className={`p-1.5 rounded-lg transition-all ${
              chartTypes[id] === opt.type ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-400 hover:text-slate-600'
            }`}
            title={opt.label}
          >
            {opt.icon}
          </button>
        ))}
      </div>
    </div>
  );

  const renderContent = () => {
    const { projects: fProjects, publications: fPubs, commercials: fComm, awards: fAwards, coops: fCoops, humanResources: fHR } = filteredData;

    switch (activeTab) {
      case 'pl01': {
        const degreeData = getChartData(countBy(fHR, 'degree'));
        const unitData = getChartData(countBy(fHR, 'unit'));
        const fieldData = getChartData(countBy(fHR, 'field'));
        return (
          <div className="space-y-8 animate-in fade-in duration-500">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm">
                <ChartHeader title="Cơ cấu Học vị" id="pl01_degree" options={[{type: 'pie', icon: <PieIcon size={16}/>, label: 'Tròn'}, {type: 'donut', icon: <div className="w-4 h-4 border-2 border-current rounded-full"/>, label: 'Nhẫn'}]} />
                <div className="h-72 w-full"><ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={degreeData} cx="50%" cy="50%" innerRadius={chartTypes.pl01_degree==='donut'?60:0} outerRadius={90} paddingAngle={5} dataKey="value" label>{degreeData.map((_,i)=><Cell key={`c-${i}`} fill={COLORS[i%COLORS.length]}/>)}</Pie><Tooltip/><Legend verticalAlign="bottom" height={36}/></PieChart></ResponsiveContainer></div>
              </div>
              <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm">
                <ChartHeader title="Nhân lực theo Đơn vị (Người)" id="pl01_unit" options={[{type: 'bar_h', icon: <LayoutList size={16} className="rotate-90"/>, label: 'Ngang'}, {type: 'bar_v', icon: <BarChart3 size={16}/>, label: 'Dọc'}]} />
                <div className="h-72 w-full"><ResponsiveContainer width="100%" height="100%"><BarChart data={unitData} layout={chartTypes.pl01_unit==='bar_h'?'vertical':'horizontal'}><CartesianGrid strokeDasharray="3 3"/><XAxis type={chartTypes.pl01_unit==='bar_h'?'number':'category'} dataKey={chartTypes.pl01_unit==='bar_v'?'name':undefined}/><YAxis type={chartTypes.pl01_unit==='bar_h'?'category':'number'} dataKey={chartTypes.pl01_unit==='bar_h'?'name':undefined} width={100} /><Tooltip/><Bar dataKey="value" name="Số người" fill="#3b82f6" radius={chartTypes.pl01_unit==='bar_h'?[0,10,10,0]:[10,10,0,0]}/></BarChart></ResponsiveContainer></div>
              </div>
            </div>
            <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm">
               <ChartHeader title="Phân bổ theo Lĩnh vực (Số người)" id="pl01_field" options={[{type: 'bar_v', icon: <BarChart3 size={16}/>, label: 'Cột'}, {type: 'pie', icon: <PieIcon size={16}/>, label: 'Tròn'}]} />
               <div className="h-80 w-full"><ResponsiveContainer width="100%" height="100%">{chartTypes.pl01_field==='bar_v'?(<BarChart data={fieldData}><CartesianGrid strokeDasharray="3 3" vertical={false}/><XAxis dataKey="name" tick={{fontSize: 10}}/><YAxis label={{ value: 'Người', angle: -90, position: 'insideLeft' }}/><Tooltip/><Bar dataKey="value" name="Số người" fill="#10b981" radius={[10,10,0,0]}/></BarChart>):(<PieChart><Pie data={fieldData} dataKey="value" label>{fieldData.map((_,i)=><Cell key={i} fill={COLORS[i%COLORS.length]}/>)}</Pie><Tooltip/><Legend/></PieChart>)}</ResponsiveContainer></div>
            </div>
          </div>
        );
      }
      case 'pl02': {
        const statusData = getChartData(countBy(fComm, 'status'));
        const yearGrowth = getChartData(countBy(fComm, 'year'));
        return (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-in fade-in duration-500">
            <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm">
              <ChartHeader title="Trạng thái CGCN (Nhiệm vụ)" id="pl02_status" options={[{type: 'bar_v', icon: <BarChart3 size={16}/>, label: 'Cột'}, {type: 'pie', icon: <PieIcon size={16}/>, label: 'Tròn'}]} />
              <div className="h-72 w-full"><ResponsiveContainer width="100%" height="100%">{chartTypes.pl02_status==='bar_v'?(<BarChart data={statusData}><CartesianGrid strokeDasharray="3 3"/><XAxis dataKey="name"/><YAxis/><Tooltip/><Bar dataKey="value" name="Số lượng" fill="#10b981" radius={[10,10,0,0]}/></BarChart>):(<PieChart><Pie data={statusData} dataKey="value" label>{statusData.map((_,i)=><Cell key={i} fill={COLORS[i%COLORS.length]}/>)}</Pie><Tooltip/><Legend/></PieChart>)}</ResponsiveContainer></div>
            </div>
            <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm">
              <ChartHeader title="Số lượng CGCN theo năm" id="pl02_growth" options={[{type: 'line', icon: <Activity size={16}/>, label: 'Đường'}, {type: 'area', icon: <TrendingUp size={16}/>, label: 'Miền'}]} />
              <div className="h-72 w-full"><ResponsiveContainer width="100%" height="100%">{chartTypes.pl02_growth==='line'?(<LineChart data={yearGrowth}><CartesianGrid strokeDasharray="3 3"/><XAxis dataKey="name"/><YAxis label={{ value: 'Nhiệm vụ', angle: -90, position: 'insideLeft' }}/><Tooltip/><Line type="monotone" dataKey="value" name="Số lượng" stroke="#10b981" strokeWidth={4}/></LineChart>):(<AreaChart data={yearGrowth}><defs><linearGradient id="cCGCN" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#10b981" stopOpacity={0.8}/><stop offset="95%" stopColor="#10b981" stopOpacity={0}/></linearGradient></defs><CartesianGrid strokeDasharray="3 3"/><XAxis dataKey="name"/><YAxis/><Tooltip/><Area type="monotone" dataKey="value" name="Số lượng" fill="url(#cCGCN)" stroke="#10b981" strokeWidth={3}/></AreaChart>)}</ResponsiveContainer></div>
            </div>
          </div>
        );
      }
      case 'pl03': {
        const intlPubs = fPubs.filter(p => p.type === 'ISI' || p.type === 'Scopus');
        const typeData = getChartData(countBy(intlPubs, 'type'));
        const topJournals = getChartData(countBy(intlPubs, 'journal')).sort((a: any, b: any) => (b.value as number) - (a.value as number)).slice(0, 5);
        return (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-in fade-in duration-500">
            <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm">
              <ChartHeader title="Phân loại ISI/Scopus (Bài)" id="pl03_type" options={[{type: 'pie', icon: <PieIcon size={16}/>, label: 'Tròn'}, {type: 'donut', icon: <div className="w-4 h-4 border-2 border-current rounded-full"/>, label: 'Nhẫn'}]} />
              <div className="h-72 w-full"><ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={typeData} cx="50%" cy="50%" innerRadius={chartTypes.pl03_type==='donut'?60:0} outerRadius={90} dataKey="value" label><Cell fill="#3b82f6"/><Cell fill="#f59e0b"/></Pie><Tooltip/><Legend/></PieChart></ResponsiveContainer></div>
            </div>
            <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm">
              <ChartHeader title="Top Tạp chí công bộ (Bài)" id="pl03_journal" options={[{type: 'bar_h', icon: <LayoutList size={16} className="rotate-90"/>, label: 'Ngang'}, {type: 'bar_v', icon: <BarChart3 size={16}/>, label: 'Dọc'}]} />
              <div className="h-72 w-full"><ResponsiveContainer width="100%" height="100%"><BarChart data={topJournals} layout={chartTypes.pl03_journal==='bar_h'?'vertical':'horizontal'}><CartesianGrid strokeDasharray="3 3"/><XAxis type={chartTypes.pl03_journal==='bar_h'?'number':'category'} dataKey={chartTypes.pl03_journal==='bar_v'?'name':undefined}/><YAxis type={chartTypes.pl03_journal==='bar_h'?'category':'number'} dataKey={chartTypes.pl03_journal==='bar_h'?'name':undefined} width={120}/><Tooltip/><Bar dataKey="value" name="Số bài" fill="#3b82f6" radius={chartTypes.pl03_journal==='bar_h'?[0,10,10,0]:[10,10,0,0]}/></BarChart></ResponsiveContainer></div>
            </div>
          </div>
        );
      }
      case 'pl04': {
        const unitAwards = getChartData(countBy(fAwards, 'unit'));
        return (
          <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm animate-in fade-in duration-500">
            <ChartHeader title="Số lượng Giải thưởng theo Đơn vị" id="pl04_unit" options={[{type: 'bar_v', icon: <BarChart3 size={16}/>, label: 'Cột'}, {type: 'pie', icon: <PieIcon size={16}/>, label: 'Tròn'}]} />
            <div className="h-80 w-full"><ResponsiveContainer width="100%" height="100%">{chartTypes.pl04_unit==='bar_v'?(<BarChart data={unitAwards}><CartesianGrid strokeDasharray="3 3"/><XAxis dataKey="name"/><YAxis label={{ value: 'Giải thưởng', angle: -90, position: 'insideLeft' }}/><Tooltip/><Bar dataKey="value" name="Số lượng" fill="#8b5cf6" radius={[10,10,0,0]}/></BarChart>):(<PieChart><Pie data={unitAwards} dataKey="value" label>{unitAwards.map((_,i)=><Cell key={i} fill={COLORS[i%COLORS.length]}/>)}</Pie><Tooltip/><Legend/></PieChart>)}</ResponsiveContainer></div>
          </div>
        );
      }
      case 'pl05': {
        const innoPubs = fPubs.filter(p => p.type !== 'ISI' && p.type !== 'Scopus');
        const typeInno = getChartData(countBy(innoPubs, 'type'));
        const fieldInno = getChartData(countBy(innoPubs, 'field'));
        const yearTrend = getChartData(countBy(innoPubs, 'year'));
        const topJournals = getChartData(countBy(innoPubs, 'journal')).sort((a: any, b: any) => (b.value as number) - (a.value as number)).slice(0, 5);
        return (
          <div className="space-y-8 animate-in fade-in duration-500">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm">
                <ChartHeader title="Phân loại Bài báo ĐMST (%)" id="pl05_type" options={[{type: 'pie', icon: <PieIcon size={16}/>, label: 'Tròn'}, {type: 'donut', icon: <div className="w-4 h-4 border-2 border-current rounded-full"/>, label: 'Nhẫn'}]} />
                <div className="h-72 w-full"><ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={typeInno} cx="50%" cy="50%" innerRadius={chartTypes.pl05_type==='donut'?60:0} outerRadius={90} dataKey="value" label>{typeInno.map((_,i)=><Cell key={i} fill={COLORS[i%COLORS.length]}/>)}</Pie><Tooltip/><Legend/></PieChart></ResponsiveContainer></div>
              </div>
              <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm">
                <ChartHeader title="Top Tạp chí ĐMST (Số bài)" id="pl05_journal" options={[{type: 'bar_h', icon: <LayoutList size={16} className="rotate-90"/>, label: 'Ngang'}, {type: 'bar_v', icon: <BarChart3 size={16}/>, label: 'Dọc'}]} />
                <div className="h-72 w-full"><ResponsiveContainer width="100%" height="100%"><BarChart data={topJournals} layout={chartTypes.pl05_journal==='bar_h'?'vertical':'horizontal'}><CartesianGrid strokeDasharray="3 3"/><XAxis type={chartTypes.pl05_journal==='bar_h'?'number':'category'} dataKey={chartTypes.pl05_journal==='bar_v'?'name':undefined}/><YAxis type={chartTypes.pl05_journal==='bar_h'?'category':'number'} dataKey={chartTypes.pl05_journal==='bar_h'?'name':undefined} width={120}/><Tooltip/><Bar dataKey="value" name="Số bài" fill="#ec4899" barSize={30}/></BarChart></ResponsiveContainer></div>
              </div>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm">
                <ChartHeader title="Lĩnh vực nghiên cứu ĐMST" id="pl05_field" options={[{type: 'bar_v', icon: <BarChart3 size={16}/>, label: 'Cột'}, {type: 'pie', icon: <PieIcon size={16}/>, label: 'Tròn'}]} />
                <div className="h-72 w-full"><ResponsiveContainer width="100%" height="100%">{chartTypes.pl05_field==='bar_v'?(<BarChart data={fieldInno}><CartesianGrid strokeDasharray="3 3"/><XAxis dataKey="name"/><YAxis/><Tooltip/><Bar dataKey="value" name="Số bài" fill="#6366f1"/></BarChart>):(<PieChart><Pie data={fieldInno} dataKey="value" label>{fieldInno.map((_,i)=><Cell key={i} fill={COLORS[i%COLORS.length]}/>)}</Pie><Tooltip/><Legend/></PieChart>)}</ResponsiveContainer></div>
              </div>
              <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm">
                <ChartHeader title="Xu hướng Công bố theo Năm" id="pl05_trend" options={[{type: 'area', icon: <TrendingUp size={16}/>, label: 'Miền'}, {type: 'line', icon: <Activity size={16}/>, label: 'Đường'}]} />
                <div className="h-72 w-full"><ResponsiveContainer width="100%" height="100%">{chartTypes.pl05_trend==='area'?(<AreaChart data={yearTrend}><defs><linearGradient id="cPubInno" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#ec4899" stopOpacity={0.8}/><stop offset="95%" stopColor="#ec4899" stopOpacity={0}/></linearGradient></defs><CartesianGrid strokeDasharray="3 3"/><XAxis dataKey="name"/><YAxis/><Tooltip/><Area type="monotone" dataKey="value" name="Số bài" fill="url(#cPubInno)" stroke="#ec4899" strokeWidth={3}/></AreaChart>):(<LineChart data={yearTrend}><CartesianGrid strokeDasharray="3 3"/><XAxis dataKey="name"/><YAxis/><Tooltip/><Line type="monotone" dataKey="value" name="Số bài" stroke="#ec4899" strokeWidth={4}/></LineChart>)}</ResponsiveContainer></div>
              </div>
            </div>
          </div>
        );
      }
      case 'pl06': {
        const fieldCoop = getChartData(countBy(fCoops, 'field'));
        const unitCoop = getChartData(countBy(fCoops, 'unit'));
        return (
          <div className="space-y-8 animate-in fade-in duration-500">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm">
                <ChartHeader title="Hợp tác theo Lĩnh vực (Thỏa thuận)" id="pl06_field" options={[{type: 'bar_v', icon: <BarChart3 size={16}/>, label: 'Cột'}, {type: 'pie', icon: <PieIcon size={16}/>, label: 'Tròn'}]} />
                <div className="h-72 w-full"><ResponsiveContainer width="100%" height="100%">{chartTypes.pl06_field==='bar_v'?(<BarChart data={fieldCoop}><CartesianGrid strokeDasharray="3 3"/><XAxis dataKey="name"/><YAxis/><Tooltip/><Bar dataKey="value" name="Số lượng" fill="#6366f1" radius={[10,10,0,0]}/></BarChart>):(<PieChart><Pie data={fieldCoop} dataKey="value" label>{fieldCoop.map((_,i)=><Cell key={i} fill={COLORS[i%COLORS.length]}/>)}</Pie><Tooltip/><Legend/></PieChart>)}</ResponsiveContainer></div>
              </div>
              <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm flex flex-col items-center justify-center text-center">
                <div className="p-6 bg-indigo-50 text-indigo-600 rounded-full mb-4"><Building2 size={64} /></div>
                <h3 className="text-5xl font-black text-indigo-600 tracking-tighter">{fCoops.length}</h3>
                <p className="text-slate-400 font-black uppercase text-[10px] tracking-widest mt-2">Tổng thỏa thuận hợp tác doanh nghiệp</p>
              </div>
            </div>
            <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm">
              <ChartHeader title="Hợp tác theo Đơn vị chủ trì" id="pl06_unit" options={[{type: 'bar_h', icon: <LayoutList size={16} className="rotate-90"/>, label: 'Ngang'}, {type: 'bar_v', icon: <BarChart3 size={16}/>, label: 'Dọc'}]} />
              <div className="h-80 w-full"><ResponsiveContainer width="100%" height="100%"><BarChart data={unitCoop} layout={chartTypes.pl06_unit==='bar_h'?'vertical':'horizontal'}><CartesianGrid strokeDasharray="3 3"/><XAxis type={chartTypes.pl06_unit==='bar_h'?'number':'category'} dataKey={chartTypes.pl06_unit==='bar_v'?'name':undefined}/><YAxis type={chartTypes.pl06_unit==='bar_h'?'category':'number'} dataKey={chartTypes.pl06_unit==='bar_h'?'name':undefined} width={150}/><Tooltip/><Bar dataKey="value" name="Số lượng" fill="#4f46e5" radius={chartTypes.pl06_unit==='bar_h'?[0,10,10,0]:[10,10,0,0]}/></BarChart></ResponsiveContainer></div>
            </div>
          </div>
        );
      }
      case 'pl07': {
        const levelBudget = fProjects.reduce((acc, p) => { acc[p.level] = (acc[p.level] || 0) + (p.budget || 0); return acc; }, {} as Record<string, number>);
        const budgetData = Object.entries(levelBudget).map(([name, value]) => ({ name, value: Math.round((value as number) / 1000000) }));
        const levelCounts = getChartData(countBy(fProjects, 'level'));
        const statusData = getChartData(countBy(fProjects, 'status'));
        
        return (
          <div className="space-y-8 animate-in fade-in duration-500">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm">
                <ChartHeader 
                  title="Số lượng đề tài các cấp (Nhiệm vụ)" 
                  id="pl07_level_count" 
                  options={[
                    {type: 'bar_v', icon: <BarChart3 size={16}/>, label: 'Cột'},
                    {type: 'pie', icon: <PieIcon size={16}/>, label: 'Tròn'}
                  ]} 
                />
                <div className="h-72 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    {chartTypes.pl07_level_count === 'bar_v' ? (
                      <BarChart data={levelCounts}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                        <XAxis dataKey="name" tick={{fontSize: 10, fontWeight: 'bold'}} />
                        <YAxis label={{ value: 'Số lượng', angle: -90, position: 'insideLeft' }} />
                        <Tooltip />
                        <Bar dataKey="value" name="Số lượng" fill="#3b82f6" radius={[10, 10, 0, 0]} barSize={40} />
                      </BarChart>
                    ) : (
                      <PieChart>
                        <Pie data={levelCounts} dataKey="value" outerRadius={90} label>
                          {levelCounts.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                        </Pie>
                        <Tooltip />
                        <Legend verticalAlign="bottom" height={36}/>
                      </PieChart>
                    )}
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm">
                <ChartHeader title="Tổng kinh phí theo Cấp (Tr. VNĐ)" id="pl07_budget" options={[{type: 'pie', icon: <PieIcon size={16}/>, label: 'Tròn'}, {type: 'donut', icon: <div className="w-4 h-4 border-2 border-current rounded-full"/>, label: 'Nhẫn'}]} />
                <div className="h-72 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie data={budgetData} cx="50%" cy="50%" innerRadius={chartTypes.pl07_budget==='donut'?60:0} outerRadius={90} dataKey="value" label>
                        {budgetData.map((_,i)=><Cell key={i} fill={COLORS[i%COLORS.length]}/>)}
                      </Pie>
                      <Tooltip formatter={(value: number) => `${value.toLocaleString()} Tr. VNĐ`}/>
                      <Legend verticalAlign="bottom" height={36}/>
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm">
              <ChartHeader title="Trạng thái thực hiện Đề tài" id="pl07_status" options={[{type: 'bar_v', icon: <BarChart3 size={16}/>, label: 'Cột'}, {type: 'pie', icon: <PieIcon size={16}/>, label: 'Tròn'}]} />
              <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  {chartTypes.pl07_status==='bar_v'?(
                    <BarChart data={statusData}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                      <XAxis dataKey="name" tick={{fontSize: 10, fontWeight: 'bold'}} />
                      <YAxis label={{ value: 'Số lượng', angle: -90, position: 'insideLeft' }}/>
                      <Tooltip/>
                      <Bar dataKey="value" name="Số lượng" fill="#64748b" radius={[10,10,0,0]} barSize={40} />
                    </BarChart>
                  ) : (
                    <PieChart>
                      <Pie data={statusData} dataKey="value" label outerRadius={100}>
                        {statusData.map((_,i)=><Cell key={i} fill={COLORS[i%COLORS.length]}/>)}
                      </Pie>
                      <Tooltip/>
                      <Legend verticalAlign="bottom" height={36}/>
                    </PieChart>
                  )}
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        );
      }
      default: return null;
    }
  };

  return (
    <div className="space-y-8 pb-10 print-full-width">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 text-indigo-600 font-black uppercase text-[10px] tracking-[0.2em] mb-1">
             <Sparkles size={14} /> Dữ liệu chi tiết từng chỉ số
          </div>
          <h1 className="text-4xl font-black text-slate-800 tracking-tight">Báo cáo Phân tích</h1>
          <p className="text-slate-500 font-medium mt-1 italic">Đã lọc: {yearRange[0]} - {yearRange[1]}</p>
        </div>
        <div className="flex gap-2 no-print">
           <button className="flex items-center gap-2 bg-white text-slate-600 px-5 py-2.5 rounded-2xl font-black text-sm border border-slate-200 shadow-sm">
             <Calendar size={18} /> {new Date().toLocaleDateString('vi-VN', { month: '2-digit', year: 'numeric' })}
           </button>
           <button onClick={() => window.print()} className="flex items-center gap-2 bg-indigo-600 text-white px-5 py-2.5 rounded-2xl font-black text-sm shadow-lg shadow-indigo-100">
             <Printer size={18} /> Xuất Báo cáo
           </button>
        </div>
      </div>

      {/* STICKY FILTER BAR FOR DETAILED REPORT - Adjusted top-[137px] */}
      <div className="bg-white/95 backdrop-blur-md border border-slate-200 rounded-3xl p-5 shadow-xl flex flex-col md:flex-row items-center gap-8 sticky top-[137px] z-30 no-print transition-all">
        <div className="flex items-center gap-3 min-w-[140px]">
          <div className="w-10 h-10 bg-indigo-600 text-white rounded-xl flex items-center justify-center shadow-lg"><Filter size={18} /></div>
          <span className="text-xs font-black text-slate-700 uppercase tracking-widest">Bộ lọc năm</span>
        </div>
        <div className="flex-grow w-full flex items-center gap-6">
          <span className="text-xs font-black text-slate-400">{minYear}</span>
          <div className="flex-grow relative h-8 flex flex-col justify-center">
            <div className="relative h-1.5 bg-slate-100 rounded-full">
                {/* Year Dots - pointer-events-none to prevent blocking range inputs */}
                {availableYears.map((y, idx) => (
                  <div 
                    key={y} 
                    className={`absolute w-1.5 h-1.5 rounded-full top-1/2 -translate-y-1/2 pointer-events-none z-10 ${
                      y >= yearRange[0] && y <= yearRange[1] ? 'bg-indigo-500' : 'bg-slate-200'
                    }`}
                    style={{ left: `${(idx / (availableYears.length - 1)) * 100}%` }}
                  />
                ))}

                <div 
                  className="absolute h-full bg-indigo-500 rounded-full z-20 pointer-events-none" 
                  style={{ 
                    left: `${((yearRange[0] - minYear) / (maxYear - minYear || 1)) * 100}%`, 
                    right: `${100 - ((yearRange[1] - minYear) / (maxYear - minYear || 1)) * 100}%` 
                  }} 
                />
                <input type="range" min={minYear} max={maxYear} value={yearRange[0]} onChange={(e) => setYearRange([Math.min(Number(e.target.value), yearRange[1]), yearRange[1]])} className="absolute w-full top-0 h-1.5 appearance-none bg-transparent pointer-events-none z-40 [&::-webkit-slider-thumb]:pointer-events-auto [&::-moz-range-thumb]:pointer-events-auto cursor-pointer" />
                <input type="range" min={minYear} max={maxYear} value={yearRange[1]} onChange={(e) => setYearRange([yearRange[0], Math.max(Number(e.target.value), yearRange[0])])} className="absolute w-full top-0 h-1.5 appearance-none bg-transparent pointer-events-none z-50 [&::-webkit-slider-thumb]:pointer-events-auto [&::-moz-range-thumb]:pointer-events-auto cursor-pointer" />
            </div>
            {/* Year Labels Below */}
            <div className="flex justify-between mt-4 pointer-events-none">
               {availableYears.map(y => (
                 <span key={y} className={`text-[8px] font-black tracking-tighter transition-colors ${y >= yearRange[0] && y <= yearRange[1] ? 'text-indigo-600' : 'text-slate-300'}`}>
                   {y}
                 </span>
               ))}
            </div>
          </div>
          <span className="text-xs font-black text-slate-400">{maxYear}</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="bg-indigo-50 border border-indigo-100 px-4 py-2 rounded-2xl text-xs font-black text-indigo-700 shadow-sm min-w-[100px] text-center">{yearRange[0]} - {yearRange[1]}</div>
          <button onClick={() => setYearRange([minYear, maxYear])} className="p-2 text-slate-400 hover:text-indigo-600 transition-colors" title="Khôi phục bộ lọc">
            <RotateCcw size={16} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4 no-print">
        {REPORT_TABS.map((tab) => (
          <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={`flex flex-col items-center justify-center p-6 rounded-[2rem] border transition-all ${ activeTab === tab.id ? `bg-white border-indigo-200 shadow-xl ring-2 ring-indigo-500` : 'bg-white border-slate-100 hover:border-slate-200' }`}><div className={`p-3 rounded-2xl mb-3 ${ activeTab === tab.id ? `bg-indigo-600 text-white` : 'bg-slate-50 text-slate-400' }`}>{tab.icon}</div><span className={`text-[10px] font-black uppercase text-center leading-tight tracking-wider ${ activeTab === tab.id ? `text-indigo-600` : 'text-slate-400' }`}>{tab.name}</span></button>
        ))}
      </div>

      <div className="min-h-[400px]">{renderContent()}</div>

      <div className="pt-12 pb-6 flex justify-center no-print">
        <button onClick={() => navigate('/reporting', { state: { activeTab } })} className="flex items-center gap-3 bg-indigo-600 text-white px-8 py-4 rounded-2xl font-black text-sm shadow-xl shadow-indigo-100 hover:-translate-y-1 transition-all"><Edit size={18} />Chỉnh sửa dữ liệu báo cáo ngay<ArrowRight size={18} /></button>
      </div>
    </div>
  );
};

export default DetailedReport;
