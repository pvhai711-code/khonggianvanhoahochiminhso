import React from 'react';
import { Star, BellRing } from 'lucide-react';

export const NewsTicker = () => {
  const tickerItems = [
    "Học Bác từ những việc làm thiết thực và hiệu quả tại THPT Võ Trường Toản",
    "Bước chuyển tư duy và hành động trong kỷ nguyên số của Chi bộ 1",
    "Cà Mau quán triệt Chỉ thị số 05 về Đẩy mạnh học tập và làm theo tư tưởng, đạo đức, phong cách Hồ Chí Minh",
    "Cuộc thi trực tuyến 'Hành trình theo chân Bác' dành cho học sinh năm học 2026",
    "Ra mắt Tủ sách điện tử Hồ Chí Minh trên nền tảng chuyển đổi số"
  ];

  return (
    <div className="bg-amber-50 border-b border-amber-200 py-2 px-4 shadow-inner overflow-hidden">
      <div className="max-w-7xl mx-auto flex items-center gap-3">
        <div className="flex items-center gap-1.5 px-3 py-1 bg-red-700 text-yellow-300 text-xs font-bold rounded shadow-sm shrink-0 uppercase tracking-wider">
          <BellRing className="w-3.5 h-3.5 animate-bounce" />
          <span>TIN NỔI BẬT</span>
        </div>

        <div className="overflow-hidden relative w-full">
          <div className="inline-block whitespace-nowrap animate-marquee flex items-center gap-8 text-xs sm:text-sm font-semibold text-red-900">
            {tickerItems.map((item, idx) => (
              <span key={idx} className="inline-flex items-center gap-2 hover:text-red-700 cursor-pointer">
                <Star className="w-3.5 h-3.5 text-yellow-500 fill-yellow-400" />
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
