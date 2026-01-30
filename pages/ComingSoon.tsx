
import React from 'react';
import * as ReactRouterDOM from 'react-router-dom';
const { useNavigate } = ReactRouterDOM as any;
import { Construction, ArrowLeft, Clock, MessageSquare, ShieldAlert } from 'lucide-react';

const ComingSoon: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] text-center px-4 animate-in fade-in duration-500">
      <div className="relative mb-8">
        <div className="w-24 h-24 bg-blue-50 text-blue-600 rounded-3xl flex items-center justify-center animate-bounce">
          <Construction size={48} />
        </div>
        <div className="absolute -top-2 -right-2 p-2 bg-amber-100 text-amber-600 rounded-full border-2 border-white">
          <ShieldAlert size={16} />
        </div>
      </div>
      
      <h1 className="text-3xl font-black text-slate-800 mb-4 tracking-tight">Tôi sẽ cập nhật thông tin sau</h1>
      <p className="text-slate-600 font-bold mb-2 uppercase tracking-wide text-xs">Thông báo: Tính năng sẽ được cập nhật trong thời gian tới.</p>
      <p className="text-slate-500 max-w-md mx-auto mb-10 leading-relaxed text-sm">
        Hệ thống đang trong quá trình tối ưu hóa các phân hệ giới thiệu và báo cáo chi tiết. 
        Mọi thông tin chính thức sẽ được hiển thị ngay khi quá trình hoàn tất.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-lg mb-12">
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-start gap-4 text-left">
          <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
            <Clock size={20} />
          </div>
          <div>
            <h3 className="font-bold text-slate-800 text-sm">Trạng thái</h3>
            <p className="text-xs text-slate-500">Đang chuẩn bị nội dung</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-start gap-4 text-left">
          <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg">
            <MessageSquare size={20} />
          </div>
          <div>
            <h3 className="font-bold text-slate-800 text-sm">Hỗ trợ kỹ thuật</h3>
            <p className="text-xs text-slate-500">0862.628.224 (Mr. Hải)</p>
          </div>
        </div>
      </div>

      <button 
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 bg-blue-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-100"
      >
        <ArrowLeft size={20} /> Quay lại trang trước
      </button>
    </div>
  );
};

export default ComingSoon;
