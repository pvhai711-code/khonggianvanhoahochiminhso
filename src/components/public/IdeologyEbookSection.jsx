import React, { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabaseClient';
import { BookOpen, Download, Eye, Search, Filter, Sparkles, FileText, Bookmark, ExternalLink } from 'lucide-react';

export const IdeologyEbookSection = ({ subTab, onSelectSubTab }) => {
  const currentSub = subTab || 'hanh-trinh';

  const [ebooks, setEbooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedBookCategory, setSelectedBookCategory] = useState('ALL');
  const [readingBook, setReadingBook] = useState(null);

  useEffect(() => {
    if (currentSub.startsWith('tac-pham') || currentSub === 'bai-bao') {
      fetchEbooks();
    }
  }, [currentSub]);

  const fetchEbooks = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('ebooks')
        .select('*')
        .order('created_at', { ascending: false });

      if (data && data.length > 0) {
        setEbooks(data);
      } else {
        // Preset default ebooks if DB is initially empty
        setEbooks([
          {
            id: 'eb-1',
            title: 'Tuyên Ngôn Độc Lập (02/09/1945)',
            author: 'Chủ tịch Hồ Chí Minh',
            category: 'TÁC PHẨM CỦA BÁC',
            description: 'Văn kiện lịch sử khai sinh ra nước Việt Nam Dân chủ Cộng hòa, mở ra kỷ nguyên độc lập tự do cho dân tộc.',
            cover_url: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400',
            file_url: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
            pages: 12
          },
          {
            id: 'eb-2',
            title: 'Đường Kách Mệnh (1927)',
            author: 'Nguyễn Ái Quốc',
            category: 'TÁC PHẨM CỦA BÁC',
            description: 'Tác phẩm lý luận chính trị nền tảng chuẩn bị về mặt tư tưởng và tổ chức cho việc thành lập Đảng Cộng sản Việt Nam.',
            cover_url: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400',
            file_url: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
            pages: 180
          },
          {
            id: 'eb-3',
            title: 'Bài báo "Nâng cao đạo đức cách mạng, quét sạch chủ nghĩa cá nhân"',
            author: 'Hồ Chí Minh (Đăng báo Nhân Dân 1969)',
            category: 'NHỮNG BÀI BÁO HỒ CHÍ MINH',
            description: 'Bài báo tổng kết tầm quan trọng đặc biệt của việc rèn luyện đạo đức cách mạng đối với mỗi cán bộ, đảng viên.',
            cover_url: 'https://images.unsplash.com/photo-1585829365295-ab7cd400c167?w=400',
            file_url: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
            pages: 8
          },
          {
            id: 'eb-4',
            title: 'Búp Sen Xanh - Tiểu thuyết về tuổi thơ Bác Hồ',
            author: 'Nhà văn Sơn Tùng',
            category: 'TÁC PHẨM VỀ HỒ CHÍ MINH',
            description: 'Tác phẩm văn học tái hiện chân thực và xúc động hình ảnh Bác Hồ từ thời niên thiếu tại xứ Nghệ và Kinh thành Huế.',
            cover_url: 'https://images.unsplash.com/photo-1457369804613-52c61a468e7d?w=400',
            file_url: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
            pages: 320
          }
        ]);
      }
    } catch (err) {
      console.error('Lỗi lấy danh sách Ebook:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8 pb-12">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-red-800 to-red-900 text-white p-6 rounded-2xl shadow-lg border border-yellow-400/40">
        <div className="flex items-center gap-3">
          <BookOpen className="w-8 h-8 text-yellow-400" />
          <div>
            <h2 className="text-2xl font-extrabold font-serif text-yellow-300">TƯ TƯỞNG, ĐẠO ĐỨC, PHONG CÁCH HỒ CHÍ MINH</h2>
            <p className="text-xs sm:text-sm text-amber-100 mt-0.5">Hành trình cứu nước, các dấu mốc lịch sử & Kho Tủ sách điện tử số hóa</p>
          </div>
        </div>
      </div>

      {/* Navigation Subtabs */}
      <div className="flex items-center gap-2 overflow-x-auto bg-white p-2.5 rounded-xl shadow-md border border-gray-200">
        <button
          onClick={() => onSelectSubTab('hanh-trinh')}
          className={`px-4 py-2 rounded-lg text-xs font-bold whitespace-nowrap transition-all ${
            currentSub === 'hanh-trinh' ? 'bg-red-700 text-yellow-300 shadow' : 'bg-gray-100 text-gray-700 hover:bg-red-50 hover:text-red-700'
          }`}
        >
          Hành Trình Tìm Đường Cứu Nước
        </button>

        <button
          onClick={() => onSelectSubTab('dau-moc')}
          className={`px-4 py-2 rounded-lg text-xs font-bold whitespace-nowrap transition-all ${
            currentSub === 'dau-moc' ? 'bg-red-700 text-yellow-300 shadow' : 'bg-gray-100 text-gray-700 hover:bg-red-50 hover:text-red-700'
          }`}
        >
          Dấu Mốc Lịch Sử Quan Trọng
        </button>

        <button
          onClick={() => onSelectSubTab('tac-pham-ve-bac')}
          className={`px-4 py-2 rounded-lg text-xs font-bold whitespace-nowrap transition-all ${
            currentSub === 'tac-pham-ve-bac' ? 'bg-amber-600 text-white shadow' : 'bg-gray-100 text-gray-700 hover:bg-amber-50 hover:text-amber-800'
          }`}
        >
          Tủ Sách: Tác Phẩm Về Bác
        </button>

        <button
          onClick={() => onSelectSubTab('bai-bao')}
          className={`px-4 py-2 rounded-lg text-xs font-bold whitespace-nowrap transition-all ${
            currentSub === 'bai-bao' ? 'bg-amber-600 text-white shadow' : 'bg-gray-100 text-gray-700 hover:bg-amber-50 hover:text-amber-800'
          }`}
        >
          Tủ Sách: Những Bài Báo Bác Hồ
        </button>

        <button
          onClick={() => onSelectSubTab('tac-pham-cua-bac')}
          className={`px-4 py-2 rounded-lg text-xs font-bold whitespace-nowrap transition-all ${
            currentSub === 'tac-pham-cua-bac' ? 'bg-amber-600 text-white shadow' : 'bg-gray-100 text-gray-700 hover:bg-amber-50 hover:text-amber-800'
          }`}
        >
          Tủ Sách: Tác Phẩm Của Bác
        </button>
      </div>

      {/* RENDER TAB 1: HÀNH TRÌNH TÌM ĐƯỜNG CỨU NƯỚC */}
      {currentSub === 'hanh-trinh' && (
        <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-md border border-gray-100 space-y-6">
          <h3 className="text-2xl font-extrabold text-red-900 font-serif">
            Hành Trình 30 Năm Bác Hồ Tìm Đường Cứu Nước (1911 - 1941)
          </h3>
          <p className="text-sm text-gray-700 leading-relaxed">
            Ngày 5 tháng 6 năm 1911, tại bến cảng Nhà Rồng, người thanh niên Nguyễn Tất Thành bước xuống con tàu Amiral Latouche-Tréville ra đi tìm đường cứu nước. Trải qua 30 năm bôn ba qua hơn 30 quốc gia và vùng lãnh thổ, Bác đã tìm ra con đường giải phóng dân tộc theo con đường cách mạng vô sản.
          </p>

          <div className="relative border-l-4 border-red-700 pl-6 ml-4 space-y-6">
            <div className="relative">
              <span className="absolute -left-[35px] top-0 w-4 h-4 rounded-full bg-yellow-400 border-2 border-red-700"></span>
              <span className="text-xs font-bold text-red-700 uppercase">05/06/1911</span>
              <h4 className="font-bold text-gray-900 text-base">Rời Bến Cảng Nhà Rồng</h4>
              <p className="text-xs text-gray-600">Với tên gọi Văn Ba, Người làm phụ bếp trên con tàu thương mại Pháp ra đi tìm đường cứu nước.</p>
            </div>

            <div className="relative">
              <span className="absolute -left-[35px] top-0 w-4 h-4 rounded-full bg-yellow-400 border-2 border-red-700"></span>
              <span className="text-xs font-bold text-red-700 uppercase">07/1920</span>
              <h4 className="font-bold text-gray-900 text-base">Đọc Đề Cương Của Lê-nin Về Vấn Đề Dân Tộc Và Thuộc Địa</h4>
              <p className="text-xs text-gray-600">Ánh sáng Chủ nghĩa Mác - Lê-nin soi đường cho con đường giải phóng dân tộc Việt Nam.</p>
            </div>

            <div className="relative">
              <span className="absolute -left-[35px] top-0 w-4 h-4 rounded-full bg-yellow-400 border-2 border-red-700"></span>
              <span className="text-xs font-bold text-red-700 uppercase">28/01/1941</span>
              <h4 className="font-bold text-gray-900 text-base">Trở Về Pác Bó (Cao Bằng) Trực Tiếp Lãnh Đạo Cách Mạng</h4>
              <p className="text-xs text-gray-600">Sau 30 năm xa tổ quốc, Bác trở về cột mốc 108 biên giới Việt - Trung để trực tiếp chỉ đạo cách mạng.</p>
            </div>
          </div>
        </div>
      )}

      {/* RENDER TAB 2: DẤU MỐC LỊCH SỬ */}
      {currentSub === 'dau-moc' && (
        <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-md border border-gray-100 space-y-6">
          <h3 className="text-2xl font-extrabold text-red-900 font-serif">
            Những Dấu Mốc Lịch Sử Quan Trọng
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 bg-amber-50 rounded-xl border border-amber-200">
              <span className="text-xs font-bold text-red-700 uppercase">Năm 1930</span>
              <h4 className="font-bold text-gray-900 text-base">Thành Lập Đảng Cộng Sản Việt Nam</h4>
              <p className="text-xs text-gray-600 mt-1">Hội nghị hợp nhất các tổ chức cộng sản tại Hương Cảng dưới sự chủ trì của Nguyễn Ái Quốc.</p>
            </div>
            <div className="p-4 bg-amber-50 rounded-xl border border-amber-200">
              <span className="text-xs font-bold text-red-700 uppercase">Năm 1945</span>
              <h4 className="font-bold text-gray-900 text-base">Cách Mạng Tháng Tám & Tuyên Ngôn Độc Lập</h4>
              <p className="text-xs text-gray-600 mt-1">Tổng khởi nghĩa giành chính quyền và đọc Tuyên ngôn Độc lập ngày 02/09/1945.</p>
            </div>
            <div className="p-4 bg-amber-50 rounded-xl border border-amber-200">
              <span className="text-xs font-bold text-red-700 uppercase">Năm 1954</span>
              <h4 className="font-bold text-gray-900 text-base">Thắng Lợi Điện Biên Phủ Lừng Lẫy Năm Châu</h4>
              <p className="text-xs text-gray-600 mt-1">Chấm dứt hoàn toàn ách thống trị của thực dân Pháp trên bán đảo Đông Dương.</p>
            </div>
            <div className="p-4 bg-amber-50 rounded-xl border border-amber-200">
              <span className="text-xs font-bold text-red-700 uppercase">Năm 1969</span>
              <h4 className="font-bold text-gray-900 text-base">Di Chúc Thiêng Liêng Của Chủ Tịch Hồ Chí Minh</h4>
              <p className="text-xs text-gray-600 mt-1">Bản Di chúc lịch sử để lại những bài học vô giá cho toàn Đảng, toàn dân và thế hệ mai sau.</p>
            </div>
          </div>
        </div>
      )}

      {/* RENDER TAB 3/4/5: TỦ SÁCH ĐIỆN TỬ */}
      {(currentSub.startsWith('tac-pham') || currentSub === 'bai-bao') && (
        <div className="space-y-6">
          <div className="bg-amber-50 p-4 rounded-xl border border-amber-200 flex items-center justify-between">
            <span className="text-sm font-bold text-red-900 uppercase">
              {currentSub === 'tac-pham-ve-bac' && 'TỦ SÁCH: TÁC PHẨM VỀ HỒ CHÍ MINH'}
              {currentSub === 'bai-bao' && 'TỦ SÁCH: NHỮNG BÀI BÁO CỦA HỒ CHÍ MINH'}
              {currentSub === 'tac-pham-cua-bac' && 'TỦ SÁCH: TÁC PHẨM CỦA HỒ CHÍ MINH'}
            </span>
            <span className="text-xs text-amber-800 font-medium">Tổng số: {ebooks.length} tài liệu số</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {ebooks.map((book) => (
              <div key={book.id} className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden hover:shadow-xl transition-all flex flex-col justify-between group p-4">
                <div className="space-y-3">
                  <div className="h-48 rounded-xl overflow-hidden shadow relative">
                    <img src={book.cover_url || 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400'} alt={book.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                    <span className="absolute top-2 left-2 bg-amber-600 text-white text-[9px] font-bold uppercase px-2 py-0.5 rounded-full shadow">
                      {book.category}
                    </span>
                  </div>

                  <div>
                    <h4 className="font-bold text-gray-900 text-sm group-hover:text-red-700 transition-colors line-clamp-2">
                      {book.title}
                    </h4>
                    <p className="text-xs text-gray-500 italic mt-0.5">Tác giả: {book.author}</p>
                    <p className="text-xs text-gray-600 mt-2 line-clamp-3 leading-relaxed">
                      {book.description}
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-100 flex items-center gap-2 mt-4">
                  <button
                    onClick={() => setReadingBook(book)}
                    className="flex-1 px-3 py-2 bg-red-700 text-yellow-300 rounded-lg text-xs font-bold flex items-center justify-center gap-1 hover:bg-red-800 transition-colors"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    Đọc Sách
                  </button>
                  <a
                    href={book.file_url}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 bg-amber-100 text-amber-900 rounded-lg hover:bg-amber-200 transition-colors"
                    title="Tải tập tin"
                  >
                    <Download className="w-4 h-4" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Book Reader Modal */}
      {readingBook && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-4xl w-full h-[85vh] shadow-2xl flex flex-col overflow-hidden">
            <div className="bg-red-900 text-white px-6 py-4 flex items-center justify-between border-b border-yellow-400/40">
              <div>
                <span className="text-[10px] font-bold text-yellow-400 uppercase tracking-widest">{readingBook.category}</span>
                <h3 className="text-lg font-bold font-serif text-yellow-300">{readingBook.title}</h3>
              </div>
              <button 
                onClick={() => setReadingBook(null)}
                className="text-white hover:text-yellow-300 text-xl font-bold bg-white/10 w-8 h-8 rounded-full flex items-center justify-center"
              >
                ✕
              </button>
            </div>
            
            <div className="flex-1 bg-gray-100 p-4">
              <iframe
                src={readingBook.file_url}
                title={readingBook.title}
                className="w-full h-full rounded-xl border border-gray-300 shadow-inner"
              ></iframe>
            </div>

            <div className="bg-gray-50 px-6 py-3 border-t border-gray-200 flex items-center justify-between text-xs text-gray-600">
              <span>Tác giả: {readingBook.author}</span>
              <button
                onClick={() => setReadingBook(null)}
                className="px-4 py-1.5 bg-red-700 text-white font-bold rounded-lg text-xs hover:bg-red-800"
              >
                Đóng Đọc Sách
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
