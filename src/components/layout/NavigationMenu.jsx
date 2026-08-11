import React, { useState, useEffect } from 'react';
import { 
  Home, 
  Newspaper, 
  UserCheck, 
  BookOpen, 
  Video, 
  ShieldAlert, 
  Search, 
  ChevronDown, 
  Menu, 
  X,
  Clock,
  Eye,
  LogOut,
  User,
  Sliders
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export const NavigationMenu = ({ activeTab, setActiveTab, activeSubTab, setActiveSubTab, onOpenAuthModal, pageViews }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [currentTime, setCurrentTime] = useState('');
  const { user, profile, signOut, isAdmin, isTeacher } = useAuth();

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const options = { weekday: 'long', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit' };
      setCurrentTime(now.toLocaleDateString('vi-VN', options));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleNavClick = (tab, subTab = null) => {
    setActiveTab(tab);
    if (subTab) {
      setActiveSubTab(subTab);
    } else {
      setActiveSubTab(null);
    }
    setOpenDropdown(null);
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 bg-red-700 text-white shadow-md border-b border-red-800">
      <div className="max-w-7xl mx-auto px-4">
        
        {/* Main Navigation Row */}
        <div className="flex items-center justify-between h-14">
          
          {/* Mobile Menu Button */}
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-red-800 focus:outline-none"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center space-x-1 font-medium text-sm">
            
            {/* 1. Trang chủ */}
            <button
              onClick={() => handleNavClick('home')}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-md transition-all ${
                activeTab === 'home' ? 'bg-red-900 text-yellow-300 font-bold shadow-inner' : 'hover:bg-red-800 hover:text-yellow-200'
              }`}
            >
              <Home className="w-4 h-4" />
              <span>TRANG CHỦ</span>
            </button>

            {/* 2. Tin tức */}
            <button
              onClick={() => handleNavClick('news')}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-md transition-all ${
                activeTab === 'news' ? 'bg-red-900 text-yellow-300 font-bold shadow-inner' : 'hover:bg-red-800 hover:text-yellow-200'
              }`}
            >
              <Newspaper className="w-4 h-4" />
              <span>TIN TỨC</span>
            </button>

            {/* 3. Cuộc đời & Sự nghiệp (Dropdown) */}
            <div className="relative group" onMouseEnter={() => setOpenDropdown('biography')} onMouseLeave={() => setOpenDropdown(null)}>
              <button
                onClick={() => handleNavClick('biography', 'tieu-su')}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-md transition-all ${
                  activeTab === 'biography' ? 'bg-red-900 text-yellow-300 font-bold shadow-inner' : 'hover:bg-red-800 hover:text-yellow-200'
                }`}
              >
                <UserCheck className="w-4 h-4" />
                <span>CUỘC ĐỜI & SỰ NGHIỆP</span>
                <ChevronDown className="w-3.5 h-3.5" />
              </button>

              {openDropdown === 'biography' && (
                <div className="absolute left-0 w-64 bg-white text-gray-800 shadow-2xl rounded-lg py-2 border border-red-200 z-50 animate-fadeIn">
                  <button
                    onClick={() => handleNavClick('biography', 'tieu-su')}
                    className="w-full text-left px-4 py-2 text-sm hover:bg-red-50 hover:text-red-700 font-medium transition-colors"
                  >
                     Tiểu sử Hồ Chí Minh
                  </button>
                  <div className="border-t border-gray-100 my-1"></div>
                  <div className="px-4 py-1 text-xs font-bold text-red-700 uppercase tracking-wider bg-red-50/50">
                    Biên niên tiểu sử:
                  </div>
                  <button
                    onClick={() => handleNavClick('biography', 'que-huong')}
                    className="w-full text-left px-6 py-2 text-sm hover:bg-red-50 hover:text-red-700 transition-colors"
                  >
                    Quê hương & Truyền thống
                  </button>
                  <button
                    onClick={() => handleNavClick('biography', 'gia-dinh')}
                    className="w-full text-left px-6 py-2 text-sm hover:bg-red-50 hover:text-red-700 transition-colors"
                  >
                    Gia đình Bác Hồ
                  </button>
                  <button
                    onClick={() => handleNavClick('biography', 'tuoi-tho')}
                    className="w-full text-left px-6 py-2 text-sm hover:bg-red-50 hover:text-red-700 transition-colors"
                  >
                    Tuổi thơ Bác Hồ
                  </button>
                </div>
              )}
            </div>

            {/* 4. Tư tưởng, Đạo đức, Phong cách HCM (Dropdown) */}
            <div className="relative group" onMouseEnter={() => setOpenDropdown('ideology')} onMouseLeave={() => setOpenDropdown(null)}>
              <button
                onClick={() => handleNavClick('ideology', 'hanh-trinh')}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-md transition-all ${
                  activeTab === 'ideology' ? 'bg-red-900 text-yellow-300 font-bold shadow-inner' : 'hover:bg-red-800 hover:text-yellow-200'
                }`}
              >
                <BookOpen className="w-4 h-4" />
                <span>TƯ TƯỞNG & ĐẠO ĐỨC</span>
                <ChevronDown className="w-3.5 h-3.5" />
              </button>

              {openDropdown === 'ideology' && (
                <div className="absolute left-0 w-72 bg-white text-gray-800 shadow-2xl rounded-lg py-2 border border-red-200 z-50 animate-fadeIn">
                  <button
                    onClick={() => handleNavClick('ideology', 'hanh-trinh')}
                    className="w-full text-left px-4 py-2 text-sm hover:bg-red-50 hover:text-red-700 font-medium transition-colors"
                  >
                     Hành trình tìm đường cứu nước
                  </button>
                  <button
                    onClick={() => handleNavClick('ideology', 'dau-moc')}
                    className="w-full text-left px-4 py-2 text-sm hover:bg-red-50 hover:text-red-700 font-medium transition-colors"
                  >
                     Những dấu mốc lịch sử quan trọng
                  </button>

                  <div className="border-t border-gray-100 my-1"></div>
                  <div className="px-4 py-1 text-xs font-bold text-red-700 uppercase tracking-wider bg-red-50/50">
                    Tủ sách điện tử Hồ Chí Minh:
                  </div>
                  <button
                    onClick={() => handleNavClick('ideology', 'tac-pham-ve-bac')}
                    className="w-full text-left px-6 py-2 text-sm hover:bg-red-50 hover:text-red-700 transition-colors"
                  >
                    Tác phẩm về Hồ Chí Minh
                  </button>
                  <button
                    onClick={() => handleNavClick('ideology', 'bai-bao')}
                    className="w-full text-left px-6 py-2 text-sm hover:bg-red-50 hover:text-red-700 transition-colors"
                  >
                    Những bài báo Hồ Chí Minh
                  </button>
                  <button
                    onClick={() => handleNavClick('ideology', 'tac-pham-cua-bac')}
                    className="w-full text-left px-6 py-2 text-sm hover:bg-red-50 hover:text-red-700 transition-colors"
                  >
                    Tác phẩm Hồ Chí Minh
                  </button>
                </div>
              )}
            </div>

            {/* 5. Video về Bác */}
            <button
              onClick={() => handleNavClick('videos')}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-md transition-all ${
                activeTab === 'videos' ? 'bg-red-900 text-yellow-300 font-bold shadow-inner' : 'hover:bg-red-800 hover:text-yellow-200'
              }`}
            >
              <Video className="w-4 h-4" />
              <span>TƯ LIỆU VIDEO</span>
            </button>

            {/* 6. Admin / Quản trị */}
            <button
              onClick={() => {
                if (user) {
                  handleNavClick('admin');
                } else {
                  onOpenAuthModal();
                }
              }}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-md transition-all ${
                activeTab === 'admin' ? 'bg-yellow-400 text-red-900 font-extrabold shadow' : 'bg-red-900/60 hover:bg-yellow-400 hover:text-red-900 text-yellow-300'
              }`}
            >
              <ShieldAlert className="w-4 h-4" />
              <span>{user ? (isAdmin ? 'QUẢN TRỊ (ADMIN)' : 'PORTAL GIÁO VIÊN') : 'ĐĂNG NHẬP ADMIN'}</span>
            </button>

          </div>

          {/* Right Action Controls: Search & Auth Status */}
          <div className="flex items-center gap-3">
            {/* Real-time page view counter badge */}
            <div className="hidden lg:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-red-900/80 text-yellow-300 text-xs font-semibold border border-yellow-400/30">
              <Eye className="w-3.5 h-3.5 text-yellow-400" />
              <span>Lượt xem: <strong className="text-white">{pageViews}</strong></span>
            </div>

            {user ? (
              <div className="flex items-center gap-2">
                <span className="hidden sm:inline text-xs font-medium text-amber-200">
                  {profile?.full_name || user.email} ({profile?.role?.toUpperCase() || 'TEACHER'})
                </span>
                <button
                  onClick={signOut}
                  title="Đăng xuất"
                  className="p-1.5 rounded-full hover:bg-red-800 text-white transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button
                onClick={onOpenAuthModal}
                className="px-3 py-1.5 text-xs font-bold bg-yellow-400 text-red-900 hover:bg-yellow-300 rounded-md shadow transition-transform active:scale-95"
              >
                ĐĂNG NHẬP
              </button>
            )}
          </div>

        </div>

        {/* Sub-bar with Live Date Time and Fast Search */}
        <div className="bg-red-800/90 text-amber-100 px-4 py-1.5 flex flex-col sm:flex-row items-center justify-between text-xs border-t border-red-600/50 gap-2">
          <div className="flex items-center gap-2">
            <Clock className="w-3.5 h-3.5 text-yellow-400" />
            <span className="font-medium">{currentTime || 'Thứ hai, 10/08/2026'}</span>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <span className="text-yellow-300 font-bold hidden md:inline">THPT VÕ TRƯỜNG TOẢN</span>
            <div className="relative w-full sm:w-48">
              <input
                type="text"
                placeholder="Tìm kiếm tài liệu..."
                className="w-full bg-red-950/60 text-white text-xs pl-7 pr-3 py-1 rounded-full border border-red-500/50 focus:outline-none focus:border-yellow-400 placeholder-red-300/70"
              />
              <Search className="w-3.5 h-3.5 text-red-300 absolute left-2 top-1.5" />
            </div>
          </div>
        </div>

      </div>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-red-900 text-white border-t border-red-700 py-3 px-4 space-y-2">
          <button onClick={() => handleNavClick('home')} className="block w-full text-left py-2 font-bold hover:text-yellow-300">TRANG CHỦ</button>
          <button onClick={() => handleNavClick('news')} className="block w-full text-left py-2 font-bold hover:text-yellow-300">TIN TỨC</button>
          
          <div className="border-t border-red-800 pt-2">
            <div className="font-bold text-yellow-400 mb-1">CUỘC ĐỜI & SỰ NGHIỆP:</div>
            <button onClick={() => handleNavClick('biography', 'tieu-su')} className="block pl-4 py-1.5 text-sm hover:text-yellow-300">• Tiểu sử Hồ Chí Minh</button>
            <button onClick={() => handleNavClick('biography', 'que-huong')} className="block pl-4 py-1.5 text-sm hover:text-yellow-300">• Quê hương & Gia đình</button>
            <button onClick={() => handleNavClick('biography', 'tuoi-tho')} className="block pl-4 py-1.5 text-sm hover:text-yellow-300">• Tuổi thơ Bác Hồ</button>
          </div>

          <div className="border-t border-red-800 pt-2">
            <div className="font-bold text-yellow-400 mb-1">TƯ TƯỞNG & ĐẠO ĐỨC:</div>
            <button onClick={() => handleNavClick('ideology', 'hanh-trinh')} className="block pl-4 py-1.5 text-sm hover:text-yellow-300">• Hành trình cứu nước</button>
            <button onClick={() => handleNavClick('ideology', 'tac-pham-ve-bac')} className="block pl-4 py-1.5 text-sm hover:text-yellow-300">• Tủ sách điện tử Hồ Chí Minh</button>
          </div>

          <button onClick={() => handleNavClick('videos')} className="block w-full text-left py-2 font-bold hover:text-yellow-300">TƯ LIỆU VIDEO</button>
          <button onClick={() => { if(user) handleNavClick('admin'); else onOpenAuthModal(); }} className="block w-full text-left py-2 font-bold text-yellow-300">HỆ THỐNG QUẢN TRỊ (ADMIN)</button>
        </div>
      )}
    </nav>
  );
};
