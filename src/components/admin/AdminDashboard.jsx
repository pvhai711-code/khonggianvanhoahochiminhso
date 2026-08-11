import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { supabase } from '../../lib/supabaseClient';
import { 
  ShieldAlert, 
  Users, 
  BookOpen, 
  Video, 
  Newspaper, 
  Image as ImageIcon, 
  Activity, 
  Plus, 
  Edit, 
  Trash2, 
  CheckCircle, 
  Lock,
  RefreshCw,
  LogOut
} from 'lucide-react';

export const AdminDashboard = () => {
  const { user, profile, isAdmin, isTeacher, signOut } = useAuth();
  const [activeTab, setActiveTab] = useState('articles'); // articles | ebooks | videos | banner | users | logs

  // Data states
  const [articles, setArticles] = useState([]);
  const [ebooks, setEbooks] = useState([]);
  const [videos, setVideos] = useState([]);
  const [usersList, setUsersList] = useState([]);
  const [bannerConfig, setBannerConfig] = useState({
    title: 'KHÔNG GIAN VĂN HÓA HỒ CHÍ MINH',
    sub_organization: 'ĐẢNG BỘ TRƯỜNG THPT VÕ TRƯỜNG TOẢN - CHI BỘ 1',
    slogan: 'Không có gì quý hơn độc lập, tự do'
  });
  const [logs, setLogs] = useState([]);

  // Form states
  const [articleForm, setArticleForm] = useState({ title: '', summary: '', content: '', category: 'CHI BỘ 1', image_url: '' });
  const [ebookForm, setEbookForm] = useState({ title: '', author: '', category: 'TÁC PHẨM CỦA BÁC', description: '', file_url: '', cover_url: '' });
  const [videoForm, setVideoForm] = useState({ title: '', category: 'HÀNH TRÌNH BÁC HỒ', youtube_url: '', description: '', duration: '15:00' });
  
  const [statusMsg, setStatusMsg] = useState(null);

  useEffect(() => {
    fetchDashboardData();
  }, [activeTab]);

  const fetchDashboardData = async () => {
    try {
      if (activeTab === 'articles') {
        const { data } = await supabase.from('articles').select('*').order('created_at', { ascending: false });
        if (data) setArticles(data);
      } else if (activeTab === 'ebooks') {
        const { data } = await supabase.from('ebooks').select('*').order('created_at', { ascending: false });
        if (data) setEbooks(data);
      } else if (activeTab === 'videos') {
        const { data } = await supabase.from('videos').select('*').order('created_at', { ascending: false });
        if (data) setVideos(data);
      } else if (activeTab === 'users' && isAdmin) {
        const { data } = await supabase.from('profiles').select('*');
        if (data) setUsersList(data);
      } else if (activeTab === 'banner') {
        const { data } = await supabase.from('banner_config').select('*').limit(1).single();
        if (data) setBannerConfig(data);
      }
    } catch (err) {
      console.error('Lỗi khi tải dữ liệu Admin:', err);
    }
  };

  // 1. Create Article
  const handleCreateArticle = async (e) => {
    e.preventDefault();
    try {
      const { error } = await supabase.from('articles').insert([{
        ...articleForm,
        created_by: user.id
      }]);
      if (error) throw error;
      setStatusMsg({ type: 'success', text: 'Thêm bài viết mới thành công!' });
      setArticleForm({ title: '', summary: '', content: '', category: 'CHI BỘ 1', image_url: '' });
      fetchDashboardData();
    } catch (err) {
      setStatusMsg({ type: 'error', text: 'Lỗi thêm bài viết: ' + err.message });
    }
  };

  // 2. Create Ebook
  const handleCreateEbook = async (e) => {
    e.preventDefault();
    try {
      const { error } = await supabase.from('ebooks').insert([{
        ...ebookForm,
        created_by: user.id
      }]);
      if (error) throw error;
      setStatusMsg({ type: 'success', text: 'Thêm sách điện tử mới thành công!' });
      setEbookForm({ title: '', author: '', category: 'TÁC PHẨM CỦA BÁC', description: '', file_url: '', cover_url: '' });
      fetchDashboardData();
    } catch (err) {
      setStatusMsg({ type: 'error', text: 'Lỗi thêm sách: ' + err.message });
    }
  };

  // 3. Create Video
  const handleCreateVideo = async (e) => {
    e.preventDefault();
    try {
      const { error } = await supabase.from('videos').insert([{
        ...videoForm,
        created_by: user.id
      }]);
      if (error) throw error;
      setStatusMsg({ type: 'success', text: 'Thêm video tư liệu mới thành công!' });
      setVideoForm({ title: '', category: 'HÀNH TRÌNH BÁC HỒ', youtube_url: '', description: '', duration: '15:00' });
      fetchDashboardData();
    } catch (err) {
      setStatusMsg({ type: 'error', text: 'Lỗi thêm video: ' + err.message });
    }
  };

  // 4. Save Banner Config
  const handleSaveBanner = async (e) => {
    e.preventDefault();
    try {
      const { error } = await supabase.from('banner_config').upsert([{
        id: 1,
        ...bannerConfig,
        updated_at: new Date().toISOString()
      }]);
      if (error) throw error;
      setStatusMsg({ type: 'success', text: 'Cập nhật Banner không gian văn hóa thành công!' });
    } catch (err) {
      setStatusMsg({ type: 'error', text: 'Lỗi cập nhật banner: ' + err.message });
    }
  };

  // Delete handlers
  const handleDelete = async (table, id) => {
    if (!window.confirm('Bạn có chắc chắn muốn xóa bản ghi này?')) return;
    try {
      const { error } = await supabase.from(table).delete().eq('id', id);
      if (error) throw error;
      setStatusMsg({ type: 'success', text: 'Đã xóa bản ghi thành công!' });
      fetchDashboardData();
    } catch (err) {
      setStatusMsg({ type: 'error', text: 'Lỗi xóa: ' + err.message });
    }
  };

  // Update user role (Admin only)
  const handleUserRoleChange = async (userId, newRole) => {
    try {
      const { error } = await supabase.from('profiles').update({ role: newRole }).eq('id', userId);
      if (error) throw error;
      setStatusMsg({ type: 'success', text: 'Cập nhật phân quyền thành công!' });
      fetchDashboardData();
    } catch (err) {
      setStatusMsg({ type: 'error', text: 'Lỗi cập nhật quyền: ' + err.message });
    }
  };

  return (
    <div className="space-y-8 pb-12">
      
      {/* Header Info */}
      <div className="bg-gradient-to-r from-red-900 via-red-800 to-amber-900 text-white p-6 rounded-2xl shadow-xl border border-yellow-400/40 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <ShieldAlert className="w-7 h-7 text-yellow-400" />
            <h2 className="text-2xl font-extrabold font-serif text-yellow-300">
              {isAdmin ? 'HỆ THỐNG QUẢN TRỊ ADMIN (TOÀN QUYỀN)' : 'PORTAL GIÁO VIÊN BIÊN TẬP'}
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-amber-100 mt-1">
            Xin chào: <strong>{profile?.full_name || user?.email}</strong> | Quyền hạn: <span className="uppercase text-yellow-400 font-bold">{profile?.role || 'TEACHER'}</span>
          </p>
        </div>

        <button
          onClick={signOut}
          className="px-4 py-2 bg-yellow-400 text-red-950 font-bold text-xs rounded-xl shadow hover:bg-yellow-300 transition-colors flex items-center gap-1.5"
        >
          <LogOut className="w-4 h-4" />
          Đăng Xuất
        </button>
      </div>

      {statusMsg && (
        <div className={`p-4 rounded-xl text-xs font-bold flex items-center justify-between shadow ${
          statusMsg.type === 'success' ? 'bg-green-100 text-green-900 border border-green-300' : 'bg-red-100 text-red-900 border border-red-300'
        }`}>
          <span>{statusMsg.text}</span>
          <button onClick={() => setStatusMsg(null)} className="text-gray-500 font-bold">✕</button>
        </div>
      )}

      {/* Admin Tab Navigation Bar */}
      <div className="flex items-center gap-2 overflow-x-auto bg-white p-2.5 rounded-xl shadow-md border border-gray-200">
        <button
          onClick={() => setActiveTab('articles')}
          className={`px-4 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 whitespace-nowrap transition-all ${
            activeTab === 'articles' ? 'bg-red-700 text-yellow-300 shadow' : 'bg-gray-100 text-gray-700 hover:bg-red-50'
          }`}
        >
          <Newspaper className="w-4 h-4" />
          Quản Lý Tin Tức ({articles.length})
        </button>

        <button
          onClick={() => setActiveTab('ebooks')}
          className={`px-4 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 whitespace-nowrap transition-all ${
            activeTab === 'ebooks' ? 'bg-red-700 text-yellow-300 shadow' : 'bg-gray-100 text-gray-700 hover:bg-red-50'
          }`}
        >
          <BookOpen className="w-4 h-4" />
          Quản Lý Tủ Sách ({ebooks.length})
        </button>

        <button
          onClick={() => setActiveTab('videos')}
          className={`px-4 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 whitespace-nowrap transition-all ${
            activeTab === 'videos' ? 'bg-red-700 text-yellow-300 shadow' : 'bg-gray-100 text-gray-700 hover:bg-red-50'
          }`}
        >
          <Video className="w-4 h-4" />
          Quản Lý Video ({videos.length})
        </button>

        {isAdmin && (
          <>
            <button
              onClick={() => setActiveTab('banner')}
              className={`px-4 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 whitespace-nowrap transition-all ${
                activeTab === 'banner' ? 'bg-yellow-500 text-red-950 shadow' : 'bg-gray-100 text-gray-700 hover:bg-yellow-50'
              }`}
            >
              <ImageIcon className="w-4 h-4" />
              Sửa Banner Hệ Thống
            </button>

            <button
              onClick={() => setActiveTab('users')}
              className={`px-4 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 whitespace-nowrap transition-all ${
                activeTab === 'users' ? 'bg-yellow-500 text-red-950 shadow' : 'bg-gray-100 text-gray-700 hover:bg-yellow-50'
              }`}
            >
              <Users className="w-4 h-4" />
              Phân Quyền User ({usersList.length})
            </button>
          </>
        )}
      </div>

      {/* RENDER CONTENT PANELS */}

      {/* 1. ARTICLES CMS */}
      {activeTab === 'articles' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <form onSubmit={handleCreateArticle} className="bg-white p-6 rounded-2xl shadow-md border border-gray-200 space-y-4">
            <h3 className="text-lg font-bold text-red-900 font-serif flex items-center gap-2 border-b pb-2">
              <Plus className="w-5 h-5 text-red-700" />
              Thêm Bài Viết Tin Tức Mới
            </h3>
            
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Tiêu đề bài viết (*)</label>
              <input
                type="text"
                required
                value={articleForm.title}
                onChange={(e) => setArticleForm({...articleForm, title: e.target.value})}
                placeholder="Nhập tiêu đề..."
                className="w-full p-2.5 text-xs border border-gray-300 rounded-lg focus:outline-none focus:border-red-700"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Chuyên mục (*)</label>
              <select
                value={articleForm.category}
                onChange={(e) => setArticleForm({...articleForm, category: e.target.value})}
                className="w-full p-2.5 text-xs border border-gray-300 rounded-lg focus:outline-none focus:border-red-700"
              >
                <option value="CHI BỘ 1">CHI BỘ 1</option>
                <option value="CHUYỂN ĐỔI SỐ">CHUYỂN ĐỔI SỐ</option>
                <option value="THI ĐỦA SƯ PHẠM">THI ĐỦA SƯ PHẠM</option>
                <option value="HOẠT ĐỘNG THẦY CÔ">HOẠT ĐỘNG THẦY CÔ</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Link Ảnh Minh Họa (URL)</label>
              <input
                type="url"
                value={articleForm.image_url}
                onChange={(e) => setArticleForm({...articleForm, image_url: e.target.value})}
                placeholder="https://..."
                className="w-full p-2.5 text-xs border border-gray-300 rounded-lg focus:outline-none focus:border-red-700"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Tóm tắt ngắn</label>
              <textarea
                rows={2}
                value={articleForm.summary}
                onChange={(e) => setArticleForm({...articleForm, summary: e.target.value})}
                placeholder="Tóm tắt..."
                className="w-full p-2.5 text-xs border border-gray-300 rounded-lg focus:outline-none focus:border-red-700"
              ></textarea>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Nội dung chi tiết bài viết (*)</label>
              <textarea
                rows={5}
                required
                value={articleForm.content}
                onChange={(e) => setArticleForm({...articleForm, content: e.target.value})}
                placeholder="Nhập nội dung bài viết đầy đủ..."
                className="w-full p-2.5 text-xs border border-gray-300 rounded-lg focus:outline-none focus:border-red-700"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 bg-red-700 text-yellow-300 font-bold rounded-xl text-xs hover:bg-red-800 transition-colors shadow"
            >
              Đăng Bài Viết
            </button>
          </form>

          <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-md border border-gray-200 space-y-4">
            <h3 className="text-lg font-bold text-red-900 font-serif border-b pb-2">
              Danh Sách Bài Viết Đã Đăng
            </h3>
            
            <div className="space-y-3 max-h-[600px] overflow-y-auto pr-1">
              {articles.map((art) => (
                <div key={art.id} className="p-4 bg-gray-50 rounded-xl border border-gray-200 flex items-center justify-between gap-4">
                  <div className="space-y-1">
                    <span className="text-[10px] font-bold text-red-700 bg-red-100 px-2 py-0.5 rounded-full">
                      {art.category}
                    </span>
                    <h4 className="font-bold text-sm text-gray-900">{art.title}</h4>
                    <p className="text-xs text-gray-500 line-clamp-1">{art.summary || art.content}</p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleDelete('articles', art.id)}
                      className="p-2 text-red-600 hover:bg-red-100 rounded-lg transition-colors"
                      title="Xóa bài viết"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 2. BANNER EDIT (ADMIN ONLY) */}
      {activeTab === 'banner' && isAdmin && (
        <form onSubmit={handleSaveBanner} className="bg-white p-8 rounded-2xl shadow-md border border-gray-200 max-w-2xl mx-auto space-y-6">
          <h3 className="text-xl font-bold text-red-900 font-serif border-b pb-2 flex items-center gap-2">
            <ImageIcon className="w-6 h-6 text-yellow-500" />
            Cấu Hình Banner Header Không Gian Văn Hóa Hồ Chí Minh
          </h3>

          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">Dòng Chữ Đơn Vị Quản Lý (*)</label>
            <input
              type="text"
              required
              value={bannerConfig.sub_organization}
              onChange={(e) => setBannerConfig({...bannerConfig, sub_organization: e.target.value})}
              className="w-full p-3 text-xs border border-gray-300 rounded-xl focus:outline-none focus:border-red-700"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">Tiêu Đề Banner Chính (*)</label>
            <input
              type="text"
              required
              value={bannerConfig.title}
              onChange={(e) => setBannerConfig({...bannerConfig, title: e.target.value})}
              className="w-full p-3 text-xs border border-gray-300 rounded-xl focus:outline-none focus:border-red-700"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">Khẩu Hiệu / Slogan (*)</label>
            <input
              type="text"
              required
              value={bannerConfig.slogan}
              onChange={(e) => setBannerConfig({...bannerConfig, slogan: e.target.value})}
              className="w-full p-3 text-xs border border-gray-300 rounded-xl focus:outline-none focus:border-red-700"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-red-700 text-yellow-300 font-bold rounded-xl text-xs hover:bg-red-800 transition-colors shadow-lg"
          >
            Lưu Thay Đổi Banner
          </button>
        </form>
      )}

      {/* 3. USER MANAGEMENT & RBAC (ADMIN ONLY) */}
      {activeTab === 'users' && isAdmin && (
        <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-200 space-y-6">
          <h3 className="text-xl font-bold text-red-900 font-serif border-b pb-2 flex items-center gap-2">
            <Users className="w-6 h-6 text-red-700" />
            Quản Lý Người Dùng & Phân Quyền Vai Trò (RBAC)
          </h3>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-gray-700">
              <thead className="bg-red-50 text-red-900 font-bold uppercase border-b border-red-200">
                <tr>
                  <th className="p-3">User ID</th>
                  <th className="p-3">Họ và Tên</th>
                  <th className="p-3">Vai Trò Hiện Tại</th>
                  <th className="p-3">Hành Động Phân Quyền</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {usersList.map((u) => (
                  <tr key={u.id} className="hover:bg-gray-50">
                    <td className="p-3 font-mono text-[11px] text-gray-500">{u.id.substring(0, 12)}...</td>
                    <td className="p-3 font-bold text-gray-900">{u.full_name || 'Giáo viên'}</td>
                    <td className="p-3">
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase ${
                        u.role === 'admin' ? 'bg-red-700 text-yellow-300' : 'bg-blue-100 text-blue-800'
                      }`}>
                        {u.role || 'TEACHER'}
                      </span>
                    </td>
                    <td className="p-3">
                      <select
                        value={u.role || 'teacher'}
                        onChange={(e) => handleUserRoleChange(u.id, e.target.value)}
                        className="p-1.5 border border-gray-300 rounded text-xs focus:outline-none focus:border-red-700"
                      >
                        <option value="teacher">Giáo viên (Teacher)</option>
                        <option value="admin">Quản trị viên (Admin)</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

    </div>
  );
};
