
import React, { useState, useEffect } from 'react';
import * as ReactRouterDOM from 'react-router-dom';
const { useNavigate, useParams } = ReactRouterDOM as any;
import { Save, X, Info, User as UserIcon, Calendar as CalendarIcon, ArrowLeft, CheckCircle, PlusCircle } from 'lucide-react';
import { Project, ProjectLevel, ProjectStatus } from '../types';

interface ProjectFormProps {
  onSave: (project: Project) => void;
  projects: Project[];
}

const ProjectForm: React.FC<ProjectFormProps> = ({ onSave, projects }) => {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditMode = !!id;
  const [isSaved, setIsSaved] = useState(false);

  const initialFormState: Partial<Project> = {
    title: '',
    code: '',
    level: ProjectLevel.UNIVERSITY,
    piName: '',
    piGender: 'Nam',
    piDOB: '',
    secondaryPIName: '',
    approvalYear: new Date().getFullYear(),
    status: ProjectStatus.APPROVED,
    isInternational: false,
    partnersCount: 0,
    intlConferencesCount: 0,
    isEnterpriseCoop: false,
    hasPatent: false,
    hasUtilitySolution: false,
    hasSchoolInitiative: false,
    intlPapersCount: 0,
    studentInvolved: false,
    studentPapersCount: 0,
    studentAwardsCount: 0,
    budget: 0,
    transferRevenue: 0,
    deadlineDate: '',
  };

  const [formData, setFormData] = useState<Partial<Project>>(initialFormState);

  useEffect(() => {
    if (isEditMode) {
      const existingProject = projects.find(p => p.id === id);
      if (existingProject) {
        setFormData(existingProject);
      } else {
        navigate('/reporting');
      }
    }
  }, [id, isEditMode, projects, navigate]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    const val = type === 'checkbox' ? (e.target as HTMLInputElement).checked : value;
    
    setFormData(prev => ({
      ...prev,
      [name]: val
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const projectToSave: Project = {
      ...formData as Project,
      id: isEditMode ? id! : Math.random().toString(36).substr(2, 9),
    };
    onSave(projectToSave);
    setIsSaved(true);
  };

  const handleContinue = () => {
    setFormData(initialFormState);
    setIsSaved(false);
    if (isEditMode) navigate('/add-project');
  };

  if (isSaved) {
    return (
      <div className="max-w-2xl mx-auto mt-10 animate-in zoom-in-95 duration-300">
        <div className="bg-white p-12 rounded-[2.5rem] border border-slate-200 shadow-2xl text-center space-y-8">
          <div className="w-24 h-24 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center mx-auto shadow-inner">
            <CheckCircle size={56} />
          </div>
          <div className="space-y-2">
            <h2 className="text-3xl font-black text-slate-800 tracking-tight">Lưu dữ liệu thành công!</h2>
            <p className="text-slate-500 font-medium italic">Thông tin nhiệm vụ KH&CN đã được cập nhật vào hệ thống.</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <button 
              onClick={() => navigate('/reporting', { state: { activeTab: 'pl07' } })}
              className="flex items-center justify-center px-8 py-4 bg-slate-100 text-slate-600 rounded-2xl font-black hover:bg-slate-200 transition-all"
            >
              Quay lại
            </button>
            <button 
              onClick={handleContinue}
              className="flex items-center justify-center gap-2 px-8 py-4 bg-blue-600 text-white rounded-2xl font-black shadow-lg shadow-blue-100 hover:bg-blue-700 transition-all"
            >
              <PlusCircle size={20} /> Nhập tiếp
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-10">
      <button 
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-slate-500 hover:text-blue-600 font-medium transition-colors mb-2"
      >
        <ArrowLeft size={20} /> Quay lại
      </button>

      <div>
        <h1 className="text-2xl font-bold text-slate-800">{isEditMode ? 'Cập nhật Nhiệm vụ KH&CN' : 'Thêm Nhiệm vụ KH&CN mới'}</h1>
        <p className="text-slate-500">Điền các thông tin chi tiết về đề tài và nhân sự thực hiện</p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm space-y-8">
        <section className="space-y-6">
          <h3 className="text-lg font-semibold text-slate-700 flex items-center gap-2 border-b border-slate-100 pb-2">
            <Info size={18} className="text-blue-500" /> Thông tin nhiệm vụ
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-slate-700 mb-1">Tên đề tài/nhiệm vụ *</label>
              <input required type="text" name="title" value={formData.title} onChange={handleChange} className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" placeholder="VD: Nghiên cứu cải tiến hệ thống..." />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Mã số đề tài *</label>
              <input required type="text" name="code" value={formData.code} onChange={handleChange} className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Cấp quản lý *</label>
              <select name="level" value={formData.level} onChange={handleChange} className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none bg-white">
                {Object.values(ProjectLevel).map(lvl => (<option key={lvl} value={lvl}>{lvl}</option>))}
              </select>
            </div>
          </div>
        </section>

        <section className="space-y-6">
          <h3 className="text-lg font-semibold text-slate-700 flex items-center gap-2 border-b border-slate-100 pb-2">
            <UserIcon size={18} className="text-blue-500" /> Nhân sự chủ nhiệm
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Chủ nhiệm đề tài (1) *</label>
              <input required type="text" name="piName" value={formData.piName} onChange={handleChange} className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Đồng chủ nhiệm (Chủ nhiệm 2)</label>
              <input type="text" name="secondaryPIName" value={formData.secondaryPIName} onChange={handleChange} className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" placeholder="Nếu có..." />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Ngày sinh chủ nhiệm *</label>
              <input required type="date" name="piDOB" value={formData.piDOB} onChange={handleChange} className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Giới tính chủ nhiệm</label>
              <select name="piGender" value={formData.piGender} onChange={handleChange} className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none bg-white">
                <option value="Nam">Nam</option>
                <option value="Nữ">Nữ</option>
              </select>
            </div>
          </div>
        </section>

        <section className="space-y-6">
          <h3 className="text-lg font-semibold text-slate-700 flex items-center gap-2 border-b border-slate-100 pb-2">
            <CalendarIcon size={18} className="text-blue-500" /> Thời hạn & Chỉ số kết quả
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Năm phê duyệt</label>
              <input type="number" name="approvalYear" value={formData.approvalYear} onChange={handleChange} className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Thời hạn nghiệm thu *</label>
              <input required type="date" name="deadlineDate" value={formData.deadlineDate} onChange={handleChange} className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
            </div>
            
            <div className="md:col-span-2 grid grid-cols-2 sm:grid-cols-3 gap-4 bg-slate-50 p-4 rounded-xl">
               <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" name="isInternational" checked={formData.isInternational} onChange={handleChange} className="w-4 h-4 text-blue-600 rounded" />
                  <span className="text-sm font-medium">Hợp tác quốc tế</span>
               </label>
               <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" name="isEnterpriseCoop" checked={formData.isEnterpriseCoop} onChange={handleChange} className="w-4 h-4 text-blue-600 rounded" />
                  <span className="text-sm font-medium">Hợp tác doanh nghiệp</span>
               </label>
               <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" name="studentInvolved" checked={formData.studentInvolved} onChange={handleChange} className="w-4 h-4 text-blue-600 rounded" />
                  <span className="text-sm font-medium">Có sinh viên tham gia</span>
               </label>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Doanh thu chuyển giao (VNĐ)</label>
              <input type="number" name="transferRevenue" value={formData.transferRevenue} onChange={handleChange} className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Kinh phí thực hiện (VNĐ)</label>
              <input type="number" name="budget" value={formData.budget} onChange={handleChange} className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Trạng thái hiện tại</label>
              <select name="status" value={formData.status} onChange={handleChange} className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none bg-white">
                {Object.values(ProjectStatus).map(s => (<option key={s} value={s}>{s}</option>))}
              </select>
            </div>
          </div>
        </section>

        <div className="pt-6 border-t border-slate-100 flex justify-end gap-4">
          <button type="button" onClick={() => navigate(-1)} className="px-6 py-2 border border-slate-200 text-slate-600 rounded-lg hover:bg-slate-50 transition-colors flex items-center gap-2">
            <X size={18} /> Hủy bỏ
          </button>
          <button type="submit" className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2 shadow-sm">
            <Save size={18} /> Lưu dữ liệu
          </button>
        </div>
      </form>
    </div>
  );
};

export default ProjectForm;
