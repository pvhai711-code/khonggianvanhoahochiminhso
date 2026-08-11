import React from 'react';
import { Video } from 'lucide-react';

export const VideoSection = () => {
  const BAC_HO_VIDEO_URL = "https://www.youtube-nocookie.com/embed/z_IccuPuz3Y";

  return (
    <div className="space-y-6 pb-12">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-red-800 to-red-900 text-white p-6 rounded-2xl shadow-lg border border-yellow-400/40">
        <div className="flex items-center gap-3">
          <Video className="w-8 h-8 text-yellow-400" />
          <div>
            <span className="text-yellow-400 text-xs font-bold uppercase tracking-widest bg-yellow-400/10 px-3 py-1 rounded-full border border-yellow-400/30">
              PHIM TƯ LIỆU LỊCH SỬ CHÍNH THỨC
            </span>
            <h2 className="text-2xl font-extrabold font-serif text-yellow-300 mt-2">
              HÀNH TRÌNH CHỦ TỊCH HỒ CHÍ MINH TÌM ĐƯỜNG CỨU NƯỚC
            </h2>
            <p className="text-xs sm:text-sm text-amber-100 mt-1">
              Thước phim tài liệu lịch sử ghi lại hành trình ra đi tìm đường cứu nước của Chủ tịch Hồ Chí Minh.
            </p>
          </div>
        </div>
      </div>

      {/* Main Video Player */}
      <div className="bg-black rounded-3xl overflow-hidden shadow-2xl aspect-video max-w-4xl mx-auto border-2 border-yellow-400/40">
        <iframe
          className="w-full h-full"
          src={BAC_HO_VIDEO_URL}
          title="Phim tư liệu: Chủ tịch Hồ Chí Minh tìm đường cứu nước"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>
      </div>
    </div>
  );
};
