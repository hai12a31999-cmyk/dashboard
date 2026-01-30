
import React, { useState, useRef, useEffect } from 'react';
import * as ReactRouterDOM from 'react-router-dom';
const { Link, useNavigate, useLocation } = ReactRouterDOM as any;
import { LayoutDashboard, Database, PlusCircle, LogOut, BookOpen, FileText, Bell, User, Settings, ChevronRight, Key, Home, ChartBar, Trash2, CheckCircle, AlertCircle, Info } from 'lucide-react';
import InteractiveBackground from './InteractiveBackground';
import { Notification } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  user: { username: string; isAuthenticated: boolean } | null;
  onLogout: () => void;
  notifications: Notification[];
  onMarkAllRead: () => void;
  onClearNotifs: () => void;
}

const Layout: React.FC<LayoutProps> = ({ children, user, onLogout, notifications, onMarkAllRead, onClearNotifs }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [showNotifications, setShowNotifications] = useState(false);
  const notificationRef = useRef<HTMLDivElement>(null);

  const isReporting = location.pathname.startsWith('/reporting') || location.pathname.startsWith('/add') || location.pathname.startsWith('/edit');
  const unreadCount = notifications.filter(n => !n.read).length;

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (notificationRef.current && !notificationRef.current.contains(event.target as Node)) {
        setShowNotifications(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const getNotifIcon = (type: Notification['type']) => {
    switch(type) {
      case 'success': return <CheckCircle className="text-emerald-500" size={16} />;
      case 'error': return <AlertCircle className="text-rose-500" size={16} />;
      case 'warning': return <AlertCircle className="text-amber-500" size={16} />;
      default: return <Info className="text-blue-500" size={16} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f8fafc] relative font-sans">
      <InteractiveBackground />

      {user?.isAuthenticated && (
        <header className="bg-white border-b border-slate-200 px-6 py-3 flex items-center justify-between sticky top-0 z-50 shadow-sm">
          <div className="flex items-center gap-4 cursor-pointer" onClick={() => navigate('/')}>
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-blue-100">K</div>
            <div>
              <h1 className="text-lg font-extrabold text-slate-800 leading-tight">Đại học Y Dược TP.HCM</h1>
              <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Hệ thống Báo cáo KH&CN (Admin)</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {/* NOTIFICATION CENTER */}
            <div className="relative" ref={notificationRef}>
              <button 
                onClick={() => {
                  setShowNotifications(!showNotifications);
                  if (!showNotifications) onMarkAllRead();
                }}
                className={`p-2.5 rounded-full transition-all relative ${showNotifications ? 'bg-blue-50 text-blue-600' : 'text-slate-400 hover:text-blue-600 hover:bg-slate-50'}`}
              >
                <Bell size={20} />
                {unreadCount > 0 && (
                  <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-rose-500 text-white text-[10px] font-black rounded-full border-2 border-white flex items-center justify-center">
                    {unreadCount}
                  </span>
                )}
              </button>

              {showNotifications && (
                <div className="absolute right-0 mt-3 w-80 bg-white rounded-[2rem] shadow-2xl border border-slate-100 overflow-hidden z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                  <div className="p-5 border-b border-slate-50 flex items-center justify-between bg-slate-50/50">
                    <h3 className="font-black text-slate-800 text-sm uppercase tracking-widest">Thông báo</h3>
                    <button onClick={onClearNotifs} className="text-[10px] font-black text-slate-400 hover:text-rose-500 flex items-center gap-1 uppercase tracking-widest">
                      <Trash2 size={12} /> Xóa hết
                    </button>
                  </div>
                  <div className="max-h-96 overflow-y-auto no-scrollbar">
                    {notifications.length > 0 ? (
                      notifications.map(n => (
                        <div key={n.id} className={`p-4 border-b border-slate-50 hover:bg-slate-50 transition-colors flex gap-3 ${!n.read ? 'bg-blue-50/30' : ''}`}>
                          <div className="mt-1">{getNotifIcon(n.type)}</div>
                          <div className="flex-grow">
                            <p className="text-xs font-bold text-slate-700 leading-relaxed">{n.message}</p>
                            <p className="text-[9px] font-black text-slate-400 mt-1 uppercase tracking-wider">{n.time}</p>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="py-12 text-center space-y-3">
                        <div className="w-12 h-12 bg-slate-50 rounded-full flex items-center justify-center mx-auto">
                          <Bell size={20} className="text-slate-300" />
                        </div>
                        <p className="text-xs font-black text-slate-400 uppercase tracking-widest">Không có thông báo mới</p>
                      </div>
                    )}
                  </div>
                  <div className="p-3 bg-slate-50/50 text-center border-t border-slate-50">
                    <button className="text-[10px] font-black text-blue-600 uppercase tracking-widest hover:underline">Xem tất cả lịch sử</button>
                  </div>
                </div>
              )}
            </div>

            <div className="flex items-center gap-3 pl-4 border-l border-slate-200">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-black text-slate-800 leading-none">{user.username}</p>
                <div className="flex items-center gap-2 mt-1">
                  <button 
                    onClick={() => navigate('/change-password')}
                    className="text-[9px] text-blue-600 hover:text-blue-800 font-black uppercase tracking-[0.1em] flex items-center gap-1 transition-all"
                  >
                    <Key size={10} /> Đổi mật khẩu
                  </button>
                </div>
              </div>
              <button onClick={onLogout} className="p-2.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-all" title="Đăng xuất">
                <LogOut size={20} />
              </button>
            </div>
          </div>
        </header>
      )}

      {user?.isAuthenticated && (
        <div className="bg-white/70 backdrop-blur-md border-b border-slate-200 px-8 py-4 flex items-center gap-4 sticky top-[65px] z-40 overflow-x-auto no-scrollbar shadow-sm">
          <Link 
            to="/" 
            className={`flex items-center gap-2 px-6 py-2.5 rounded-2xl font-black text-sm transition-all whitespace-nowrap ${
              location.pathname === '/' 
                ? 'bg-white text-slate-800 shadow-md ring-1 ring-slate-200' 
                : 'text-slate-500 hover:bg-white/80'
            }`}
          >
            <Home size={18} />
            Trang chủ
          </Link>
          <Link 
            to="/dashboard" 
            className={`flex items-center gap-2 px-6 py-2.5 rounded-2xl font-black text-sm transition-all whitespace-nowrap ${
              location.pathname === '/dashboard' 
                ? 'bg-white text-slate-800 shadow-md ring-1 ring-slate-200' 
                : 'text-slate-500 hover:bg-white/80'
            }`}
          >
            <LayoutDashboard size={18} />
            Tổng quan
          </Link>
          <Link 
            to="/detailed-report" 
            className={`flex items-center gap-2 px-6 py-2.5 rounded-2xl font-black text-sm transition-all whitespace-nowrap ${
              location.pathname === '/detailed-report' 
                ? 'bg-white text-slate-800 shadow-md ring-1 ring-slate-200' 
                : 'text-slate-500 hover:bg-white/80'
            }`}
          >
            <ChartBar size={18} />
            Báo cáo Chi tiết
          </Link>
          <Link 
            to="/reporting" 
            className={`flex items-center gap-2 px-6 py-2.5 rounded-2xl font-black text-sm transition-all whitespace-nowrap ${
              isReporting 
                ? 'bg-blue-600 text-white shadow-xl shadow-blue-100' 
                : 'text-slate-500 hover:bg-white/80'
            }`}
          >
            <FileText size={18} />
            Nhập liệu Báo cáo
          </Link>
          <div className="flex-grow"></div>
          <button 
            onClick={() => navigate('/coming-soon')}
            className="hidden sm:flex items-center gap-2 px-5 py-2.5 text-slate-600 hover:text-blue-600 font-black text-xs transition-all bg-white border border-slate-200 rounded-2xl shadow-sm whitespace-nowrap uppercase tracking-widest"
          >
            <Settings size={16} />
            Cấu hình
          </button>
        </div>
      )}

      <main className="flex-grow flex flex-col relative z-10">
        <div className="p-4 md:p-8 h-full">
          {children}
        </div>
      </main>
    </div>
  );
};

export default Layout;
