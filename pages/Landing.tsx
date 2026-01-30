
import React from 'react';
// Use namespace import and destructuring to resolve missing named exports in some environments
import * as ReactRouterDOM from 'react-router-dom';
const { Link, useNavigate } = ReactRouterDOM as any;
import { ShieldCheck, BarChart3, Database, Globe2, ArrowRight } from 'lucide-react';
import { User } from '../types';

interface LandingProps {
  user: User | null;
}

const Landing: React.FC<LandingProps> = ({ user }) => {
  const navigate = useNavigate();

  const features = [
    {
      icon: <BarChart3 size={28} />,
      title: "Báo cáo Dashboard",
      desc: "Trực quan hóa mọi chỉ số KPI nghiên cứu qua biểu đồ động và thông minh.",
      color: "blue"
    },
    {
      icon: <Database size={28} />,
      title: "Quản lý Tập trung",
      desc: "Lưu trữ và truy xuất dữ liệu đề tài khoa học mọi cấp bậc một cách dễ dàng.",
      color: "emerald"
    },
    {
      icon: <Globe2 size={28} />,
      title: "Hợp tác Quốc tế",
      desc: "Theo dõi sát sao các dự án, đối tác và hội thảo quốc tế đồng tổ chức.",
      color: "amber"
    },
    {
      icon: <ShieldCheck size={28} />,
      title: "Bảo mật Dữ liệu",
      desc: "Hệ thống phân quyền đăng nhập đảm bảo an toàn cho dữ liệu nghiên cứu.",
      color: "purple"
    }
  ];

  return (
    <div className="relative">
      <div className="max-w-6xl mx-auto space-y-20 py-10">
        {/* Hero Section */}
        <section className="text-center space-y-8 pt-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-xs font-bold uppercase tracking-wider mb-4 border border-blue-100">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
            </span>
            Thế hệ kế tiếp
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 tracking-tight">
            Trải nghiệm quản lý <br />
            <span className="text-blue-600">Khoa học & Công nghệ</span>
          </h1>
          <p className="text-xl text-slate-500 max-w-2xl mx-auto leading-relaxed">
            Giải pháp toàn diện giúp theo dõi, báo cáo và phân tích các chỉ số nghiên cứu khoa học, 
            hợp tác quốc tế và chuyển giao công nghệ hàng tháng.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            {user?.isAuthenticated ? (
              <Link to="/dashboard" className="w-full sm:w-auto px-8 py-4 bg-blue-600 text-white rounded-xl font-bold text-lg hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 flex items-center justify-center gap-2">
                Vào Dashboard <ArrowRight size={20} />
              </Link>
            ) : (
              <Link to="/login" className="w-full sm:w-auto px-8 py-4 bg-blue-600 text-white rounded-xl font-bold text-lg hover:bg-blue-700 transition-all shadow-lg shadow-blue-200">
                Bắt đầu ngay
              </Link>
            )}
            <button 
              onClick={() => navigate('/coming-soon')}
              className="w-full sm:w-auto px-8 py-4 bg-white/80 backdrop-blur-sm text-slate-700 border border-slate-200 rounded-xl font-bold text-lg hover:bg-slate-50 transition-all"
            >
              Giới thiệu hệ thống
            </button>
          </div>
        </section>

        {/* Features Grid */}
        <section id="features" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((f, i) => (
            <div 
              key={i}
              onClick={() => navigate('/coming-soon')}
              className="bg-white/60 backdrop-blur-sm p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all text-center group cursor-pointer"
            >
              <div className={`w-14 h-14 bg-${f.color}-50 text-${f.color}-600 rounded-xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform`}>
                {f.icon}
              </div>
              <h3 className="text-lg font-bold text-slate-800 mb-3">{f.title}</h3>
              <p className="text-slate-500 text-sm mb-4">{f.desc}</p>
              <div className="text-blue-600 font-bold text-xs flex items-center justify-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                Xem chi tiết <ArrowRight size={14} />
              </div>
            </div>
          ))}
        </section>

        {/* Social Proof / Stats */}
        <section className="bg-slate-900/90 backdrop-blur-md rounded-3xl p-12 text-center text-white space-y-10 shadow-2xl overflow-hidden relative border border-slate-800">
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full -mr-32 -mt-32 blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500/10 rounded-full -ml-32 -mb-32 blur-3xl"></div>
          
          <h2 className="text-3xl font-bold relative z-10">Thống kê Hiệu năng Hệ thống</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 relative z-10">
            <div>
              <div className="text-4xl font-extrabold mb-1">500+</div>
              <div className="text-slate-400 text-sm uppercase tracking-wider">Đề tài quản lý</div>
            </div>
            <div>
              <div className="text-4xl font-extrabold mb-1">98%</div>
              <div className="text-slate-400 text-sm uppercase tracking-wider">Độ chính xác dữ liệu</div>
            </div>
            <div>
              <div className="text-4xl font-extrabold mb-1">50+</div>
              <div className="text-slate-400 text-sm uppercase tracking-wider">Đối tác quốc tế</div>
            </div>
            <div>
              <div className="text-4xl font-extrabold mb-1">10 tỷ+</div>
              <div className="text-slate-400 text-sm uppercase tracking-wider">Kinh phí nghiên cứu</div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Landing;
