import React from 'react';
import { Flag, Eye, ShieldCheck, Phone, Mail, MapPin } from 'lucide-react';

export const Footer = ({ pageViews }) => {
  return (
    <footer className="bg-red-950 text-white border-t-4 border-yellow-400">
      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-8 border-b border-red-900">
          
          {/* Col 1: Organization info */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-yellow-400 font-bold font-serif text-lg">
              <Flag className="w-5 h-5" />
              <span>KHÔNG GIAN VĂN HÓA HỒ CHÍ MINH</span>
            </div>
            <p className="text-xs text-amber-100/80 leading-relaxed">
              Đảng bộ Trường THPT Võ Trường Toản - Chi bộ 1. Nền tảng số hóa học liệu, tư liệu lịch sử và tác phẩm tư tưởng, đạo đức, phong cách Hồ Chí Minh.
            </p>
          </div>

          {/* Col 2: Contact info */}
          <div className="space-y-2 text-xs text-amber-100/80">
            <h4 className="font-bold text-yellow-400 uppercase text-xs tracking-wider">Thông Tin Liên Hệ</h4>
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-yellow-400 shrink-0" />
              <span>Trường THPT Võ Trường Toản, TP. Hồ Chí Minh</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-yellow-400 shrink-0" />
              <span>chibo1@votruongtoan.edu.vn</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-yellow-400 shrink-0" />
              <span>(028) 3891 1234</span>
            </div>
          </div>

          {/* Col 3: Statistics */}
          <div className="space-y-3 bg-red-900/40 p-4 rounded-2xl border border-yellow-400/20">
            <h4 className="font-bold text-yellow-400 uppercase text-xs tracking-wider flex items-center gap-1.5">
              <Eye className="w-4 h-4" />
              Thống Kê Lượt Truy Cập Trang Web
            </h4>
            <div className="flex items-center justify-between bg-red-950 p-3 rounded-xl border border-red-800">
              <span className="text-xs text-gray-300">Tổng số lượt xem:</span>
              <strong className="text-xl font-mono text-yellow-300">{pageViews}</strong>
            </div>
            <span className="text-[10px] text-amber-200/60 block italic text-center">Tự động đếm & đồng bộ bằng Supabase RPC Atomic Increment</span>
          </div>

        </div>

        <div className="pt-6 text-center text-xs text-amber-200/60 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>© 2026 Bản quyền thuộc Đảng bộ Trường THPT Võ Trường Toản - Chi bộ 1</span>
          <span>Phát triển trên nền tảng React, Supabase & Vercel</span>
        </div>
      </div>
    </footer>
  );
};
