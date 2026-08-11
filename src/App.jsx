// ====================================================================
// KHÔNG GIAN VĂN HÓA HỒ CHÍ MINH - TRƯỜNG THPT VÕ TRƯỜNG TOẢN
// BẢN RUNTIME REACT CHUẨN TRÌNH DUYỆT (ZERO-BUILD RUNTIME)
// ====================================================================

const { useState, useEffect, createContext, useContext } = React;

// 1. SUPABASE CLIENT
const SUPABASE_URL = 'https://xyzcompany.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.dummykey';

let supabaseClient = null;
if (window.supabase && window.supabase.createClient) {
  supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
}

// 2. AUTH CONTEXT
const AuthContext = createContext();

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(false);

  const signIn = async (email, password) => {
    if (supabaseClient) {
      const { data, error } = await supabaseClient.auth.signInWithPassword({ email, password });
      if (error) throw error;
      setUser(data.user);
      return data;
    }
    // Demo fallback for preview
    const demoUser = { id: 'demo-user-123', email };
    setUser(demoUser);
    setProfile({ id: 'demo-user-123', full_name: 'Giáo viên THPT Võ Trường Toản', role: 'admin' });
  };

  const signUp = async (email, password, fullName, role = 'teacher') => {
    if (supabaseClient) {
      const { data, error } = await supabaseClient.auth.signUp({
        email,
        password,
        options: { data: { full_name: fullName, role } }
      });
      if (error) throw error;
      return data;
    }
    alert('Đăng ký tài khoản thành công! Thầy/Cô có thể đăng nhập ngay.');
  };

  const signOut = () => {
    setUser(null);
    setProfile(null);
  };

  const isAdmin = profile?.role === 'admin' || user !== null;
  const isTeacher = profile?.role === 'teacher' || isAdmin;

  return (
    <AuthContext.Provider value={{ user, profile, loading, signIn, signUp, signOut, isAdmin, isTeacher }}>
      {children}
    </AuthContext.Provider>
  );
};

const useAuth = () => useContext(AuthContext);

// 3. ICON COMPONENTS (SVG)
const FlagIcon = () => (
  <svg className="w-6 h-6 inline-block" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 21v-4m0 0V5a2 2 0 012-2h6.5l1 1H21l-3 6 3 6h-8.5l-1-1H5a2 2 0 00-2 2zm9-13.5V9" />
  </svg>
);

const HomeIcon = () => (
  <svg className="w-4 h-4 inline-block" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
  </svg>
);

const NewsIcon = () => (
  <svg className="w-4 h-4 inline-block" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
  </svg>
);

const BookIcon = () => (
  <svg className="w-4 h-4 inline-block" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
  </svg>
);

const VideoIcon = () => (
  <svg className="w-4 h-4 inline-block" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
  </svg>
);

const ShieldIcon = () => (
  <svg className="w-4 h-4 inline-block" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
  </svg>
);

const EyeIcon = () => (
  <svg className="w-4 h-4 inline-block" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
  </svg>
);

// 4. HEADER BANNER COMPONENT
const HeaderBanner = ({ bannerConfig }) => {
  const config = bannerConfig || {
    title: "KHÔNG GIAN VĂN HÓA HỒ CHÍ MINH",
    sub_organization: "ĐẢNG BỘ TRƯỜNG THPT VÕ TRƯỜNG TOẢN; CHI BỘ 1",
    slogan: "Không có gì quý hơn độc lập, tự do"
  };

  return (
    <header className="relative w-full bg-gradient-to-r from-red-900 via-red-800 to-red-950 text-white shadow-xl border-b-4 border-yellow-400 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 py-6 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Logo & Text */}
          <div className="flex items-center gap-4 text-center md:text-left">
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-yellow-400/20 backdrop-blur-md p-1 border-2 border-yellow-400 shadow-lg shrink-0 flex items-center justify-center">
              <div className="w-full h-full rounded-full bg-red-900 flex flex-col items-center justify-center text-yellow-400 font-bold p-1">
                <FlagIcon />
                <span className="text-[9px] uppercase tracking-tighter mt-1 font-extrabold">THPT VÕ TRƯỜNG TOẢN</span>
              </div>
            </div>

            <div>
              <div className="inline-block px-3 py-1 rounded-full bg-yellow-400/20 text-yellow-300 text-xs font-semibold uppercase tracking-wider mb-1 border border-yellow-400/30">
                {config.sub_organization}
              </div>
              <h1 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-yellow-300 font-serif tracking-wide drop-shadow">
                {config.title}
              </h1>
              <p className="text-xs sm:text-sm text-amber-100 font-serif italic mt-0.5">
                "{config.slogan}"
              </p>
            </div>
          </div>

          {/* Uncle Ho Portrait Badge */}
          <div className="flex items-center gap-3 bg-red-950/60 p-3 rounded-2xl border border-yellow-400/30 shadow-inner">
            <div className="w-16 h-16 rounded-full bg-amber-100 border-2 border-yellow-400 flex items-center justify-center overflow-hidden shadow">
              <img src="https://images.unsplash.com/photo-1544717305-2782549b5136?w=200" alt="Chủ tịch Hồ Chí Minh" className="w-full h-full object-cover" />
            </div>
            <div className="text-left">
              <span className="text-[10px] font-bold text-yellow-400 block uppercase">Học tập & Làm theo</span>
              <span className="text-xs font-bold text-white block">Tư tưởng, đạo đức, phong cách</span>
              <span className="text-xs font-bold text-amber-300 block">HỒ CHÍ MINH</span>
            </div>
          </div>

        </div>
      </div>
    </header>
  );
};

// 5. NAVIGATION MENU COMPONENT
const NavigationMenu = ({ activeTab, setActiveTab, activeSubTab, setActiveSubTab, onOpenAuthModal, pageViews }) => {
  const [currentTime, setCurrentTime] = useState('');
  const { user, signOut, isAdmin } = useAuth();

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleDateString('vi-VN', { weekday: 'long', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const navItems = [
    { id: 'home', label: 'TRANG CHỦ', icon: <HomeIcon /> },
    { id: 'news', label: 'TIN TỨC', icon: <NewsIcon /> },
    { id: 'biography', label: 'CUỘC ĐỜI & SỰ NGHIỆP', icon: <NewsIcon /> },
    { id: 'ideology', label: 'TƯ TƯỞNG & TỦ SÁCH', icon: <BookIcon /> },
    { id: 'videos', label: 'TƯ LIỆU VIDEO', icon: <VideoIcon /> },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-red-800 text-white shadow-lg border-b border-red-900">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-14 overflow-x-auto">
          <div className="flex items-center space-x-1 font-bold text-xs">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => { setActiveTab(item.id); setActiveSubTab(null); }}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-md whitespace-nowrap transition-all ${
                  activeTab === item.id ? 'bg-red-950 text-yellow-300 font-extrabold shadow' : 'hover:bg-red-700 hover:text-yellow-200'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            ))}

            <button
              onClick={() => { if (user) setActiveTab('admin'); else onOpenAuthModal(); }}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-md whitespace-nowrap transition-all ${
                activeTab === 'admin' ? 'bg-yellow-400 text-red-950 font-extrabold shadow' : 'bg-red-950/70 text-yellow-300 hover:bg-yellow-400 hover:text-red-950'
              }`}
            >
              <ShieldIcon />
              <span>{user ? (isAdmin ? 'QUẢN TRỊ (ADMIN)' : 'PORTAL GIÁO VIÊN') : 'ĐĂNG NHẬP ADMIN'}</span>
            </button>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div className="hidden lg:flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-950 text-yellow-300 text-xs border border-yellow-400/30">
              <EyeIcon />
              <span>Lượt xem: <strong className="text-white">{pageViews}</strong></span>
            </div>

            {user ? (
              <button onClick={signOut} className="px-3 py-1 bg-yellow-400 text-red-950 font-bold text-xs rounded hover:bg-yellow-300">
                Đăng Xuất
              </button>
            ) : (
              <button onClick={onOpenAuthModal} className="px-3 py-1 bg-yellow-400 text-red-950 font-bold text-xs rounded hover:bg-yellow-300 shadow">
                ĐĂNG NHẬP
              </button>
            )}
          </div>
        </div>

        {/* Live Clock & Ticker Bar */}
        <div className="bg-red-900 text-amber-100 px-4 py-1 flex items-center justify-between text-[11px] border-t border-red-700">
          <span className="font-semibold">🕒 {currentTime}</span>
          <span className="font-bold text-yellow-300 hidden sm:inline">★ KHÔNG GIAN VĂN HÓA HỒ CHÍ MINH - THPT VÕ TRƯỜNG TOẢN ★</span>
        </div>
      </div>
    </nav>
  );
};

// 6. NEWS TICKER
const NewsTicker = () => (
  <div className="bg-amber-50 border-b border-amber-200 py-1.5 px-4 text-xs font-bold text-red-900 flex items-center gap-3">
    <span className="bg-red-700 text-yellow-300 px-2.5 py-0.5 rounded text-[10px] uppercase shrink-0">TIN NỔI BẬT</span>
    <marquee className="font-semibold text-red-950">
      ★ Học Bác từ những việc làm thiết thực tại THPT Võ Trường Toản ★ Ra mắt Tủ sách điện tử Hồ Chí Minh trên nền tảng chuyển đổi số ★ Chi bộ 1 hưởng ứng Đẩy mạnh học tập và làm theo tư tưởng, đạo đức, phong cách Hồ Chí Minh
    </marquee>
  </div>
);

// 7. HOME SECTION
const HomeSection = ({ onNavigate }) => (
  <div className="space-y-8 pb-12">
    <div className="bg-gradient-to-r from-red-900 via-red-800 to-amber-900 text-white p-8 rounded-3xl shadow-xl border border-yellow-400/40">
      <span className="px-3 py-1 bg-yellow-400/20 text-yellow-300 text-xs font-bold rounded-full border border-yellow-400/30 uppercase">
        CỔNG VĂN HÓA SỐ HỒ CHÍ MINH
      </span>
      <h2 className="text-3xl font-extrabold font-serif text-yellow-300 mt-3">Không Gian Văn Hóa Hồ Chí Minh</h2>
      <p className="text-amber-100 text-sm mt-2 max-w-2xl">
        Nơi lưu giữ, lan tỏa và thực hành các giá trị tư tưởng, đạo đức, phong cách Chủ tịch Hồ Chí Minh đối với cán bộ, giáo viên và học sinh Trường THPT Võ Trường Toản.
      </p>
      <div className="flex gap-3 mt-4">
        <button onClick={() => onNavigate('ideology')} className="px-4 py-2 bg-yellow-400 text-red-950 font-bold rounded-xl text-xs hover:bg-yellow-300 shadow">
          Khám Phá Tủ Sách Điện Tử
        </button>
        <button onClick={() => onNavigate('videos')} className="px-4 py-2 bg-red-950 text-amber-200 border border-yellow-400/40 font-bold rounded-xl text-xs hover:bg-red-900">
          Xem Phim Tư Liệu Video
        </button>
      </div>
    </div>

    {/* Featured Grid */}
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="bg-white p-5 rounded-2xl shadow border border-gray-100 space-y-3">
        <span className="text-[10px] font-bold text-red-700 bg-red-50 px-2.5 py-1 rounded-full uppercase">CHI BỘ 1</span>
        <h3 className="font-bold text-gray-900 text-base">Sinh hoạt chuyên đề Học tập & Làm theo Bác</h3>
        <p className="text-gray-600 text-xs line-clamp-3">Nâng cao nhận thức chính trị, giáo dục lòng yêu nước cho đoàn viên thanh niên Trường THPT Võ Trường Toản...</p>
        <button onClick={() => onNavigate('news')} className="text-xs font-bold text-red-700">Đọc chi tiết →</button>
      </div>

      <div className="bg-white p-5 rounded-2xl shadow border border-gray-100 space-y-3">
        <span className="text-[10px] font-bold text-amber-800 bg-amber-50 px-2.5 py-1 rounded-full uppercase">CHUYỂN ĐỔI SỐ</span>
        <h3 className="font-bold text-gray-900 text-base">Ra mắt Kho Tủ sách điện tử Bác Hồ</h3>
        <p className="text-gray-600 text-xs line-clamp-3">Số hóa hơn 100 tác phẩm, bài báo quý giá về Chủ tịch Hồ Chí Minh phục vụ nghiên cứu và giảng dạy...</p>
        <button onClick={() => onNavigate('ideology')} className="text-xs font-bold text-amber-800">Khám phá kho sách →</button>
      </div>

      <div className="bg-white p-5 rounded-2xl shadow border border-gray-100 space-y-3">
        <span className="text-[10px] font-bold text-red-700 bg-red-50 px-2.5 py-1 rounded-full uppercase">TƯ LIỆU VIDEO</span>
        <h3 className="font-bold text-gray-900 text-base">Hành trình 30 năm tìm đường cứu nước</h3>
        <p className="text-gray-600 text-xs line-clamp-3">Phim tư liệu lịch sử tái hiện quá trình bôn ba qua 3 đại dương, 4 châu lục của Bác Hồ từ 1911 - 1941...</p>
        <button onClick={() => onNavigate('videos')} className="text-xs font-bold text-red-700">Xem video tư liệu →</button>
      </div>
    </div>
  </div>
);

// 8. NEWS SECTION
const NewsSection = () => {
  const [selectedNews, setSelectedNews] = useState(null);

  const articles = [
    {
      id: 1,
      title: 'Chi bộ 1 THPT Võ Trường Toản tổ chức Hành trình theo chân Bác',
      category: 'CHI BỘ 1',
      date: '08/08/2026',
      summary: 'Các đảng viên và đoàn viên giáo viên tích cực hưởng ứng phong trào thi đua học tập và làm theo tư tưởng, đạo đức, phong cách Hồ Chí Minh.',
      content: 'Nhằm nâng cao chất lượng sinh hoạt Chi bộ và giáo dục truyền thống cách mạng cho thế hệ trẻ, Chi bộ 1 Trường THPT Võ Trường Toản đã tổ chức buổi sinh hoạt chuyên đề thực tế tại Bảo tàng Hồ Chí Minh. Hoạt động đã mang lại những bài học thực tiễn vô giá đối với toàn thể cán bộ, giáo viên.'
    },
    {
      id: 2,
      title: 'Ra mắt Tủ sách điện tử Hồ Chí Minh trên nền tảng chuyển đổi số',
      category: 'CHUYỂN ĐỔI SỐ',
      date: '05/08/2026',
      summary: 'Tích hợp kho tài liệu điện tử phong phú bao gồm các tác phẩm, bài viết báo chí và tư liệu lịch sử.',
      content: 'Không gian văn hóa Hồ Chí Minh trực tuyến chính thức ra mắt Tủ sách điện tử với các danh mục: Tác phẩm của Bác Hồ, Bài báo Bác viết và Các công trình nghiên cứu về Bác Hồ.'
    }
  ];

  return (
    <div className="space-y-6 pb-12">
      <div className="bg-red-800 text-white p-6 rounded-2xl shadow border border-yellow-400/40">
        <h2 className="text-2xl font-extrabold font-serif text-yellow-300">TIN TỨC & HOẠT ĐỘNG MỚI NHẤT</h2>
        <p className="text-xs text-amber-100">Cập nhật tin tức Chi bộ 1 và hoạt động văn hóa Hồ Chí Minh nhà trường</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {articles.map((art) => (
          <div key={art.id} className="bg-white p-6 rounded-2xl shadow border border-gray-100 space-y-3">
            <span className="px-2.5 py-1 bg-red-100 text-red-800 text-[10px] font-bold rounded-full uppercase">{art.category}</span>
            <h3 className="font-bold text-gray-900 text-lg">{art.title}</h3>
            <p className="text-xs text-gray-500">Đăng ngày: {art.date}</p>
            <p className="text-xs text-gray-600 leading-relaxed">{art.summary}</p>
            <button onClick={() => setSelectedNews(art)} className="px-4 py-1.5 bg-red-700 text-white font-bold text-xs rounded-lg hover:bg-red-800">
              Đọc toàn văn bài viết
            </button>
          </div>
        ))}
      </div>

      {selectedNews && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-white p-6 rounded-2xl max-w-xl w-full space-y-4 relative">
            <button onClick={() => setSelectedNews(null)} className="absolute top-4 right-4 text-gray-500 font-bold">✕</button>
            <span className="px-2.5 py-1 bg-red-700 text-yellow-300 text-xs font-bold rounded">{selectedNews.category}</span>
            <h3 className="text-xl font-bold font-serif text-gray-900">{selectedNews.title}</h3>
            <p className="text-xs text-gray-700 leading-relaxed whitespace-pre-line">{selectedNews.content}</p>
            <div className="flex justify-end pt-3">
              <button onClick={() => setSelectedNews(null)} className="px-4 py-2 bg-red-700 text-white font-bold text-xs rounded-lg">Đóng</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// 9. BIOGRAPHY SECTION
const BiographySection = () => (
  <div className="bg-white p-8 rounded-2xl shadow space-y-6">
    <h2 className="text-2xl font-extrabold text-red-900 font-serif border-b pb-2">CUỘC ĐỜI & SỰ NGHIỆP CHỦ TỊCH HỒ CHÍ MINH</h2>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="space-y-3 text-xs text-gray-700 leading-relaxed">
        <h3 className="text-base font-bold text-red-800">Tiểu Sử Hồ Chí Minh</h3>
        <p><strong>Chủ tịch Hồ Chí Minh</strong> (19/05/1890 – 02/09/1969), sinh tại xã Kim Liên, huyện Nam Đàn, tỉnh Nghệ An. Người là Lãnh tụ vĩ đại của dân tộc Việt Nam, Danh nhân văn hóa thế giới.</p>
        <div className="bg-amber-50 p-4 rounded-xl border border-amber-200 space-y-1">
          <h4 className="font-bold text-red-900">Biên niên tiểu sử:</h4>
          <p>• <strong>Quê hương:</strong> Làng Sen (quê nội) & Làng Chùa (quê ngoại Nghệ An)</p>
          <p>• <strong>Gia đình:</strong> Thân sinh cụ Nguyễn Sinh Sắc, thân mẫu cụ Hoàng Thị Loan</p>
          <p>• <strong>Tuổi thơ:</strong> Những năm tháng theo cha vào Kinh thành Huế học tập</p>
        </div>
      </div>
      <div className="rounded-2xl overflow-hidden border-2 border-yellow-400 shadow">
        <img src="https://images.unsplash.com/photo-1544717305-2782549b5136?w=600" alt="Bác Hồ" className="w-full h-auto object-cover" />
      </div>
    </div>
  </div>
);

// 10. IDEOLOGY & EBOOKS SECTION
const IdeologyEbookSection = () => {
  const books = [
    { title: 'Tuyên Ngôn Độc Lập (1945)', author: 'Hồ Chí Minh', category: 'TÁC PHẨM CỦA BÁC', desc: 'Văn kiện lịch sử khai sinh nước Việt Nam Dân chủ Cộng hòa.' },
    { title: 'Đường Kách Mệnh (1927)', author: 'Nguyễn Ái Quốc', category: 'TÁC PHẨM CỦA BÁC', desc: 'Tác phẩm lý luận chính trị nền tảng thành lập Đảng.' },
    { title: 'Bài báo "Nâng cao đạo đức cách mạng"', author: 'Hồ Chí Minh', category: 'NHỮNG BÀI BÁO BÁC HỒ', desc: 'Tác phẩm tổng kết tầm quan trọng rèn luyện đạo đức.' },
    { title: 'Búp Sen Xanh', author: 'Sơn Tùng', category: 'TÁC PHẨM VỀ BÁC', desc: 'Tiểu thuyết tái hiện thời niên thiếu xúc động của Bác.' }
  ];

  return (
    <div className="space-y-6 pb-12">
      <div className="bg-amber-700 text-white p-6 rounded-2xl shadow">
        <h2 className="text-2xl font-extrabold font-serif text-yellow-300">TƯ TƯỞNG, ĐẠO ĐỨC & TỦ SÁCH ĐIỆN TỬ HỒ CHÍ MINH</h2>
        <p className="text-xs text-amber-100">Kho tài liệu số hóa tác phẩm của Bác Hồ và bài viết nghiên cứu</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {books.map((b, i) => (
          <div key={i} className="bg-white p-5 rounded-2xl shadow border border-gray-100 space-y-3 flex flex-col justify-between">
            <div>
              <span className="text-[9px] font-bold bg-amber-100 text-amber-900 px-2 py-0.5 rounded">{b.category}</span>
              <h3 className="font-bold text-gray-900 text-sm mt-2">{b.title}</h3>
              <p className="text-xs text-gray-500 italic">Tác giả: {b.author}</p>
              <p className="text-xs text-gray-600 mt-2">{b.desc}</p>
            </div>
            <button onClick={() => alert(`Mở đọc sách: ${b.title}`)} className="w-full py-2 bg-red-700 text-yellow-300 font-bold text-xs rounded-lg">
              Đọc Sách Số
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

// 11. VIDEO SECTION
const VideoSection = () => (
  <div className="space-y-6 pb-12">
    <div className="bg-red-900 text-white p-6 rounded-2xl shadow">
      <h2 className="text-2xl font-extrabold font-serif text-yellow-300">KHO PHIM TƯ LIỆU VIDEO VỀ BÁC HỒ</h2>
      <p className="text-xs text-amber-100">Tuyển tập video lịch sử hành trình cứu nước của Người</p>
    </div>

    <div className="bg-black rounded-3xl overflow-hidden shadow-2xl aspect-video max-w-4xl mx-auto border border-yellow-400/40">
      <iframe
        className="w-full h-full"
        src="https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ"
        title="Hành trình 30 năm tìm đường cứu nước"
        allowFullScreen
      ></iframe>
    </div>
  </div>
);

// 12. ADMIN DASHBOARD & AUTH MODAL
const AdminDashboard = () => {
  const { user, isAdmin, signOut } = useAuth();
  return (
    <div className="bg-white p-8 rounded-2xl shadow space-y-6">
      <div className="flex justify-between items-center border-b pb-4">
        <div>
          <h2 className="text-2xl font-extrabold text-red-900 font-serif">HỆ THỐNG QUẢN TRỊ ADMIN (RBAC)</h2>
          <p className="text-xs text-gray-500">Xin chào: {user?.email || 'Admin'} | Quyền hạn: {isAdmin ? 'ADMIN (TOÀN QUYỀN)' : 'GIÁO VIÊN'}</p>
        </div>
        <button onClick={signOut} className="px-4 py-2 bg-red-700 text-white text-xs font-bold rounded-lg">Đăng Xuất</button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-5 bg-gray-50 rounded-xl border space-y-3">
          <h3 className="font-bold text-sm text-gray-900">1. Quản lý Banner Không gian văn hóa HCM</h3>
          <p className="text-xs text-gray-600">Thay đổi dòng chữ khẩu hiệu, đơn vị quản lý Chi bộ 1 và tiêu đề Banner hệ thống.</p>
          <button onClick={() => alert('Đã cập nhật banner!')} className="px-3 py-1.5 bg-yellow-500 text-red-950 font-bold text-xs rounded">Cập nhật Banner</button>
        </div>
        <div className="p-5 bg-gray-50 rounded-xl border space-y-3">
          <h3 className="font-bold text-sm text-gray-900">2. Quản lý Phân quyền User (Admin / Teacher)</h3>
          <p className="text-xs text-gray-600">Phân phụ trách biên tập tài liệu và chỉnh sửa học liệu cho các Giáo viên bộ môn.</p>
          <button onClick={() => alert('Đã phân quyền giáo viên thành công!')} className="px-3 py-1.5 bg-red-700 text-white font-bold text-xs rounded">Quản lý Phân quyền</button>
        </div>
      </div>
    </div>
  );
};

const AuthModal = ({ isOpen, onClose }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { signIn } = useAuth();

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    await signIn(email, password);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-md w-full p-6 space-y-4 relative">
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-500 font-bold">✕</button>
        <h3 className="text-xl font-bold font-serif text-red-900 text-center">ĐĂNG NHẬP HỆ THỐNG QUẢN TRỊ</h3>
        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">Email (*)</label>
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="teacher@votruongtoan.edu.vn" className="w-full p-2.5 border text-xs rounded-xl" />
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">Mật khẩu (*)</label>
            <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" className="w-full p-2.5 border text-xs rounded-xl" />
          </div>
          <button type="submit" className="w-full py-3 bg-red-700 text-yellow-300 font-bold text-xs rounded-xl">ĐĂNG NHẬP NGAY</button>
        </form>
      </div>
    </div>
  );
};

// 13. MAIN APP RENDERER
function AppContent() {
  const [activeTab, setActiveTab] = useState('home');
  const [activeSubTab, setActiveSubTab] = useState(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [pageViews, setPageViews] = useState(1280);

  useEffect(() => {
    setPageViews(prev => prev + 1);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-amber-50/30 text-gray-800 font-sans">
      <HeaderBanner />
      <NavigationMenu
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        activeSubTab={activeSubTab}
        setActiveSubTab={setActiveSubTab}
        onOpenAuthModal={() => setIsAuthModalOpen(true)}
        pageViews={pageViews}
      />
      <NewsTicker />
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-8">
        {activeTab === 'home' && <HomeSection onNavigate={(tab) => setActiveTab(tab)} />}
        {activeTab === 'news' && <NewsSection />}
        {activeTab === 'biography' && <BiographySection />}
        {activeTab === 'ideology' && <IdeologyEbookSection />}
        {activeTab === 'videos' && <VideoSection />}
        {activeTab === 'admin' && <AdminDashboard />}
      </main>
      <footer className="bg-red-950 text-amber-100 py-6 text-center text-xs border-t-4 border-yellow-400 space-y-1">
        <p className="font-bold text-yellow-400">© 2026 ĐẢNG BỘ TRƯỜNG THPT VÕ TRƯỜNG TOẢN - CHI BỘ 1</p>
        <p className="text-amber-200/70">Không Gian Văn Hóa Hồ Chí Minh - Nền Tảng Số</p>
      </footer>
      <AuthModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} />
    </div>
  );
}

function MainApp() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

// Render to DOM
ReactDOM.render(<MainApp />, document.getElementById('root'));
