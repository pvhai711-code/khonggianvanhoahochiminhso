import React, { useState } from 'react';
import { UserCheck, MapPin, Users, Sparkles, BookOpen } from 'lucide-react';

export const BiographySection = () => {
  const [mainTab, setMainTab] = useState('tieu-su');
  const [bienNienSubTab, setBienNienSubTab] = useState('que-huong');

  const BAC_HO_IMAGE = "https://upload.wikimedia.org/wikipedia/commons/1/1c/Ho_Chi_Minh_1946.jpg";

  return (
    <div className="space-y-6 pb-12">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-red-800 to-red-900 text-white p-6 rounded-2xl shadow-lg border border-yellow-400/40">
        <div className="flex items-center gap-3">
          <UserCheck className="w-8 h-8 text-yellow-400" />
          <div>
            <h2 className="text-2xl font-extrabold font-serif text-yellow-300">CUỘC ĐỜI & SỰ NGHIỆP CHỦ TỊCH HỒ CHÍ MINH</h2>
            <p className="text-xs sm:text-sm text-amber-100 mt-0.5">Biên niên tiểu sử, Quê hương, Gia đình và Tuổi thơ vĩ đại của Người</p>
          </div>
        </div>
      </div>

      {/* 2 MAIN TABS */}
      <div className="flex items-center gap-3 bg-white p-3 rounded-2xl shadow-md border border-gray-200">
        <button
          onClick={() => setMainTab('tieu-su')}
          className={`flex-1 py-3 px-4 rounded-xl text-xs sm:text-sm font-extrabold transition-all uppercase text-center ${
            mainTab === 'tieu-su'
              ? 'bg-red-700 text-yellow-300 shadow-md ring-2 ring-yellow-400'
              : 'bg-gray-100 text-gray-700 hover:bg-red-50 hover:text-red-700'
          }`}
        >
          📜 TIỂU SỬ HỒ CHÍ MINH
        </button>

        <button
          onClick={() => setMainTab('bien-nien')}
          className={`flex-1 py-3 px-4 rounded-xl text-xs sm:text-sm font-extrabold transition-all uppercase text-center ${
            mainTab === 'bien-nien'
              ? 'bg-red-700 text-yellow-300 shadow-md ring-2 ring-yellow-400'
              : 'bg-gray-100 text-gray-700 hover:bg-red-50 hover:text-red-700'
          }`}
        >
          📖 BIÊN NIÊN TIỂU SỬ HỒ CHÍ MINH
        </button>
      </div>

      {/* TAB 1: TIỂU SỬ HỒ CHÍ MINH */}
      {mainTab === 'tieu-su' && (
        <div className="bg-white p-6 sm:p-8 rounded-2xl shadow border border-gray-100 space-y-6">
          <div className="flex flex-col md:flex-row gap-6 items-start">
            
            {/* CHÂN DUNG CHỦ TỊCH HỒ CHÍ MINH VẪY TAY CỜ ĐỎ SAO VÀNG */}
            <div className="w-full md:w-1/3 rounded-2xl overflow-hidden shadow-2xl border-2 border-yellow-400 shrink-0 bg-red-900">
              <img 
                src={BAC_HO_IMAGE} 
                alt="Chủ tịch Hồ Chí Minh vẫy tay cờ đỏ sao vàng" 
                className="w-full h-80 sm:h-96 object-cover object-top hover:scale-105 transition-transform duration-500" 
              />
              <div className="p-3 bg-red-900 text-yellow-300 text-center font-bold text-xs tracking-wider border-t border-yellow-400/40">
                Chủ tịch Hồ Chí Minh (19/05/1890 - 02/09/1969)
              </div>
            </div>

            <div className="space-y-4 text-gray-700 text-xs sm:text-sm leading-relaxed">
              <h3 className="text-xl font-extrabold text-red-900 font-serif">
                Tóm Tắt Tiểu Sử Chủ Tịch Hồ Chí Minh
              </h3>
              <p>
                <strong>Chủ tịch Hồ Chí Minh</strong> (tên lúc nhỏ là Nguyễn Sinh Cung, tên đi học là Nguyễn Tất Thành, trong nhiều năm hoạt động cách mạng lấy tên là Nguyễn Ái Quốc) sinh ngày 19 tháng 5 năm 1890 ở xã Kim Liên, huyện Nam Đàn, tỉnh Nghệ An.
              </p>
              <p>
                Người là Anh hùng giải phóng dân tộc Việt Nam, Nhà văn hóa kiệt xuất, Người sáng lập Đảng Cộng sản Việt Nam và khai sinh ra nước Việt Nam Dân chủ Cộng hòa (nay là Cộng hòa Xã hội Chủ nghĩa Việt Nam).
              </p>
              
              <div className="bg-red-50 p-4 rounded-xl border-l-4 border-red-700 space-y-2">
                <h4 className="font-bold text-red-900 text-sm">Các mốc lịch sử tiêu biểu:</h4>
                <ul className="list-disc pl-5 space-y-1.5 text-xs text-gray-800">
                  <li><strong>1911:</strong> Rời bến cảng Nhà Rồng ra đi tìm đường cứu nước trên con tàu Amiral Latouche-Tréville.</li>
                  <li><strong>1920:</strong> Tham dự Đại hội Tour, trở thành một trong những người sáng lập Đảng Cộng sản Pháp.</li>
                  <li><strong>1930:</strong> Chủ trì Hội nghị hợp nhất thành lập Đảng Cộng sản Việt Nam tại Hương Cảng.</li>
                  <li><strong>1945:</strong> Đọc bản Tuyên ngôn Độc lập tại Quảng trường Ba Đình, khai sinh nước Việt Nam mới.</li>
                  <li><strong>1954:</strong> Lãnh đạo cuộc kháng chiến chống Pháp thắng lợi vẻ vang với Chiến dịch Điện Biên Phủ.</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: BIÊN NIÊN TIỂU SỬ HỒ CHÍ MINH */}
      {mainTab === 'bien-nien' && (
        <div className="space-y-6">
          <div className="flex items-center gap-2 overflow-x-auto bg-amber-50 p-2.5 rounded-xl border border-amber-200">
            <span className="text-xs font-bold text-red-900 shrink-0 uppercase px-2">CÁC MỤC BIÊN NIÊN:</span>
            
            <button
              onClick={() => setBienNienSubTab('que-huong')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-all ${
                bienNienSubTab === 'que-huong' ? 'bg-amber-600 text-white shadow' : 'bg-white text-gray-700 hover:bg-amber-100'
              }`}
            >
              🏡 Quê Hương & Truyền Thống
            </button>

            <button
              onClick={() => setBienNienSubTab('gia-dinh')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-all ${
                bienNienSubTab === 'gia-dinh' ? 'bg-amber-600 text-white shadow' : 'bg-white text-gray-700 hover:bg-amber-100'
              }`}
            >
              👨‍👩‍👧‍👦 Gia Đình Bác Hồ
            </button>

            <button
              onClick={() => setBienNienSubTab('tuoi-tho')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-all ${
                bienNienSubTab === 'tuoi-tho' ? 'bg-amber-600 text-white shadow' : 'bg-white text-gray-700 hover:bg-amber-100'
              }`}
            >
              🌟 Tuổi Thơ Bác Hồ
            </button>

            <button
              onClick={() => setBienNienSubTab('hoat-dong')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-all ${
                bienNienSubTab === 'hoat-dong' ? 'bg-amber-600 text-white shadow' : 'bg-white text-gray-700 hover:bg-amber-100'
              }`}
            >
              🚩 Những Năm Tháng Hoạt Động
            </button>
          </div>

          <div className="bg-white p-6 sm:p-8 rounded-2xl shadow border border-gray-100">
            {bienNienSubTab === 'que-huong' && (
              <div className="space-y-4">
                <h3 className="text-xl font-extrabold text-red-900 font-serif flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-red-700" />
                  Quê Hương Kim Liên - Nam Đàn & Truyền Thống Xứ Nghệ
                </h3>
                <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
                  Làng Sen (xã Kim Liên, huyện Nam Đàn, tỉnh Nghệ An) - vùng đất văn vật có truyền thống hiếu học và giàu lòng yêu nước. Nơi đây đã nuôi dưỡng tâm hồn và bản lĩnh kiên cường của cậu bé Nguyễn Sinh Cung từ những năm tháng đầu đời.
                </p>
              </div>
            )}
          </div>
        </div>
      )}

    </div>
  );
};
