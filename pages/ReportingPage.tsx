
import React, { useState, useRef, useEffect } from 'react';
import { Upload, Plus, Edit, Trash2, ArrowLeft, FileSpreadsheet, Briefcase, Award, BookOpen, GraduationCap, Building2, BadgeCheck, FileDown, Search as SearchIcon } from 'lucide-react';
import * as ReactRouterDOM from 'react-router-dom';
import * as XLSX from 'xlsx';
const { useNavigate, useLocation } = ReactRouterDOM as any;
import { Project, Publication, HumanResource, Commercialization, AwardData, EnterpriseCoop } from '../types';

interface ReportingPageProps {
  projects: Project[];
  publications: Publication[];
  humanResources: HumanResource[];
  commercials: Commercialization[];
  awards: AwardData[];
  coops: EnterpriseCoop[];
  onDelete: (category: string, id: string) => void;
  onImport: (category: string, data: any[]) => void;
  addNotification: (message: string, type: any) => void;
}

interface ReportCategory {
  id: string;
  code: string;
  name: string;
  frequency: 'Hàng tháng' | 'Hàng tuần';
  icon: React.ReactNode;
  color: string;
}

const REPORT_CATEGORIES: ReportCategory[] = [
  { id: 'pl01', code: 'PL01', name: 'Nhân lực KH&CN', frequency: 'Hàng tháng', icon: <GraduationCap size={20} />, color: 'blue' },
  { id: 'pl02', code: 'PL02', name: 'Thương mại hóa', frequency: 'Hàng tháng', icon: <Briefcase size={20} />, color: 'emerald' },
  { id: 'pl03', code: 'PL03', name: 'Công báo Scopus/ISI', frequency: 'Hàng tuần', icon: <BookOpen size={20} />, color: 'amber' },
  { id: 'pl04', code: 'PL04', name: 'Giải thưởng KH&CN', frequency: 'Hàng tháng', icon: <Award size={20} />, color: 'purple' },
  { id: 'pl05', code: 'PL05', name: 'Bài báo ĐMST', frequency: 'Hàng tuần', icon: <BadgeCheck size={20} />, color: 'rose' },
  { id: 'pl06', code: 'PL06', name: 'Hợp tác Doanh nghiệp', frequency: 'Hàng tháng', icon: <Building2 size={20} />, color: 'indigo' },
  { id: 'pl07', code: 'PL07', name: 'Đề tài NCKH', frequency: 'Hàng tháng', icon: <FileSpreadsheet size={20} />, color: 'slate' },
];

const removeAccents = (str: string) => {
  return str.normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd').replace(/Đ/g, 'D')
    .toLowerCase();
};

const ReportingPage: React.FC<ReportingPageProps> = ({ 
  projects, publications, humanResources, commercials, awards, coops, onDelete, onImport, addNotification
}) => {
  const navigate = useNavigate();
  const location = useLocation();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [dataSearchTerm, setDataSearchTerm] = useState('');
  
  const [activeCategory, setActiveCategory] = useState<ReportCategory>(() => {
    const passedState = location.state as { activeTab?: string };
    if (passedState?.activeTab) {
      const found = REPORT_CATEGORIES.find(c => c.id === passedState.activeTab);
      if (found) return found;
    }
    return REPORT_CATEGORIES[6];
  });

  const getHeaderMapping = (catId: string): Record<string, string> => {
    switch(catId) {
      case 'pl01': return { 'Họ tên': 'name', 'Ngày sinh': 'dob', 'Học vị': 'degree', 'Lĩnh vực': 'field', 'Đơn vị': 'unit' };
      case 'pl02': return { 'Tên công trình': 'title', 'Tác giả': 'author', 'Đơn vị': 'unit', 'Doanh nghiệp': 'enterprise', 'Năm': 'year', 'Trạng thái': 'status' };
      case 'pl03':
      case 'pl05': return { 'Tên bài báo': 'title', 'Tạp chí': 'journal', 'Loại': 'type', 'Năm': 'year', 'Tác giả': 'authors', 'DOI': 'doi', 'Lĩnh vực': 'field' };
      case 'pl04': return { 'Tên công trình': 'title', 'Tác giả': 'author', 'Đơn vị': 'unit', 'Tên giải thưởng': 'awardName', 'Ngày đạt giải': 'date' };
      case 'pl06': return { 'Doanh nghiệp': 'enterpriseName', 'Lĩnh vực': 'field', 'Đơn vị': 'unit', 'Năm': 'year', 'Sản phẩm': 'product', 'Ghi chú': 'note' };
      case 'pl07': return { 'Mã số': 'code', 'Tên đề tài': 'title', 'Chủ nhiệm': 'piName', 'Cấp': 'level', 'Năm phê duyệt': 'approvalYear', 'Trạng thái': 'status', 'Kinh phí': 'budget' };
      default: return {};
    }
  };

  const handleFileImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (evt) => {
      try {
        const bstr = evt.target?.result;
        const wb = XLSX.read(bstr, { type: 'binary' });
        const wsname = wb.SheetNames[0];
        const ws = wb.Sheets[wsname];
        const rawData = XLSX.utils.sheet_to_json(ws);
        
        const mapping = getHeaderMapping(activeCategory.id);
        
        const formattedData = rawData.map((row: any) => {
          const newObj: any = { id: Math.random().toString(36).substr(2, 9) };
          Object.keys(row).forEach(vnHeader => {
            const enKey = mapping[vnHeader.trim()];
            if (enKey) {
              newObj[enKey] = row[vnHeader];
            }
          });
          return newObj;
        });

        if (formattedData.length === 0) {
          addNotification("File không có dữ liệu hợp lệ", "error");
          return;
        }

        onImport(activeCategory.id, formattedData);
        if (fileInputRef.current) fileInputRef.current.value = '';
      } catch (error) {
        addNotification("Lỗi định dạng file Excel", "error");
      }
    };
    reader.readAsBinaryString(file);
  };

  const downloadTemplate = () => {
    try {
      let aoa = [];
      let fileName = `Mau_Bao_Cao_${activeCategory.code}.xlsx`;

      switch(activeCategory.id) {
        case 'pl01': 
          aoa = [
            ['Họ tên', 'Ngày sinh', 'Học vị', 'Lĩnh vực', 'Đơn vị'],
            ['Nguyễn Văn A', '1985-05-20', 'Giáo sư', 'Y sinh học', 'Khoa Y']
          ]; 
          break;
        case 'pl02': 
          aoa = [
            ['Tên công trình', 'Tác giả', 'Đơn vị', 'Doanh nghiệp', 'Năm', 'Trạng thái'],
            ['Phần mềm AI chẩn đoán bệnh phổi', 'Nguyễn Văn A', 'Khoa Y', 'VinBrain', 2023, 'Đã chuyển giao']
          ]; 
          break;
        case 'pl03': 
        case 'pl05': 
          aoa = [
            ['Tên bài báo', 'Tạp chí', 'Loại', 'Năm', 'Tác giả', 'DOI', 'Lĩnh vực'],
            ['Deep Learning for Medical Imaging', 'IEEE TMI', 'ISI', 2023, 'Nguyen Van A, Smith J.', '10.1109/TMI.2023.1', 'Y sinh học']
          ]; 
          break;
        case 'pl04': 
          aoa = [
            ['Tên công trình', 'Tác giả', 'Đơn vị', 'Tên giải thưởng', 'Ngày đạt giải'],
            ['Hệ thống hỗ trợ phẫu thuật robot', 'Nhóm nghiên cứu Ngoại khoa', 'Khoa Y', 'Giải thưởng Sáng tạo TP.HCM', '2023-05-15']
          ]; 
          break;
        case 'pl06': 
          aoa = [
            ['Doanh nghiệp', 'Lĩnh vực', 'Đơn vị', 'Năm', 'Sản phẩm', 'Ghi chú'],
            ['Pfizer Vietnam', 'Thử nghiệm lâm sàng', 'Bệnh viện ĐHYD', 2023, 'Thuốc điều trị tiểu đường', 'Hợp tác 5 năm']
          ]; 
          break;
        case 'pl07': 
          aoa = [
            ['Mã số', 'Tên đề tài', 'Chủ nhiệm', 'Cấp', 'Năm phê duyệt', 'Trạng thái', 'Kinh phí'],
            ['QG.2023.01', 'Nghiên cứu ứng dụng AI', 'Nguyễn Văn A', 'Quốc gia', 2023, 'Đang thực hiện', 1500000000]
          ]; 
          break;
      }

      const wb = XLSX.utils.book_new();
      const ws = XLSX.utils.aoa_to_sheet(aoa);
      XLSX.utils.book_append_sheet(wb, ws, "Dữ liệu mẫu");
      XLSX.writeFile(wb, fileName);
      addNotification(`Đã tải file mẫu: ${fileName}`, 'success');
    } catch (e) {
      addNotification(`Lỗi khi tải file mẫu`, 'error');
    }
  };

  const getCategoryData = () => {
    let rawData = [];
    switch(activeCategory.id) {
      case 'pl01': rawData = humanResources; break;
      case 'pl02': rawData = commercials; break;
      case 'pl03': 
      case 'pl05': rawData = publications.filter(p => activeCategory.id === 'pl03' ? (p.type === 'ISI' || p.type === 'Scopus') : p.type !== 'ISI' && p.type !== 'Scopus'); break;
      case 'pl04': rawData = awards; break;
      case 'pl06': rawData = coops; break;
      case 'pl07': rawData = projects; break;
      default: rawData = [];
    }

    if (!dataSearchTerm.trim()) return rawData;
    
    const searchNormalized = removeAccents(dataSearchTerm);
    return rawData.filter((item: any) => {
      return Object.values(item).some(val => 
        val && removeAccents(String(val)).includes(searchNormalized)
      );
    });
  };

  const renderTableHeader = () => {
    const commonStyle = "px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100";
    switch(activeCategory.id) {
      case 'pl01': return (<tr><th className={commonStyle}>Họ tên</th><th className={commonStyle}>Học vị</th><th className={commonStyle}>Lĩnh vực</th><th className={commonStyle}>Đơn vị</th><th className={`${commonStyle} text-right`}>Thao tác</th></tr>);
      case 'pl02': return (<tr><th className={commonStyle}>Tên công trình</th><th className={commonStyle}>Tác giả</th><th className={commonStyle}>Doanh nghiệp</th><th className={commonStyle}>Trạng thái</th><th className={`${commonStyle} text-right`}>Thao tác</th></tr>);
      case 'pl03':
      case 'pl05': return (<tr><th className={commonStyle}>Tên bài báo</th><th className={commonStyle}>Tạp chí</th><th className={commonStyle}>Lĩnh vực</th><th className={commonStyle}>Năm</th><th className={`${commonStyle} text-right`}>Thao tác</th></tr>);
      case 'pl04': return (<tr><th className={commonStyle}>Tên công trình</th><th className={commonStyle}>Tác giả</th><th className={commonStyle}>Tên giải</th><th className={commonStyle}>Ngày</th><th className={`${commonStyle} text-right`}>Thao tác</th></tr>);
      case 'pl06': return (<tr><th className={commonStyle}>Doanh nghiệp</th><th className={commonStyle}>Lĩnh vực</th><th className={commonStyle}>Sản phẩm</th><th className={commonStyle}>Đơn vị</th><th className={`${commonStyle} text-right`}>Thao tác</th></tr>);
      case 'pl07': return (<tr><th className={commonStyle}>Mã số</th><th className={commonStyle}>Tên đề tài</th><th className={commonStyle}>Chủ nhiệm</th><th className={commonStyle}>Cấp</th><th className={commonStyle}>Trạng thái</th><th className={`${commonStyle} text-right`}>Thao tác</th></tr>);
      default: return null;
    }
  };

  const renderRow = (item: any) => {
    const cellStyle = "px-6 py-5 text-sm";
    const actionCell = (
      <td className="px-6 py-5 text-right">
        <div className="flex justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <button onClick={() => {
            if (activeCategory.id === 'pl07') navigate(`/edit-project/${item.id}`);
            else if (activeCategory.id === 'pl03' || activeCategory.id === 'pl05') navigate(`/edit-publication/${item.id}`);
            else navigate(`/edit-generic/${activeCategory.id}/${item.id}`);
          }} className="p-2 text-slate-400 hover:text-blue-600 hover:bg-white rounded-xl transition-all shadow-sm"><Edit size={16} /></button>
          <button onClick={() => onDelete(activeCategory.id, item.id)} className="p-2 text-slate-400 hover:text-rose-600 hover:bg-white rounded-xl transition-all shadow-sm"><Trash2 size={16} /></button>
        </div>
      </td>
    );

    switch(activeCategory.id) {
      case 'pl01': return (
        <tr key={item.id} className="group hover:bg-blue-50/30 transition-colors">
          <td className={cellStyle}><span className="font-bold text-slate-700">{item.name}</span><br/><span className="text-[10px] text-slate-400">{item.dob}</span></td>
          <td className={cellStyle}>{item.degree}</td>
          <td className={cellStyle}>{item.field}</td>
          <td className={cellStyle}>{item.unit}</td>
          {actionCell}
        </tr>
      );
      case 'pl02': return (
        <tr key={item.id} className="group hover:bg-blue-50/30 transition-colors">
          <td className={cellStyle}><p className="font-bold text-slate-700 max-w-xs truncate">{item.title}</p></td>
          <td className={cellStyle}>{item.author}</td>
          <td className={cellStyle}>{item.enterprise}</td>
          <td className={cellStyle}><span className="px-2 py-1 bg-emerald-50 text-emerald-600 rounded-lg text-[10px] font-black uppercase">{item.status}</span></td>
          {actionCell}
        </tr>
      );
      case 'pl03':
      case 'pl05': return (
        <tr key={item.id} className="group hover:bg-blue-50/30 transition-colors">
          <td className={cellStyle}><p className="font-bold text-slate-700 max-w-xs truncate">{item.title}</p></td>
          <td className={cellStyle}><p className="italic text-blue-600">{item.journal}</p></td>
          <td className={cellStyle}><span className="px-2 py-1 bg-amber-50 text-amber-600 rounded-lg text-[10px] font-black">{item.field || 'N/A'}</span></td>
          <td className={cellStyle}>{item.year}</td>
          {actionCell}
        </tr>
      );
      case 'pl04': return (
        <tr key={item.id} className="group hover:bg-blue-50/30 transition-colors">
          <td className={cellStyle}><p className="font-bold text-slate-700 max-w-xs truncate">{item.title}</p></td>
          <td className={cellStyle}>{item.author}</td>
          <td className={cellStyle}><span className="font-bold text-purple-600">{item.awardName}</span></td>
          <td className={cellStyle}>{item.date}</td>
          {actionCell}
        </tr>
      );
      case 'pl06': return (
        <tr key={item.id} className="group hover:bg-blue-50/30 transition-colors">
          <td className={cellStyle}><span className="font-bold text-indigo-700">{item.enterpriseName}</span></td>
          <td className={cellStyle}>{item.field}</td>
          <td className={cellStyle}>{item.product}</td>
          <td className={cellStyle}>{item.unit}</td>
          {actionCell}
        </tr>
      );
      case 'pl07': return (
        <tr key={item.id} className="group hover:bg-blue-50/30 transition-colors">
          <td className="px-6 py-5 text-sm font-black text-blue-600">{item.code}</td>
          <td className="px-6 py-5"><p className="text-sm font-bold text-slate-700 max-w-xs truncate">{item.title}</p></td>
          <td className="px-6 py-5"><p className="text-sm font-bold text-slate-700">{item.piName}</p></td>
          <td className="px-6 py-5"><span className="px-2.5 py-1 bg-slate-100 text-slate-600 rounded-lg text-[10px] font-black uppercase">{item.level}</span></td>
          <td className="px-6 py-5"><span className="inline-flex items-center gap-1.5 text-[10px] font-black text-emerald-600 bg-emerald-50 px-2 py-1 rounded-lg uppercase tracking-widest">{item.status}</span></td>
          {actionCell}
        </tr>
      );
      default: return null;
    }
  };

  const currentData = getCategoryData();

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col xl:flex-row items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-800 tracking-tight">Khu vực Nhập liệu</h1>
          <p className="text-slate-500 font-bold uppercase text-[10px] tracking-widest mt-1">Hệ thống báo cáo chỉ số định kỳ</p>
        </div>
        <div className="flex flex-wrap justify-center gap-3">
           <button onClick={downloadTemplate} className="flex items-center gap-2 bg-white text-slate-600 px-5 py-3 rounded-2xl font-black text-sm border border-slate-200 hover:bg-slate-50 transition-all shadow-sm">
             <FileDown size={18} /> Tải file mẫu
           </button>
           <button onClick={() => fileInputRef.current?.click()} className="flex items-center gap-2 bg-emerald-50 text-emerald-700 px-5 py-3 rounded-2xl font-black text-sm hover:bg-emerald-600 hover:text-white transition-all shadow-sm">
             <Upload size={18} /> Nhập Excel
           </button>
           <button onClick={() => navigate('/dashboard')} className="flex items-center gap-2 bg-slate-100 text-slate-600 px-5 py-3 rounded-2xl font-black text-sm hover:bg-slate-200 transition-all">
             <ArrowLeft size={18} /> Quay lại
           </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-3 space-y-4">
          <div className="bg-white/50 backdrop-blur-md p-3 rounded-[2rem] border border-slate-200 shadow-sm space-y-2">
            {REPORT_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => {
                  setActiveCategory(cat);
                  setDataSearchTerm('');
                }}
                className={`w-full group flex items-center gap-4 p-4 rounded-2xl transition-all relative overflow-hidden ${
                  activeCategory.id === cat.id ? 'bg-white shadow-md shadow-blue-50 ring-1 ring-slate-200' : 'hover:bg-white/40 text-slate-500'
                }`}
              >
                <div className={`p-2.5 rounded-xl transition-all ${
                  activeCategory.id === cat.id ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-400'
                }`}>
                  {cat.icon}
                </div>
                <div className="text-left">
                  <p className={`text-[10px] font-black uppercase ${activeCategory.id === cat.id ? 'text-blue-600' : 'text-slate-400'}`}>{cat.code}</p>
                  <p className={`text-sm font-black truncate max-w-[140px] ${activeCategory.id === cat.id ? 'text-slate-800' : 'text-slate-600'}`}>{cat.name}</p>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="lg:col-span-9">
          <div className="bg-white rounded-[2.5rem] border border-slate-200 shadow-xl overflow-hidden min-h-[600px] flex flex-col">
            <div className="p-8 border-b border-slate-100 space-y-6">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <span className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-[10px] font-black uppercase border border-blue-100">{activeCategory.frequency}</span>
                    <span className="text-slate-400 font-black text-[10px] uppercase tracking-widest">{activeCategory.code}</span>
                  </div>
                  <h2 className="text-2xl font-black text-slate-800 tracking-tight">{activeCategory.name}</h2>
                </div>
                <button onClick={() => {
                  if (activeCategory.id === 'pl07') navigate('/add-project');
                  else if (activeCategory.id === 'pl03' || activeCategory.id === 'pl05') navigate('/add-publication');
                  else navigate(`/add-generic/${activeCategory.id}`);
                }} className="w-full md:w-auto flex items-center justify-center gap-2 bg-blue-600 text-white px-8 py-4 rounded-[1.5rem] font-black shadow-xl hover:bg-blue-700 transition-all">
                  <Plus size={20} /> Thêm mới dữ liệu
                </button>
              </div>
              
              <div className="relative group">
                <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors" size={20} />
                <input 
                  type="text" 
                  placeholder={`Tìm kiếm trong ${activeCategory.name.toLowerCase()}... (không quan trọng dấu)`}
                  className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-medium focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition-all shadow-inner"
                  value={dataSearchTerm}
                  onChange={(e) => setDataSearchTerm(e.target.value)}
                />
              </div>
            </div>

            <div className="flex-grow overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-slate-50/50">{renderTableHeader()}</thead>
                <tbody className="divide-y divide-slate-50">
                  {currentData.length > 0 ? (
                    currentData.map(item => renderRow(item))
                  ) : (
                    <tr><td colSpan={6} className="py-40 text-center text-slate-400 font-black uppercase text-xs tracking-widest">Không tìm thấy dữ liệu phù hợp</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
      <input type="file" ref={fileInputRef} className="hidden" accept=".xlsx, .xls, .csv" onChange={handleFileImport} />
    </div>
  );
};

export default ReportingPage;
