import React, { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabaseClient';
import { Newspaper, Calendar, Tag, Search, Clock, Eye, Sparkles, Filter, ChevronRight } from 'lucide-react';

export const NewsSection = () => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedArticle, setSelectedArticle] = useState(null);

  useEffect(() => {
    fetchNews();
  }, []);

  const fetchNews = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('articles')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      if (data && data.length > 0) {
        setArticles(data);
      } else {
        // Sample baseline data if DB has no records yet
        setArticles([
          {
            id: 'art-1',
            title: 'Chi bộ 1 THPT Võ Trường Toản tổ chức Hành trình theo chân Bác',
            summary: 'Các đảng viên và đoàn viên giáo viên tích cực hưởng ứng phong trào thi đua học tập và làm theo tư tưởng, đạo đức, phong cách Hồ Chí Minh.',
            content: 'Nội dung chi tiết: Vào ngày 19/05 vừa qua, Chi bộ 1 Trường THPT Võ Trường Toản đã tổ chức buổi sinh hoạt chuyên đề thực tế tại Bảo tàng Hồ Chí Minh - Chi nhánh TP. Hồ Chí Minh. Các hoạt động đã tạo động lực cho cán bộ giáo viên nâng cao phẩm chất nhà giáo, gương mẫu trong chuyên môn...',
            category: 'CHI BỘ 1',
            image_url: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=800',
            created_at: new Date().toISOString()
          },
          {
            id: 'art-2',
            title: 'Ra mắt Tủ sách điện tử Hồ Chí Minh trên nền tảng chuyển đổi số',
            summary: 'Tích hợp kho tài liệu điện tử phong phú bao gồm các tác phẩm, bài viết báo chí và tư liệu lịch sử về Bác Hồ.',
            content: 'Nhằm đẩy mạnh ứng dụng công nghệ thông tin trong tuyên truyền và giảng dạy, Không gian văn hóa Hồ Chí Minh trực tuyến của nhà trường chính thức tích hợp Tủ sách điện tử với hơn 100 đầu sách quý...',
            category: 'CHUYỂN ĐỔI SỐ',
            image_url: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=800',
            created_at: new Date(Date.now() - 86400000).toISOString()
          },
          {
            id: 'art-3',
            title: 'Cuộc thi thiết kế bài giảng điện tử Không gian văn hóa Hồ Chí Minh',
            summary: 'Phong trào thi đua sôi nổi hưởng ứng tích hợp nội dung học tập Bác vào môn Lịch sử, Ngữ văn và GDCD.',
            content: 'Cuộc thi thu hút 100% giáo viên các tổ bộ môn tham gia thiết kế bài giảng sáng tạo, sử dụng hình ảnh và video tư liệu sinh động...',
            category: 'THI ĐỦA SƯ PHẠM',
            image_url: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800',
            created_at: new Date(Date.now() - 172800000).toISOString()
          }
        ]);
      }
    } catch (err) {
      console.error('Lỗi lấy danh sách tin tức:', err);
    } finally {
      setLoading(false);
    }
  };

  const filteredArticles = articles.filter(art => {
    const matchesCat = selectedCategory === 'ALL' || art.category === selectedCategory;
    const matchesQuery = art.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         (art.summary && art.summary.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCat && matchesQuery;
  });

  const categories = ['ALL', 'CHI BỘ 1', 'CHUYỂN ĐỔI SỐ', 'THI ĐỦA SƯ PHẠM', 'HOẠT ĐỘNG THẦY CÔ'];

  return (
    <div className="space-y-8 pb-12">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-red-800 to-red-900 text-white p-6 rounded-2xl shadow-lg border border-yellow-400/40">
        <div className="flex items-center gap-3">
          <Newspaper className="w-8 h-8 text-yellow-400" />
          <div>
            <h2 className="text-2xl font-extrabold font-serif text-yellow-300">TIN TỨC & SỰ KIỆN MỚI NHẤT</h2>
            <p className="text-xs sm:text-sm text-amber-100 mt-0.5">Cập nhật liên tục các tin tức, hoạt động văn hóa Hồ Chí Minh từ nhà trường và Chi bộ 1</p>
          </div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white p-4 rounded-xl shadow-md border border-gray-200">
        
        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto pb-2 sm:pb-0">
          <Filter className="w-4 h-4 text-red-700 shrink-0" />
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
                selectedCategory === cat
                  ? 'bg-red-700 text-yellow-300 shadow'
                  : 'bg-gray-100 text-gray-700 hover:bg-red-50 hover:text-red-700'
              }`}
            >
              {cat === 'ALL' ? 'TẤT CẢ TIN' : cat}
            </button>
          ))}
        </div>

        {/* Search Box */}
        <div className="relative w-full sm:w-64">
          <input
            type="text"
            placeholder="Tìm tin tức..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-xs border border-gray-300 rounded-lg focus:outline-none focus:border-red-700 bg-gray-50"
          />
          <Search className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
        </div>
      </div>

      {/* News Cards Grid */}
      {loading ? (
        <div className="text-center py-12 text-gray-500">Đang tải tin tức...</div>
      ) : filteredArticles.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {filteredArticles.map((art) => (
            <div key={art.id} className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden hover:shadow-2xl transition-all duration-300 flex flex-col group">
              <div className="h-48 bg-gray-200 relative overflow-hidden">
                <img
                  src={art.image_url || 'https://images.unsplash.com/photo-1544717305-2782549b5136?w=600'}
                  alt={art.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 left-3 bg-red-700 text-yellow-300 text-[10px] font-bold uppercase px-2.5 py-1 rounded-full shadow">
                  {art.category || 'TIN TỨC'}
                </span>
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                <div>
                  <div className="flex items-center gap-2 text-xs text-gray-500 mb-2">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{new Date(art.created_at).toLocaleDateString('vi-VN')}</span>
                  </div>
                  <h3 className="font-bold text-gray-900 text-base group-hover:text-red-700 transition-colors line-clamp-2">
                    {art.title}
                  </h3>
                  <p className="text-gray-600 text-xs mt-2 line-clamp-3">
                    {art.summary || art.content}
                  </p>
                </div>
                
                <button
                  onClick={() => setSelectedArticle(art)}
                  className="text-xs font-bold text-red-700 hover:text-red-900 inline-flex items-center gap-1 pt-3 border-t border-gray-100"
                >
                  Đọc toàn văn tin tức <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-12 bg-white rounded-xl border border-gray-200 text-gray-500">
          Không tìm thấy bài viết nào phù hợp.
        </div>
      )}

      {/* Full Article Modal */}
      {selectedArticle && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl p-6 relative animate-fadeIn">
            <button
              onClick={() => setSelectedArticle(null)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 text-xl font-bold bg-gray-100 w-8 h-8 rounded-full flex items-center justify-center"
            >
              ✕
            </button>
            <span className="inline-block bg-red-700 text-yellow-300 text-xs font-bold px-3 py-1 rounded-full uppercase mb-3">
              {selectedArticle.category}
            </span>
            <h2 className="text-2xl font-extrabold text-gray-900 font-serif mb-2 leading-tight">
              {selectedArticle.title}
            </h2>
            <div className="flex items-center gap-2 text-xs text-gray-500 pb-4 border-b border-gray-100 mb-4">
              <Calendar className="w-4 h-4" />
              <span>Đăng ngày: {new Date(selectedArticle.created_at).toLocaleDateString('vi-VN')}</span>
            </div>
            
            {selectedArticle.image_url && (
              <img src={selectedArticle.image_url} alt={selectedArticle.title} className="w-full h-64 object-cover rounded-xl mb-4" />
            )}

            <div className="prose prose-sm max-w-none text-gray-700 leading-relaxed whitespace-pre-line">
              {selectedArticle.content}
            </div>

            <div className="mt-6 pt-4 border-t border-gray-200 flex justify-end">
              <button
                onClick={() => setSelectedArticle(null)}
                className="px-5 py-2 bg-red-700 text-white font-bold text-xs rounded-xl hover:bg-red-800"
              >
                Đóng bài viết
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
