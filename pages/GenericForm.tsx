
import React, { useState, useEffect } from 'react';
import * as ReactRouterDOM from 'react-router-dom';
const { useNavigate, useParams } = ReactRouterDOM as any;
import { Save, X, ArrowLeft, Info, CheckCircle, PlusCircle } from 'lucide-react';

interface GenericFormProps {
  onSave: (category: string, data: any) => void;
  data?: any;
}

const GenericForm: React.FC<GenericFormProps> = ({ onSave, data }) => {
  const navigate = useNavigate();
  const { category, id } = useParams();
  const isEdit = !!id;
  const [isSaved, setIsSaved] = useState(false);

  const [formData, setFormData] = useState<any>({
    year: new Date().getFullYear()
  });

  useEffect(() => {
    if (isEdit && data) {
      let list = [];
      if (category === 'pl01') list = data.hr;
      else if (category === 'pl02') list = data.comm;
      else if (category === 'pl04') list = data.awards;
      else if (category === 'pl06') list = data.coops;
      
      const item = list.find((i: any) => i.id === id);
      if (item) setFormData(item);
    }
  }, [category, id, isEdit, data]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setFormData({ ...formData, [name]: type === 'number' ? Number(value) : value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(category!, { ...formData, id: isEdit ? id : Math.random().toString(36).substr(2, 9) });
    setIsSaved(true);
  };

  const handleContinue = () => {
    setFormData({ year: new Date().getFullYear() });
    setIsSaved(false);
    if (isEdit) navigate(`/add-generic/${category}`);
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
            <p className="text-slate-500 font-medium italic">Thông tin bản ghi đã được đồng bộ vào cơ sở dữ liệu báo cáo.</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <button 
              onClick={() => navigate('/reporting', { state: { activeTab: category } })}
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

  const getFields = () => {
    switch(category) {
      case 'pl01': return [
        { name: 'name', label: 'Họ và tên', type: 'text' },
        { name: 'dob', label: 'Ngày sinh', type: 'date' },
        { name: 'degree', label: 'Học vị (GS, PGS, TS...)', type: 'text' },
        { name: 'field', label: 'Lĩnh vực chuyên môn', type: 'text' },
        { name: 'unit', label: 'Đơn vị công tác', type: 'text' },
      ];
      case 'pl02': return [
        { name: 'title', label: 'Tên công trình/Sản phẩm', type: 'text' },
        { name: 'author', label: 'Tác giả chính', type: 'text' },
        { name: 'unit', label: 'Đơn vị', type: 'text' },
        { name: 'enterprise', label: 'Doanh nghiệp tiếp nhận', type: 'text' },
        { name: 'year', label: 'Năm thương mại hóa', type: 'number' },
        { name: 'status', label: 'Trạng thái (Đang CG, Đã CG)', type: 'text' },
      ];
      case 'pl04': return [
        { name: 'title', label: 'Tên công trình đạt giải', type: 'text' },
        { name: 'author', label: 'Tác giả/Nhóm tác giả', type: 'text' },
        { name: 'unit', label: 'Đơn vị', type: 'text' },
        { name: 'awardName', label: 'Tên giải thưởng', type: 'text' },
        { name: 'date', label: 'Ngày đạt giải', type: 'date' },
      ];
      case 'pl06': return [
        { name: 'enterpriseName', label: 'Tên doanh nghiệp đối tác', type: 'text' },
        { name: 'field', label: 'Lĩnh vực hợp tác', type: 'text' },
        { name: 'unit', label: 'Đơn vị chủ trì', type: 'text' },
        { name: 'year', label: 'Năm ký kết/Hợp tác', type: 'number' },
        { name: 'product', label: 'Sản phẩm/Kết quả dự kiến', type: 'text' },
        { name: 'note', label: 'Ghi chú thêm', type: 'text' },
      ];
      default: return [];
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-slate-500 hover:text-blue-600 font-bold transition-all"><ArrowLeft size={18}/> Quay lại</button>
      <div className="bg-white p-8 rounded-[2rem] border border-slate-200 shadow-xl space-y-8">
        <h2 className="text-2xl font-black text-slate-800">{isEdit ? 'Cập nhật bản ghi' : 'Thêm bản ghi mới'}</h2>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 gap-6">
            {getFields().map(f => (
              <div key={f.name}>
                <label className="block text-sm font-black text-slate-500 uppercase tracking-widest mb-2">{f.label}</label>
                <input 
                  required 
                  name={f.name} 
                  type={f.type} 
                  value={formData[f.name] || ''} 
                  onChange={handleChange}
                  className="w-full px-5 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none transition-all font-medium"
                />
              </div>
            ))}
          </div>
          <div className="pt-6 flex justify-end gap-3">
             <button type="button" onClick={() => navigate(-1)} className="px-8 py-3 bg-slate-100 text-slate-600 rounded-2xl font-black text-sm">Hủy bỏ</button>
             <button type="submit" className="px-8 py-3 bg-blue-600 text-white rounded-2xl font-black text-sm shadow-xl shadow-blue-100 flex items-center gap-2"><Save size={18}/> Lưu dữ liệu</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default GenericForm;
