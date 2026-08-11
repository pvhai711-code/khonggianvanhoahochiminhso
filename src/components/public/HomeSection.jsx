import React, { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabaseClient';
import { BookOpen, Video, Newspaper, Compass, ChevronRight, Award, Flame, Calendar, Eye } from 'lucide-react';

export const HomeSection = ({ onNavigate }) => {
  const [featuredArticles, setFeaturedArticles] = useState([]);
  const [featuredVideos, setFeaturedVideos] = useState([]);
  const [featuredEbooks, setFeaturedEbooks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAggregatedData();
  }, []);

  const fetchAggregatedData = async () => {
    setLoading(true);
    try {
      // 1. Fetch latest news articles
      const { data: articles } = await supabase
        .from('articles')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(3);

      // 2. Fetch latest videos
      const { data: videos } = await supabase
        .from('videos')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(3);

      // 3. Fetch featured ebooks
      const { data: ebooks } = await supabase
        .from('ebooks')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(4);

      if (articles) setFeaturedArticles(articles);
      if (videos) setFeaturedVideos(videos);
      if (ebooks) setFeaturedEbooks(ebooks);
    } catch (error) {
      console.error("Lỗi khi tải dữ liệu tổng hợp:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-10 pb-12">
      
      {/* Hero Welcome Banner Card */}
      <div className="relative rounded-3xl bg-gradient-to-r from-red-900 via-red-800 to-amber-900 text-white p-6 sm:p-10 shadow-2xl overflow-hidden border border-yellow-400/40">
        <div className="absolute right-0 top-0 bottom-0 w-1/2 opacity-20 pointer-events-none bg-no-repeat bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1544717305-2782549b5136?w=800')" }}></div>
        <div className="relative z-10 max-w-3xl space-y-4">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-yellow-400/20 text-yellow-300 text-xs font-bold uppercase tracking-wider border border-yellow-400/30">
            <Flame className="w-4 h-4 text-yellow-400" />
            CHÀO MỪNG ĐẾN VỚI CỔNG VĂN HÓA SỐ
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-yellow-300 font-serif leading-tight">
            Không Gian Văn Hóa Hồ Chí Minh
          </h2>
          <p className="text-amber-100 text-sm sm:text-base leading-relaxed">
            Nơi lưu giữ, lan tỏa và thực hành các giá trị tư tưởng, đạo đức, phong cách Chủ tịch Hồ Chí Minh đối với cán bộ, giáo viên và học sinh Trường THPT Võ Trường Toản.
          </p>
          
          <div className="flex flex-wrap gap-3 pt-2">
            <button
              onClick={() => onNavigate('ideology', 'tac-pham-ve-bac')}
              className="px-5 py-2.5 bg-yellow-400 text-red-950 font-bold rounded-xl shadow-lg hover:bg-yellow-300 transition-all text-xs sm:text-sm flex items-center gap-2"
            >
              <BookOpen className="w-4 h-4" />
              Khám Phá Tủ Sách Điện Tử
            </button>
            <button
              onClick={() => onNavigate('videos')}
              className="px-5 py-2.5 bg-red-950/80 text-amber-200 border border-yellow-400/40 font-semibold rounded-xl hover:bg-red-900 transition-all text-xs sm:text-sm flex items-center gap-2"
            >
              <Video className="w-4 h-4" />
              Xem Phim Tư Liệu Video
            </button>
          </div>
        </div>
      </div>

      {/* Grid 1: HỌC VÀ LÀM THEO BÁC (Tin Tức Nổi Bật) */}
      <section className="space-y-4">
        <div className="flex items-center justify-between border-b-2 border-red-700 pb-2">
          <div className="flex items-center gap-2">
            <Newspaper className="w-6 h-6 text-red-700" />
            <h3 className="text-xl sm:text-2xl font-extrabold text-red-900 font-serif uppercase">
              Tin Tức & Hoạt Động Nổi Bật
            </h3>
          </div>
          <button 
            onClick={() => onNavigate('news')}
            className="text-xs sm:text-sm font-bold text-red-700 hover:text-red-900 flex items-center gap-1"
          >
            Xem tất cả <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredArticles.length > 0 ? (
            featuredArticles.map((art) => (
              <div key={art.id} className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden hover:shadow-xl transition-all flex flex-col group">
                <div className="h-48 bg-gray-200 relative overflow-hidden">
                  <img 
                    src={art.image_url || 'https://images.unsplash.com/photo-1544717305-2782549b5136?w=600'} 
                    alt={art.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 bg-red-700 text-yellow-300 text-[10px] font-bold uppercase px-2.5 py-1 rounded-full shadow">
                    {art.category || 'TIN NỔI BẬT'}
                  </span>
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-gray-500 mb-2">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{new Date(art.created_at).toLocaleDateString('vi-VN')}</span>
                    </div>
                    <h4 className="font-bold text-gray-900 text-base group-hover:text-red-700 transition-colors line-clamp-2">
                      {art.title}
                    </h4>
                    <p className="text-gray-600 text-xs mt-2 line-clamp-3">
                      {art.summary || art.content}
                    </p>
                  </div>
                  <button 
                    onClick={() => onNavigate('news')}
                    className="text-xs font-bold text-red-700 hover:underline inline-flex items-center gap-1 pt-2 border-t border-gray-100"
                  >
                    Đọc chi tiết bài viết <ChevronRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            ))
          ) : (
            // Fallback default cards if database table is initialized but waiting for input
            [
              {
                id: 'default-1',
                title: 'Chi bộ 1 THPT Võ Trường Toản tổ chức Sinh hoạt Chuyên đề Học tập Bác',
                summary: 'Buổi sinh hoạt chuyên đề nâng cao nhận thức chính trị, giáo dục lòng yêu nước cho đoàn viên thanh niên.',
                image_url: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=600',
                date: '08/08/2026',
                category: 'CHI BỘ 1'
              },
              {
                id: 'default-2',
                title: 'Hành trình Đỏ: Tuổi trẻ học tập và làm theo Di chúc Bác Hồ',
                summary: 'Hành trình tham quan các địa điểm di tích lịch sử kết hợp hoạt động đền ơn đáp nghĩa.',
                image_url: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=600',
                date: '05/08/2026',
                category: 'HOẠT ĐỘNG'
              },
              {
                id: 'default-3',
                title: 'Xây dựng Văn hóa Ứng xử Học đường Hồ Chí Minh',
                summary: 'Ứng dụng các bài học ứng xử khiêm tốn, giản dị của Bác vào môi trường sư phạm.',
                image_url: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=600',
                date: '01/08/2026',
                category: 'GIÁO DỤC'
              }
            ].map((art) => (
              <div key={art.id} className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden hover:shadow-xl transition-all flex flex-col group">
                <div className="h-44 bg-gray-200 relative overflow-hidden">
                  <img src={art.image_url} alt={art.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <span className="absolute top-3 left-3 bg-red-700 text-yellow-300 text-[10px] font-bold uppercase px-2.5 py-1 rounded-full">
                    {art.category}
                  </span>
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between space-y-2">
                  <div>
                    <h4 className="font-bold text-gray-900 text-sm group-hover:text-red-700 transition-colors line-clamp-2">
                      {art.title}
                    </h4>
                    <p className="text-gray-600 text-xs mt-1 line-clamp-2">{art.summary}</p>
                  </div>
                  <button onClick={() => onNavigate('news')} className="text-xs font-bold text-red-700 inline-flex items-center gap-1">
                    Đọc tiếp <ChevronRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </section>

      {/* Grid 2: TỦ SÁCH ĐIỆN TỬ HỒ CHÍ MINH */}
      <section className="space-y-4">
        <div className="flex items-center justify-between border-b-2 border-amber-600 pb-2">
          <div className="flex items-center gap-2">
            <BookOpen className="w-6 h-6 text-amber-700" />
            <h3 className="text-xl sm:text-2xl font-extrabold text-red-900 font-serif uppercase">
              Tủ Sách Điện Tử Hồ Chí Minh
            </h3>
          </div>
          <button 
            onClick={() => onNavigate('ideology', 'tac-pham-ve-bac')}
            className="text-xs sm:text-sm font-bold text-amber-700 hover:text-amber-900 flex items-center gap-1"
          >
            Xem kho sách <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            {
              id: 1,
              title: "Tuyên Ngôn Độc Lập (1945)",
              author: "Hồ Chí Minh",
              cover: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400",
              category: "Tác phẩm Bác Hồ"
            },
            {
              id: 2,
              title: "Đường Kách Mệnh",
              author: "Hồ Chí Minh",
              cover: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400",
              category: "Tác phẩm Bác Hồ"
            },
            {
              id: 3,
              title: "Nhật Ký Trong Tù",
              author: "Hồ Chí Minh",
              cover: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=400",
              category: "Thơ Văn Bác Hồ"
            },
            {
              id: 4,
              title: "Búp Sen Xanh",
              author: "Sơn Tùng",
              cover: "https://images.unsplash.com/photo-1457369804613-52c61a468e7d?w=400",
              category: "Tác phẩm về Bác"
            }
          ].map((book) => (
            <div key={book.id} className="bg-amber-50/50 p-3 rounded-xl border border-amber-200/60 hover:shadow-lg transition-all flex flex-col items-center text-center group">
              <div className="w-28 h-36 rounded-md overflow-hidden shadow-md mb-2 relative">
                <img src={book.cover} alt={book.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
              </div>
              <span className="text-[10px] font-bold text-amber-800 bg-amber-200/80 px-2 py-0.5 rounded-full mb-1">
                {book.category}
              </span>
              <h5 className="text-xs font-bold text-gray-900 group-hover:text-red-700 line-clamp-1">{book.title}</h5>
              <p className="text-[11px] text-gray-500 italic">{book.author}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Grid 3: TƯ LIỆU VIDEO & PHIM LỊCH SỬ */}
      <section className="space-y-4">
        <div className="flex items-center justify-between border-b-2 border-red-700 pb-2">
          <div className="flex items-center gap-2">
            <Video className="w-6 h-6 text-red-700" />
            <h3 className="text-xl sm:text-2xl font-extrabold text-red-900 font-serif uppercase">
              Video Tư Liệu Lịch Sử
            </h3>
          </div>
          <button 
            onClick={() => onNavigate('videos')}
            className="text-xs sm:text-sm font-bold text-red-700 hover:text-red-900 flex items-center gap-1"
          >
            Kho Video <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-black rounded-2xl overflow-hidden shadow-xl aspect-video relative group">
            <iframe 
              className="w-full h-full"
              src="https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ?controls=1" 
              title="Hành trình 30 năm tìm đường cứu nước"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
          <div className="bg-red-900 text-white p-6 rounded-2xl flex flex-col justify-between shadow-xl border border-yellow-400/30">
            <div>
              <span className="text-yellow-400 text-xs font-bold tracking-widest uppercase">VIDEO NỔI BẬT</span>
              <h4 className="text-xl font-bold font-serif text-yellow-300 mt-1">
                Hành Trình 30 Năm Tìm Đường Cứu Nước (1911 - 1941)
              </h4>
              <p className="text-xs sm:text-sm text-amber-100 mt-3 leading-relaxed">
                Thước phim tư liệu quý giá ghi lại hành trình Bác Hồ rời Bến Cảng Nhà Rồng ra đi tìm đường cứu nước, vượt qua 3 đại dương, 4 châu lục để tìm ra con đường giải phóng dân tộc Việt Nam.
              </p>
            </div>
            <button 
              onClick={() => onNavigate('videos')}
              className="mt-4 px-4 py-2 bg-yellow-400 text-red-950 font-bold rounded-xl text-xs hover:bg-yellow-300 transition-colors w-fit flex items-center gap-1.5"
            >
              <Video className="w-4 h-4" />
              Xem thêm các thước phim tư liệu
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};
