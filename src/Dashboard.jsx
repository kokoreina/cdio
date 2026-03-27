import React, { useEffect, useMemo, useState } from 'react';
import {
  BarChart3,
  Bell,
  FileSearch,
  FileText,
  History,
  Loader2,
  LogOut,
  PieChart,
  Search,
  Settings,
  Shield,
  Sparkles,
  Trash2,
  Users,
  Zap,
} from 'lucide-react';
import DocumentTable from './components/table/DocumentTable.jsx';
import api from './lib/api';
import { clearAuth, getInitials, getUser, isAdmin, updateStoredUser } from './utils/auth';

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [currentUser, setCurrentUser] = useState(getUser());
  const [adminStats, setAdminStats] = useState({ users: 0, documents: 0, reports: 0 });
  const [adminUsers, setAdminUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [adminLoading, setAdminLoading] = useState(false);

  const adminMode = isAdmin();

  const loadProfile = async () => {
    try {
      const { data } = await api.get('/auth/me');
      if (data) {
        updateStoredUser(data);
        setCurrentUser(data);
      }
    } catch (error) {
      console.error('Load profile failed', error);
    }
  };

  const loadAdminData = async () => {
    if (!adminMode) return;

    setAdminLoading(true);
    try {
      const [{ data: stats }, { data: users }] = await Promise.all([
        api.get('/admin/users/stats'),
        api.get('/admin/users'),
      ]);
      setAdminStats(stats);
      setAdminUsers(users);
    } catch (error) {
      console.error('Load admin data failed', error);
    } finally {
      setAdminLoading(false);
    }
  };

  const loadUserActivity = async (userId) => {
    setAdminLoading(true);
    try {
      const { data } = await api.get(`/admin/users/${userId}/activity`);
      setSelectedUser(data);
    } catch (error) {
      alert(error.response?.data?.message || 'Không thể tải hoạt động của tài khoản.');
    } finally {
      setAdminLoading(false);
    }
  };

  const deleteUser = async (userId) => {
    if (!window.confirm('Bạn có chắc muốn xóa tài khoản này không?')) {
      return;
    }

    setAdminLoading(true);
    try {
      await api.delete(`/admin/users/${userId}`);
      if (selectedUser?.user?.id === userId) {
        setSelectedUser(null);
      }
      await loadAdminData();
      alert('Đã xóa tài khoản thành công.');
    } catch (error) {
      alert(error.response?.data?.message || 'Xóa tài khoản thất bại.');
    } finally {
      setAdminLoading(false);
    }
  };

  useEffect(() => {
    loadProfile();
    if (adminMode) {
      loadAdminData();
    }
  }, []);

  useEffect(() => {
    if (activeTab === 'admin' && adminMode) {
      loadAdminData();
    }
  }, [activeTab]);

  const initials = useMemo(() => getInitials(currentUser?.fullName), [currentUser?.fullName]);

  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return <OverviewView setTab={setActiveTab} currentUser={currentUser} />;
      case 'documents':
        return <MyDocumentsView />;
      case 'history':
        return <AIHistoryView />;
      case 'settings':
        return <SettingsView currentUser={currentUser} />;
      case 'admin':
        return (
          <AdminView
            loading={adminLoading}
            stats={adminStats}
            users={adminUsers}
            selectedUser={selectedUser}
            onRefresh={loadAdminData}
            onViewActivity={loadUserActivity}
            onDeleteUser={deleteUser}
          />
        );
      default:
        return <OverviewView setTab={setActiveTab} currentUser={currentUser} />;
    }
  };

  return (
    <div className="flex h-screen bg-slate-50">
      <aside className="w-64 bg-gradient-to-b from-slate-900 via-slate-900 to-slate-800 text-white flex flex-col p-6 shadow-2xl">
        <div className="flex items-center gap-3 mb-10 border-b border-white/10 pb-4">
          <div className="w-9 h-9 bg-gradient-to-br from-red-500 to-pink-500 rounded-xl flex items-center justify-center font-black text-white">
            D
          </div>
          <span className="font-black text-xl">DOCUSYNC</span>
        </div>

        <nav className="space-y-1 flex-1">
          <p className="text-[10px] font-bold text-slate-500 uppercase tracking-[2px] mb-4 px-4">Main Menu</p>

          <NavItem icon={<PieChart size={18} />} label="Overview" active={activeTab === 'overview'} onClick={() => setActiveTab('overview')} />
          <NavItem icon={<FileText size={18} />} label="My Documents" active={activeTab === 'documents'} onClick={() => setActiveTab('documents')} />
          <NavItem icon={<History size={18} />} label="AI History" active={activeTab === 'history'} onClick={() => setActiveTab('history')} />

          <div className="pt-6">
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-[2px] mb-4 px-4">System</p>

            <NavItem icon={<Settings size={18} />} label="Settings" active={activeTab === 'settings'} onClick={() => setActiveTab('settings')} />

            {adminMode && (
              <NavItem icon={<Shield size={18} />} label="Quản lý tài khoản" active={activeTab === 'admin'} onClick={() => setActiveTab('admin')} />
            )}

            <NavItem
              icon={<LogOut size={18} />}
              label="Logout"
              color="text-red-400"
              onClick={() => {
                if (window.confirm('Bạn có chắc chắn muốn đăng xuất?')) {
                  clearAuth();
                  window.location.href = '/login';
                }
              }}
            />
          </div>
        </nav>
      </aside>

      <main className="flex-1 overflow-y-auto flex flex-col">
        <header className="bg-white border-b border-slate-200 px-8 py-4 flex justify-between items-center">
          <div className="relative w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input
              type="text"
              placeholder="Tìm kiếm nhanh..."
              className="w-full pl-10 pr-4 py-2.5 bg-slate-100 border border-slate-200 rounded-xl text-sm focus:bg-white focus:ring-2 ring-red-500/20 transition"
            />
          </div>

          <div className="flex items-center gap-4">
            <button className="p-2 text-slate-400 hover:text-black relative">
              <Bell size={20} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>

            <div className="h-8 w-[1px] bg-slate-200"></div>

            <div className="flex items-center gap-3">
              <div>
                <p className="text-xs font-black uppercase text-slate-700">{currentUser?.fullName || 'Người dùng'}</p>
                <p className="text-[10px] uppercase tracking-wide text-slate-400">{currentUser?.role || 'USER'}</p>
              </div>

              <div className="w-9 h-9 bg-gradient-to-br from-red-500 to-pink-500 rounded-xl flex items-center justify-center text-white font-bold text-xs">
                {initials}
              </div>
            </div>
          </div>
        </header>

        <div className="flex-1">{renderContent()}</div>
      </main>

      <button className="fixed bottom-8 right-8 bg-red-500 text-white p-4 rounded-2xl shadow-2xl hover:scale-110 transition">
        <Sparkles size={22} />
      </button>
    </div>
  );
};

const OverviewView = ({ setTab, currentUser }) => (
  <div className="p-8 space-y-8">
    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
      <StatCard label="Người dùng hiện tại" value={currentUser?.fullName || '---'} icon={<Users className="text-red-500" />} />
      <StatCard label="Email đăng nhập" value={currentUser?.email || '---'} icon={<FileText className="text-indigo-500" />} />
      <StatCard label="Quyền tài khoản" value={currentUser?.role || 'USER'} icon={<Shield className="text-emerald-500" />} />
    </div>

    <div>
      <h3 className="text-lg font-black mb-6">Chức năng phổ biến</h3>
      <div className="grid md:grid-cols-3 gap-5">
        <FeatureCard title="Tổng hợp báo cáo" desc="Kết hợp nhiều file thành 1 báo cáo" icon={<Zap />} />
        <FeatureCard title="Trích xuất dữ liệu" desc="AI lấy dữ liệu từ bảng biểu" icon={<BarChart3 />} />
        <FeatureCard title="So sánh văn bản" desc="Phát hiện thay đổi giữa 2 file" icon={<FileSearch />} />
      </div>
    </div>

    <div className="bg-white rounded-3xl shadow-sm border overflow-hidden">
      <div className="px-6 py-4 border-b flex justify-between">
        <h3 className="font-bold">Lối tắt</h3>
        <button onClick={() => setTab('documents')} className="text-red-500 text-xs font-bold">Mở kho tài liệu</button>
      </div>

      <div className="grid md:grid-cols-3 gap-5 p-6">
        <QuickAction title="Tải file Word" desc="Upload nhanh .doc hoặc .docx" onClick={() => setTab('documents')} />
        <QuickAction title="Xem lịch sử AI" desc="Kiểm tra các báo cáo đã tạo" onClick={() => setTab('history')} />
        <QuickAction title="Cập nhật hồ sơ" desc="Kiểm tra thông tin đăng ký của bạn" onClick={() => setTab('settings')} />
      </div>
    </div>
  </div>
);

const MyDocumentsView = () => (
  <div className="p-8 space-y-6">
    <div>
      <h2 className="text-3xl font-black">Tài liệu của tôi</h2>
      <p className="text-slate-500 text-sm">Quản lý tất cả tài liệu của bạn</p>
    </div>
    <DocumentTable />
  </div>
);

const AIHistoryView = () => (
  <div className="p-8 space-y-6">
    <h2 className="text-3xl font-black">Lịch sử AI</h2>
    <HistoryItem title="Phân tích khách hàng" time="15 phút trước" />
    <HistoryItem title="So sánh hợp đồng" time="2 giờ trước" />
  </div>
);

const SettingsView = ({ currentUser }) => (
  <div className="p-8 max-w-3xl mx-auto">
    <h2 className="text-3xl font-black mb-6">Cài đặt</h2>
    <div className="bg-white rounded-3xl p-6 border shadow-sm space-y-4">
      <InputGroup label="Họ tên" value={currentUser?.fullName || ''} />
      <InputGroup label="Email" value={currentUser?.email || ''} />
      <InputGroup label="Số điện thoại" value={currentUser?.phone || 'Chưa cập nhật'} />
      <InputGroup label="Quyền tài khoản" value={currentUser?.role || 'USER'} />
    </div>
  </div>
);

const AdminView = ({ loading, stats, users, selectedUser, onRefresh, onViewActivity, onDeleteUser }) => (
  <div className="p-8 space-y-8">
    <div className="flex items-center justify-between">
      <div>
        <h2 className="text-3xl font-black">Quản lý tài khoản</h2>
        <p className="text-slate-500 text-sm">Admin có thể xem tài khoản, hoạt động và xóa tài khoản người dùng.</p>
      </div>
      <button onClick={onRefresh} className="px-4 py-2 rounded-xl bg-slate-900 text-white text-sm font-bold">Làm mới</button>
    </div>

    <div className="grid md:grid-cols-3 gap-5">
      <StatCard label="Tài khoản người dùng" value={stats.users} icon={<Users className="text-blue-500" />} />
      <StatCard label="Tài liệu đã tải" value={stats.documents} icon={<FileText className="text-amber-500" />} />
      <StatCard label="Báo cáo đã tạo" value={stats.reports} icon={<BarChart3 className="text-emerald-500" />} />
    </div>

    <div className="grid xl:grid-cols-[1.2fr_1fr] gap-6">
      <div className="bg-white border rounded-3xl shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b flex justify-between items-center">
          <h3 className="font-bold">Danh sách tài khoản</h3>
          {loading && <Loader2 className="animate-spin text-slate-400" size={18} />}
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-slate-500 uppercase text-xs">
              <tr>
                <th className="text-left px-6 py-3">Họ tên</th>
                <th className="text-left px-6 py-3">Email</th>
                <th className="text-left px-6 py-3">Role</th>
                <th className="text-left px-6 py-3">Tài liệu</th>
                <th className="text-right px-6 py-3">Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id} className="border-t">
                  <td className="px-6 py-4 font-semibold text-slate-800">{user.fullName}</td>
                  <td className="px-6 py-4 text-slate-600">{user.email}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${user.role === 'ADMIN' ? 'bg-violet-100 text-violet-700' : 'bg-slate-100 text-slate-600'}`}>
                      {user.role}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-slate-600">{user.documentsCount}</td>
                  <td className="px-6 py-4">
                    <div className="flex justify-end gap-2">
                      <button onClick={() => onViewActivity(user.id)} className="px-3 py-2 rounded-xl bg-blue-50 text-blue-600 font-bold text-xs">
                        Xem hoạt động
                      </button>
                      {user.role !== 'ADMIN' && (
                        <button onClick={() => onDeleteUser(user.id)} className="px-3 py-2 rounded-xl bg-red-50 text-red-600 font-bold text-xs flex items-center gap-1">
                          <Trash2 size={14} /> Xóa
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}

              {users.length === 0 && (
                <tr>
                  <td colSpan="5" className="px-6 py-10 text-center text-slate-400">Chưa có tài khoản nào.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div className="bg-white border rounded-3xl shadow-sm p-6 space-y-5">
        <h3 className="font-bold">Chi tiết hoạt động</h3>
        {!selectedUser ? (
          <p className="text-sm text-slate-500">Chọn một tài khoản để xem tài liệu, báo cáo và lịch sử thao tác.</p>
        ) : (
          <>
            <div className="rounded-2xl bg-slate-50 p-4 space-y-2">
              <p className="font-black text-slate-800">{selectedUser.user.fullName}</p>
              <p className="text-sm text-slate-500">{selectedUser.user.email}</p>
              <p className="text-xs uppercase tracking-wide text-slate-400">Role: {selectedUser.user.role}</p>
            </div>

            <SectionTitle>Tài liệu đã tải</SectionTitle>
            <div className="space-y-2 max-h-40 overflow-y-auto pr-2">
              {selectedUser.documents.length ? selectedUser.documents.map((document) => (
                <MiniCard key={document.id} title={document.originalName} subtitle={`Trạng thái: ${document.status}`} meta={formatDate(document.createdAt)} />
              )) : <EmptyText text="Người dùng này chưa tải tài liệu." />}
            </div>

            <SectionTitle>Báo cáo đã tạo</SectionTitle>
            <div className="space-y-2 max-h-40 overflow-y-auto pr-2">
              {selectedUser.reports.length ? selectedUser.reports.map((report) => (
                <MiniCard key={report.id} title={report.title} subtitle={`Trạng thái: ${report.status}`} meta={formatDate(report.createdAt)} />
              )) : <EmptyText text="Người dùng này chưa tạo báo cáo." />}
            </div>

            <SectionTitle>Nhật ký thao tác</SectionTitle>
            <div className="space-y-2 max-h-56 overflow-y-auto pr-2">
              {selectedUser.activities.length ? selectedUser.activities.map((activity) => (
                <MiniCard key={activity.id} title={activity.action} subtitle={activity.description} meta={formatDate(activity.createdAt)} />
              )) : <EmptyText text="Chưa có nhật ký thao tác." />}
            </div>
          </>
        )}
      </div>
    </div>
  </div>
);

const NavItem = ({ icon, label, active, onClick, color }) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl font-bold text-sm transition ${active ? 'bg-red-500 text-white' : color || 'text-slate-400 hover:text-white hover:bg-white/5'}`}
  >
    {icon} {label}
  </button>
);

const StatCard = ({ label, value, icon }) => (
  <div className="bg-white p-6 rounded-3xl border shadow-sm flex items-center gap-4 hover:shadow-xl transition">
    <div className="w-12 h-12 bg-slate-100 rounded-2xl flex items-center justify-center">{icon}</div>
    <div>
      <p className="text-xs text-slate-400 uppercase font-bold">{label}</p>
      <p className="text-2xl font-black break-all">{value}</p>
    </div>
  </div>
);

const FeatureCard = ({ title, desc, icon }) => (
  <div className="bg-white p-6 rounded-3xl border shadow-sm">
    <div className="w-12 h-12 rounded-2xl bg-red-50 text-red-500 flex items-center justify-center mb-4">{icon}</div>
    <h4 className="font-black mb-2">{title}</h4>
    <p className="text-sm text-slate-500">{desc}</p>
  </div>
);

const QuickAction = ({ title, desc, onClick }) => (
  <button onClick={onClick} className="rounded-2xl border bg-slate-50 p-5 text-left hover:bg-slate-100 transition">
    <p className="font-black text-slate-800">{title}</p>
    <p className="text-sm text-slate-500 mt-1">{desc}</p>
  </button>
);

const HistoryItem = ({ title, time }) => (
  <div className="bg-white border shadow-sm rounded-3xl p-5 flex items-center justify-between">
    <div>
      <p className="font-black">{title}</p>
      <p className="text-sm text-slate-500">{time}</p>
    </div>
    <span className="px-3 py-1 rounded-full bg-red-50 text-red-500 text-xs font-bold">AI</span>
  </div>
);

const InputGroup = ({ label, value }) => (
  <div>
    <label className="block text-sm font-bold text-slate-400 mb-2">{label}</label>
    <input type="text" value={value} disabled className="w-full px-4 py-3 rounded-2xl bg-slate-100 text-slate-700 outline-none" />
  </div>
);

const SectionTitle = ({ children }) => <p className="text-xs font-black uppercase text-slate-400 tracking-wider">{children}</p>;

const MiniCard = ({ title, subtitle, meta }) => (
  <div className="rounded-2xl border border-slate-200 p-3">
    <p className="font-bold text-sm text-slate-800">{title}</p>
    <p className="text-xs text-slate-500 mt-1">{subtitle}</p>
    <p className="text-[11px] text-slate-400 mt-2">{meta}</p>
  </div>
);

const EmptyText = ({ text }) => <p className="text-sm text-slate-400">{text}</p>;

const formatDate = (value) => new Date(value).toLocaleString('vi-VN');

export default Dashboard;
