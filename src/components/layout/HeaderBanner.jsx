import React, { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabaseClient';
import { Sparkles, Flag, BookOpen } from 'lucide-react';

export const HeaderBanner = ({ bannerConfig }) => {
  const defaultHeader = {
    title: "KHÔNG GIAN VĂN HÓA HỒ CHÍ MINH",
    sub_organization: "ĐẢNG BỘ TRƯỜNG THPT VÕ TRƯỜNG TOẢN; CHI BỘ 1",
    slogan: "Không có gì quý hơn độc lập, tự do",
    bg_color: "#C8102E",
    logo_url: "https://images.unsplash.com/photo-1599582104505-df1a364177d6?w=150&auto=format&fit=crop&q=80"
  };

  const config = bannerConfig || defaultHeader;

  return (
    <header className="relative w-full bg-gradient-to-r from-red-800 via-red-700 to-red-900 text-white shadow-xl overflow-hidden border-b-4 border-yellow-400">
      {/* Decorative background patterns */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#FFD700_1px,transparent_1px)] [background-size:16px_16px]"></div>

      {/* Lotus Background Overlay */}
      <div className="absolute right-0 top-0 bottom-0 w-1/3 opacity-25 pointer-events-none bg-contain bg-right bg-no-repeat" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=800&auto=format&fit=crop&q=80')" }}></div>

      <div className="max-w-7xl mx-auto px-4 py-4 sm:py-6 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Left: Organization Badge & Logo */}
          <div className="flex items-center gap-4 text-center md:text-left">
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-white p-1 border-2 border-yellow-400 shadow-lg shrink-0 flex items-center justify-center overflow-hidden">
              <img 
                src="assets/logo_vtt.png" 
                alt="Logo Trường THPT Võ Trường Toản - TP.HCM" 
                className="w-full h-full object-contain rounded-full" 
              />
            </div>

            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-yellow-400/20 text-yellow-300 text-xs font-semibold uppercase tracking-wider mb-1 border border-yellow-400/30">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{config.sub_organization || "ĐẢNG BỘ TRƯỜNG THPT VÕ TRƯỜNG TOẢN - CHI BỘ 1"}</span>
              </div>
              <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-extrabold text-yellow-300 tracking-wide drop-shadow-md font-serif">
                {config.title || "KHÔNG GIAN VĂN HÓA HỒ CHÍ MINH"}
              </h1>
              <p className="text-sm sm:text-base text-amber-100 font-serif italic mt-0.5 drop-shadow">
                "{config.slogan || "Không có gì quý hơn độc lập, tự do"}"
              </p>
            </div>
          </div>

          {/* Right: Uncle Ho Graphic & Cultural Emblem */}
          <div className="flex items-center gap-3 bg-red-950/40 backdrop-blur-md p-3 rounded-2xl border border-yellow-400/30 shadow-inner shrink-0">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-amber-100 border-2 border-yellow-400 flex items-center justify-center overflow-hidden shadow-md">
              <img 
                src="https://images.unsplash.com/photo-1544717305-2782549b5136?w=200&auto=format&fit=crop&q=80" 
                alt="Chủ tịch Hồ Chí Minh"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="text-left">
              <span className="text-xs font-semibold text-yellow-400 block uppercase tracking-widest">Học tập & Làm theo</span>
              <span className="text-sm font-bold text-white block">Tư tưởng, đạo đức, phong cách</span>
              <span className="text-xs text-amber-200/90 block">HỒ CHÍ MINH</span>
            </div>
          </div>

        </div>
      </div>
    </header>
  );
};
