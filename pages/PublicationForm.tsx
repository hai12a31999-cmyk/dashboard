
import React, { useState, useEffect } from 'react';
import * as ReactRouterDOM from 'react-router-dom';
const { useNavigate, useParams } = ReactRouterDOM as any;
import { Save, X, FileText, HelpCircle, ArrowLeft, CheckCircle, PlusCircle } from 'lucide-react';
import { Publication, PublicationType } from '../types';

interface PublicationFormProps {
  onSave: (pub: Publication) => void;
  publications: Publication[];
}

const PublicationForm: React.FC<PublicationFormProps> = ({ onSave, publications }) => {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditMode = !!id;
  const [isSaved, setIsSaved] = useState(false);

  const initialFormState: Partial<Publication> = {
    title: '',
    journal: '',
    type: 'ISI',
    otherTypeDetail: '',
    year: new Date().getFullYear(),
    authors: '',
    correspondingAuthor: '',
    doi: '',
    field: ''
  };

  const [formData, setFormData] = useState<Partial<Publication>>(initialFormState);

  useEffect(() => {
    if (isEditMode) {
      const existing = publications.find(p => p.id === id);
      if (existing) {
        setFormData(existing);
      } else {
        navigate('/reporting');
      }
    }
  }, [id, isEditMode, publications, navigate]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({ 
      ...formData, 
      id: isEditMode ? id! : Math.random().toString(36).substr(2, 9) 
    } as Publication);
    setIsSaved(true);
  };

  const handleContinue = () => {
    setFormData(initialFormState);
    setIsSaved(false);
    if (isEditMode) navigate('/add-publication');
  };

  if (isSaved) {
    const isIntl = formData.type === 'ISI' || formData.type === 'Scopus';
    const targetTab = isIntl ? 'pl03' : 'pl05';

    return (
      <div className="max-w-2xl mx-auto mt-10 animate-in zoom-in-95 duration-300">
        <div className="bg-white p-12 rounded-[2.5rem] border border-slate-200 shadow-2xl text-center space-y-8">
          <div className="w-24 h-24 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center mx-auto shadow-inner">
            <CheckCircle size={56} />
          </div>
          <div className="space-y-2">
            <h2 className="text-3xl font-black text-slate-800 tracking-tight">Lưu dữ liệu thành công!</h2>
            <p className="text-slate-500 font-medium italic">Công bố khoa học đã được ghi nhận trong danh mục báo cáo.</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <button 
              onClick={() => navigate('/reporting', { state: { activeTab: targetTab } })}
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
    <div className="max-w-3xl mx-auto space-y-6">
      <button 
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-slate-500 hover:text-blue-600 font-medium transition-colors mb-2"
      >
        <ArrowLeft size={20} /> Quay lại
      </button>

      <h1 className="text-2xl font-bold text-slate-800">{isEditMode ? 'Cập nhật Bài báo' : 'Thêm Bài báo mới'}</h1>
      
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm space-y-6">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Tên bài báo *</label>
          <textarea
            required
            className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            rows={3}
            value={formData.title}
            onChange={e => setFormData({...formData, title: e.target.value})}
            placeholder="Nhập tên bài báo khoa học..."
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-slate-700 mb-1">Tên tạp chí *</label>
            <input
              required
              className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              value={formData.journal}
              onChange={e => setFormData({...formData, journal: e.target.value})}
              placeholder="VD: Nature, Science, IEEE Access..."
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Phân loại *</label>
            <select
              className="w-full px-4 py-2 border border-slate-200 rounded-lg bg-white focus:ring-2 focus:ring-blue-500 outline-none"
              value={formData.type}
              onChange={e => setFormData({...formData, type: e.target.value as PublicationType})}
            >
              <option value="ISI">ISI</option>
              <option value="Scopus">Scopus</option>
              <option value="Q1">Q1</option>
              <option value="Q2">Q2</option>
              <option value="Q3">Q3</option>
              <option value="Q4">Q4</option>
              <option value="Khác">Khác</option>
            </select>
          </div>

          <div>
             <label className="block text-sm font-medium text-slate-700 mb-1">Lĩnh vực nghiên cứu</label>
             <input
               className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
               value={formData.field}
               onChange={e => setFormData({...formData, field: e.target.value})}
               placeholder="VD: Y sinh học, Dược học..."
             />
          </div>

          {formData.type === 'Khác' && (
            <div className="animate-in fade-in slide-in-from-left-2 md:col-span-2">
              <label className="block text-sm font-medium text-slate-700 mb-1">Ghi rõ loại hình *</label>
              <input
                required
                className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                value={formData.otherTypeDetail}
                onChange={e => setFormData({...formData, otherTypeDetail: e.target.value})}
                placeholder="VD: Tạp chí chuyên ngành..."
              />
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Năm công bố</label>
            <input
              type="number"
              className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              value={formData.year}
              onChange={e => setFormData({...formData, year: parseInt(e.target.value) || 2024})}
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">DOI (nếu có)</label>
            <input
              className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              value={formData.doi}
              onChange={e => setFormData({...formData, doi: e.target.value})}
              placeholder="VD: 10.1109/..."
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Danh sách tác giả *</label>
          <input
            required
            className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            value={formData.authors}
            onChange={e => setFormData({...formData, authors: e.target.value})}
            placeholder="VD: Nguyen Van A, Tran Van B (Tác giả chính viết đầu)..."
          />
        </div>

        <div className="flex justify-end gap-4 pt-4">
          <button type="button" onClick={() => navigate(-1)} className="px-6 py-2 border rounded-lg hover:bg-slate-50 transition-colors flex items-center gap-2">
            <X size={18} /> Hủy
          </button>
          <button type="submit" className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2 shadow-sm transition-all">
            <Save size={18} /> Lưu dữ liệu
          </button>
        </div>
      </form>
    </div>
  );
};

export default PublicationForm;
