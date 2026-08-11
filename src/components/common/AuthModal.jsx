import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { ShieldCheck, Mail, Lock, User, Sparkles, X } from 'lucide-react';

export const AuthModal = ({ isOpen, onClose }) => {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [role, setRole] = useState('teacher');
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [loading, setLoading] = useState(false);

  const { signIn, signUp } = useAuth();

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');
    setLoading(true);

    try {
      if (isSignUp) {
        await signUp(email, password, fullName, role);
        setSuccessMsg('Đăng ký tài khoản thành công! Vui lòng kiểm tra Email xác thực hoặc đăng nhập ngay.');
      } else {
        await signIn(email, password);
        onClose();
      }
    } catch (err) {
      setErrorMsg(err.message || 'Thao tác thất bại. Vui lòng kiểm tra lại thông tin.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-md w-full overflow-hidden shadow-2xl relative animate-fadeIn border border-yellow-400/40">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-red-800 via-red-700 to-red-900 text-white p-6 text-center relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-white/80 hover:text-white bg-black/20 w-8 h-8 rounded-full flex items-center justify-center"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="w-12 h-12 rounded-full bg-yellow-400/20 text-yellow-300 mx-auto mb-2 flex items-center justify-center border border-yellow-400/30">
            <ShieldCheck className="w-6 h-6 text-yellow-400" />
          </div>
          <h3 className="text-xl font-extrabold font-serif text-yellow-300">
            {isSignUp ? 'ĐĂNG KÝ TÀI KHOẢN MỚI' : 'ĐĂNG NHẬP HỆ THỐNG'}
          </h3>
          <p className="text-xs text-amber-100 mt-1">Cổng đăng nhập Quản lý & Giáo viên THPT Võ Trường Toản</p>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          
          {errorMsg && (
            <div className="p-3 bg-red-100 text-red-900 text-xs font-bold rounded-xl border border-red-300">
              {errorMsg}
            </div>
          )}

          {successMsg && (
            <div className="p-3 bg-green-100 text-green-900 text-xs font-bold rounded-xl border border-green-300">
              {successMsg}
            </div>
          )}

          {isSignUp && (
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Họ và Tên (*)</label>
              <div className="relative">
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Nguyễn Văn A..."
                  className="w-full pl-9 pr-3 py-2.5 text-xs border border-gray-300 rounded-xl focus:outline-none focus:border-red-700"
                />
                <User className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">Email (*)</label>
            <div className="relative">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="teacher@votruongtoan.edu.vn"
                className="w-full pl-9 pr-3 py-2.5 text-xs border border-gray-300 rounded-xl focus:outline-none focus:border-red-700"
              />
              <Mail className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">Mật khẩu (*)</label>
            <div className="relative">
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-9 pr-3 py-2.5 text-xs border border-gray-300 rounded-xl focus:outline-none focus:border-red-700"
              />
              <Lock className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
            </div>
          </div>

          {isSignUp && (
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Đăng ký Vai trò (*)</label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full p-2.5 text-xs border border-gray-300 rounded-xl focus:outline-none focus:border-red-700"
              >
                <option value="teacher">Giáo viên (Teacher)</option>
                <option value="admin">Quản trị viên (Admin)</option>
              </select>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-red-700 text-yellow-300 font-bold text-xs rounded-xl hover:bg-red-800 transition-colors shadow-md disabled:opacity-50"
          >
            {loading ? 'Đang xử lý...' : isSignUp ? 'TẠO TÀI KHOẢN MỚI' : 'ĐĂNG NHẬP NGAY'}
          </button>

          <div className="text-center pt-2 border-t border-gray-100">
            <button
              type="button"
              onClick={() => setIsSignUp(!isSignUp)}
              className="text-xs font-bold text-red-700 hover:underline"
            >
              {isSignUp ? 'Đã có tài khoản? Đăng nhập' : 'Chưa có tài khoản? Đăng ký tại đây'}
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};
