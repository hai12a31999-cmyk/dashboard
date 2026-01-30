
import React, { useState, useEffect } from 'react';
// Use namespace import and destructuring to resolve missing named exports in some environments
import * as ReactRouterDOM from 'react-router-dom';
const { useNavigate } = ReactRouterDOM as any;
import { LogIn, User, Lock, AlertCircle, Mail, CheckCircle, ArrowLeft, Phone, Loader2, Home } from 'lucide-react';

// Giả sử bạn đã đăng ký tại emailjs.com
const EMAILJS_CONFIG = {
  SERVICE_ID: 'service_ump_science', 
  TEMPLATE_ID: 'template_reset_pass',
  PUBLIC_KEY: 'user_xxxxxxxxxxxx' 
};

interface LoginProps {
  onLogin: (username: string) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  
  // Forgot Password States
  const [isForgotMode, setIsForgotMode] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [forgotStatus, setForgotStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [generatedPass, setGeneratedPass] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === 'admin' && password === 'admin') {
      onLogin(username);
      navigate('/dashboard');
    } else {
      setError('Tên đăng nhập hoặc mật khẩu không đúng. (Gợi ý: admin/admin)');
    }
  };

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!forgotEmail.endsWith('@ump.edu.vn')) {
      setForgotStatus('error');
      setError('Vui lòng nhập đúng địa chỉ email có đuôi @ump.edu.vn');
      return;
    }

    setIsSending(true);
    const newPass = `UMP-${Math.floor(100000 + Math.random() * 900000)}`;
    setGeneratedPass(newPass);

    try {
      // @ts-ignore
      if (typeof window.emailjs !== 'undefined') {
        // @ts-ignore
        window.emailjs.init(EMAILJS_CONFIG.PUBLIC_KEY);
        // @ts-ignore
        await window.emailjs.send(
          EMAILJS_CONFIG.SERVICE_ID,
          EMAILJS_CONFIG.TEMPLATE_ID,
          {
            to_email: forgotEmail,
            new_password: newPass,
            admin_contact: "Nguyễn Ngọc Hải - 0862628224"
          }
        );
        setForgotStatus('success');
      } else {
        console.warn("EmailJS chưa được cấu hình. Đang chạy ở chế độ giả lập.");
        setTimeout(() => setForgotStatus('success'), 1500);
      }
    } catch (err) {
      console.error("Gửi mail thất bại:", err);
      setForgotStatus('error');
      setError('Không thể gửi mail lúc này. Vui lòng liên hệ Quản trị viên 0862628224.');
    } finally {
      setIsSending(false);
    }
  };

  if (isForgotMode) {
    return (
      <div className="max-w-md mx-auto mt-20">
        <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-xl space-y-8 animate-in fade-in slide-in-from-bottom-4">
          <button 
            onClick={() => { setIsForgotMode(false); setForgotStatus('idle'); setError(''); }}
            disabled={isSending}
            className="flex items-center gap-2 text-slate-500 hover:text-blue-600 font-medium transition-colors disabled:opacity-50"
          >
            <ArrowLeft size={18} /> Quay lại đăng nhập
          </button>

          <div className="text-center space-y-2">
            <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <Mail size={32} />
            </div>
            <h2 className="text-2xl font-bold text-slate-800">Khôi phục mật khẩu</h2>
            <p className="text-slate-500 text-sm">Mật khẩu mới sẽ được gửi trực tiếp vào hòm thư @ump.edu.vn của bạn</p>
          </div>

          {forgotStatus === 'success' ? (
            <div className="bg-emerald-50 text-emerald-700 px-4 py-6 rounded-xl border border-emerald-100 space-y-4 text-center animate-in zoom-in-95">
              <CheckCircle size={40} className="mx-auto text-emerald-500" />
              <div className="space-y-1">
                <p className="font-bold">Đã gửi thành công!</p>
                <p className="text-sm">Vui lòng kiểm tra hộp thư đến (hoặc Spam) của <b>{forgotEmail}</b></p>
              </div>
              <div className="bg-white p-3 rounded-lg border border-emerald-200 font-mono text-lg font-bold">
                {generatedPass}
              </div>
              <button 
                onClick={() => setIsForgotMode(false)}
                className="w-full bg-emerald-600 text-white py-2 rounded-lg font-bold hover:bg-emerald-700"
              >
                Đăng nhập ngay
              </button>
            </div>
          ) : (
            <form onSubmit={handleForgotPassword} className="space-y-6">
              <div className="space-y-1">
                <label className="text-sm font-medium text-slate-700">Email công vụ (@ump.edu.vn)</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input
                    required
                    type="email"
                    disabled={isSending}
                    className={`w-full pl-10 pr-4 py-3 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all ${
                      forgotStatus === 'error' ? 'border-rose-300 bg-rose-50' : 'border-slate-200'
                    } disabled:bg-slate-50`}
                    placeholder="nguyenvana@ump.edu.vn"
                    value={forgotEmail}
                    onChange={(e) => setForgotEmail(e.target.value)}
                  />
                </div>
                {forgotStatus === 'error' && <p className="text-xs text-rose-500 mt-1 font-medium">{error}</p>}
              </div>
              <button
                type="submit"
                disabled={isSending}
                className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-100 flex items-center justify-center gap-2 disabled:opacity-70"
              >
                {isSending ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    Đang gửi mail...
                  </>
                ) : (
                  'Gửi yêu cầu khôi phục'
                )}
              </button>
            </form>
          )}

          <div className="text-center pt-4 border-t border-slate-100">
            <p className="text-sm text-slate-400">
              Gặp sự cố? <br />
              <span className="text-slate-600 font-medium">Quản trị viên: </span>
              <span className="text-blue-600 font-bold underline">Nguyễn Ngọc Hải - 0862628224</span>
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto mt-20">
      <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-xl space-y-8 relative overflow-hidden">
        {/* Nút quay lại Trang chủ */}
        <button 
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-slate-400 hover:text-blue-600 font-medium transition-colors text-sm"
        >
          <ArrowLeft size={16} /> Quay lại trang chủ
        </button>

        <div className="text-center space-y-2">
          <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <LogIn size={32} />
          </div>
          <h2 className="text-2xl font-bold text-slate-800">Đăng nhập Hệ thống</h2>
          <p className="text-slate-500">Phòng Khoa học Công nghệ - UMP</p>
        </div>

        {error && !isForgotMode && (
          <div className="bg-rose-50 text-rose-600 px-4 py-3 rounded-lg flex items-center gap-3 text-sm border border-rose-100 animate-in shake-1">
            <AlertCircle size={18} />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-1">
            <label className="text-sm font-medium text-slate-700">Tên đăng nhập</label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input
                required
                type="text"
                className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                placeholder="Nhập tài khoản"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </div>
          </div>

          <div className="space-y-1">
            <div className="flex justify-between items-center">
              <label className="text-sm font-medium text-slate-700">Mật khẩu</label>
              <button 
                type="button"
                onClick={() => setIsForgotMode(true)}
                className="text-xs text-blue-600 hover:underline font-bold"
              >
                Quên mật khẩu?
              </button>
            </div>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input
                required
                type="password"
                className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                placeholder="Nhập mật khẩu"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-100 flex items-center justify-center gap-2"
          >
            Đăng nhập hệ thống
          </button>
        </form>

        <div className="text-center pt-4 border-t border-slate-100">
          <p className="text-sm text-slate-400">
            Hỗ trợ kỹ thuật: <br /> 
            <span className="text-blue-600 font-bold">Nguyễn Ngọc Hải - 0862628224</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
