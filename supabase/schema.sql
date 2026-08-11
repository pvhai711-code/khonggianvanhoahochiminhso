-- ====================================================================
-- HỆ THỐNG CƠ SỞ DỮ LIỆU SUPABASE - KHÔNG GIAN VĂN HÓA HỒ CHÍ MINH
-- ĐẢNG BỘ TRƯỜNG THPT VÕ TRƯỜNG TOẢN - CHI BỘ 1
-- ====================================================================

-- 1. BẢNG PROFILES & TRIGGER XÁC THỰC RLS (AUTH & RBAC)
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  full_name TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'teacher' CHECK (role IN ('admin', 'teacher')),
  avatar_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Kích hoạt RLS cho bảng Profiles
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Cho phép mọi người xem danh sách Profiles"
  ON public.profiles FOR SELECT USING (true);

CREATE POLICY "Cho phép User tự cập nhật Profile của mình"
  ON public.profiles FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Admin có toàn quyền quản lý Profiles"
  ON public.profiles FOR ALL USING (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- Trigger Tự Động Tạo Profile khi User Đăng Ký thành công qua Supabase Auth
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, role)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'full_name', SPLIT_PART(NEW.email, '@', 1)),
    COALESCE(NEW.raw_user_meta_data->>'role', 'teacher')
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Gắn Trigger vào bảng auth.users
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();


-- 2. BẢNG BANNER_CONFIG (CẤU HÌNH BANNER ĐỘNG HỆ THỐNG)
CREATE TABLE IF NOT EXISTS public.banner_config (
  id INT PRIMARY KEY DEFAULT 1,
  title TEXT NOT NULL DEFAULT 'KHÔNG GIAN VĂN HÓA HỒ CHÍ MINH',
  sub_organization TEXT NOT NULL DEFAULT 'ĐẢNG BỘ TRƯỜNG THPT VÕ TRƯỜNG TOẢN; CHI BỘ 1',
  slogan TEXT NOT NULL DEFAULT 'Không có gì quý hơn độc lập, tự do',
  bg_color TEXT DEFAULT '#C8102E',
  logo_url TEXT,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.banner_config ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Cho phép tất cả mọi người xem Banner"
  ON public.banner_config FOR SELECT USING (true);

CREATE POLICY "Chỉ Admin mới có quyền sửa Banner"
  ON public.banner_config FOR ALL USING (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- Khởi tạo cấu hình Banner mặc định
INSERT INTO public.banner_config (id, title, sub_organization, slogan)
VALUES (1, 'KHÔNG GIAN VĂN HÓA HỒ CHÍ MINH', 'ĐẢNG BỘ TRƯỜNG THPT VÕ TRƯỜNG TOẢN; CHI BỘ 1', 'Không có gì quý hơn độc lập, tự do')
ON CONFLICT (id) DO NOTHING;


-- 3. BẢNG ARTICLES (TIN TỨC & BÀI VIẾT)
CREATE TABLE IF NOT EXISTS public.articles (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  summary TEXT,
  content TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'CHI BỘ 1',
  image_url TEXT,
  created_by UUID REFERENCES public.profiles(id),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.articles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Tất cả mọi người đều xem được tin tức"
  ON public.articles FOR SELECT USING (true);

CREATE POLICY "Giáo viên và Admin được thêm/sửa tin tức"
  ON public.articles FOR ALL USING (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND role IN ('admin', 'teacher')
    )
  );


-- 4. BẢNG EBOOKS (TỦ SÁCH ĐIỆN TỬ HỒ CHÍ MINH)
CREATE TABLE IF NOT EXISTS public.ebooks (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  author TEXT DEFAULT 'Hồ Chí Minh',
  category TEXT NOT NULL CHECK (category IN ('TÁC PHẨM VỀ HỒ CHÍ MINH', 'NHỮNG BÀI BÁO HỒ CHÍ MINH', 'TÁC PHẨM CỦA BÁC')),
  description TEXT,
  file_url TEXT NOT NULL,
  cover_url TEXT,
  pages INT DEFAULT 10,
  created_by UUID REFERENCES public.profiles(id),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.ebooks ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Mọi người đều được đọc Tủ sách điện tử"
  ON public.ebooks FOR SELECT USING (true);

CREATE POLICY "Admin và Teacher có quyền quản lý Tủ sách"
  ON public.ebooks FOR ALL USING (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND role IN ('admin', 'teacher')
    )
  );


-- 5. BẢNG VIDEOS (TƯ LIỆU VIDEO VỀ BÁC)
CREATE TABLE IF NOT EXISTS public.videos (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'HÀNH TRÌNH BÁC HỒ',
  youtube_url TEXT NOT NULL,
  thumbnail_url TEXT,
  duration TEXT DEFAULT '15:00',
  description TEXT,
  created_by UUID REFERENCES public.profiles(id),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.videos ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Mọi người xem video tư liệu"
  ON public.videos FOR SELECT USING (true);

CREATE POLICY "Admin và Teacher có quyền cập nhật Video"
  ON public.videos FOR ALL USING (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND role IN ('admin', 'teacher')
    )
  );


-- 6. BẢNG PAGE_VIEWS & RPC THỐNG KÊ LƯỢT TRUY CẬP TỰ ĐỘNG
CREATE TABLE IF NOT EXISTS public.page_views (
  id SERIAL PRIMARY KEY,
  page_path TEXT UNIQUE NOT NULL DEFAULT '/',
  view_count BIGINT NOT NULL DEFAULT 1,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.page_views ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Mọi người đều đọc được số lượt xem"
  ON public.page_views FOR SELECT USING (true);

CREATE POLICY "Cập nhật lượt xem tự động"
  ON public.page_views FOR UPDATE USING (true);

-- Khởi tạo bản ghi gốc
INSERT INTO public.page_views (page_path, view_count)
VALUES ('/', 1280)
ON CONFLICT (page_path) DO NOTHING;

-- Stored Procedure RPC Atomic Count Increment
CREATE OR REPLACE FUNCTION public.increment_page_view(page_path TEXT DEFAULT '/')
RETURNS BIGINT AS $$
DECLARE
  new_count BIGINT;
BEGIN
  INSERT INTO public.page_views (page_path, view_count, updated_at)
  VALUES (page_path, 1, NOW())
  ON CONFLICT (page_path)
  DO UPDATE SET view_count = public.page_views.view_count + 1, updated_at = NOW()
  RETURNING view_count INTO new_count;

  RETURN new_count;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;


-- 7. DỮ LIỆU BAN ĐẦU (SEED DATA SẴN SÀNG SỬ DỤNG)
INSERT INTO public.articles (title, summary, content, category, image_url)
VALUES 
(
  'Chi bộ 1 THPT Võ Trường Toản tổ chức Hành trình theo chân Bác',
  'Buổi sinh hoạt chuyên đề nâng cao nhận thức chính trị, giáo dục lòng yêu nước cho đoàn viên thanh niên.',
  'Vào ngày 19/05 vừa qua, Chi bộ 1 Trường THPT Võ Trường Toản đã tổ chức buổi sinh hoạt chuyên đề thực tế tại Bảo tàng Hồ Chí Minh...',
  'CHI BỘ 1',
  'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=800'
),
(
  'Ra mắt Tủ sách điện tử Hồ Chí Minh trên nền tảng chuyển đổi số',
  'Tích hợp kho tài liệu điện tử phong phú bao gồm các tác phẩm, bài viết báo chí và tư liệu lịch sử.',
  'Nhằm đẩy mạnh ứng dụng công nghệ thông tin trong tuyên truyền và giảng dạy, Không gian văn hóa Hồ Chí Minh trực tuyến của nhà trường...',
  'CHUYỂN ĐỔI SỐ',
  'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=800'
)
ON CONFLICT DO NOTHING;

INSERT INTO public.ebooks (title, author, category, description, file_url, cover_url)
VALUES
(
  'Tuyên Ngôn Độc Lập (02/09/1945)',
  'Chủ tịch Hồ Chí Minh',
  'TÁC PHẨM CỦA BÁC',
  'Văn kiện lịch sử khai sinh ra nước Việt Nam Dân chủ Cộng hòa, mở ra kỷ nguyên độc lập tự do cho dân tộc.',
  'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
  'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400'
),
(
  'Đường Kách Mệnh (1927)',
  'Nguyễn Ái Quốc',
  'TÁC PHẨM CỦA BÁC',
  'Tác phẩm lý luận chính trị nền tảng chuẩn bị về mặt tư tưởng và tổ chức cho việc thành lập Đảng Cộng sản Việt Nam.',
  'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
  'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400'
)
ON CONFLICT DO NOTHING;

INSERT INTO public.videos (title, category, youtube_url, thumbnail_url, description)
VALUES
(
  'Phim tư liệu: Chủ tịch Hồ Chí Minh tìm đường cứu nước (1911 - 1941)',
  'HÀNH TRÌNH BÁC HỒ',
  'https://www.youtube-nocookie.com/embed/z_IccuPuz3Y',
  'https://images.unsplash.com/photo-1544717305-2782549b5136?w=600',
  'Thước phim tài liệu tái hiện quá trình bôn ba khắp 5 châu 4 biển của Chủ tịch Hồ Chí Minh từ Bến cảng Nhà Rồng năm 1911.'
)
ON CONFLICT DO NOTHING;
