import React, { useState } from "react";
import {
  FileText, Sparkles, History, Settings, LogOut, Bell,
  Search, Zap, PieChart, FileSearch, Download,
  Plus, BarChart3, Clock, Trash2, Filter, Users
} from "lucide-react";
import DocumentTable from "./components/table/DocumentTable.jsx";
import { getUser, clearAuth } from "./utils/auth";

const Dashboard = () => {

  const [activeTab, setActiveTab] = useState("overview");
  const user = getUser();

  const renderContent = () => {
    switch (activeTab) {
      case "overview": return <OverviewView setTab={setActiveTab} />;
      case "documents": return <MyDocumentsView />;
      case "history": return <AIHistoryView />;
      case "settings": return <SettingsView />;
      default: return <OverviewView />;
    }
  };

  return (
    <div className="flex h-screen bg-slate-50">

      {/* SIDEBAR */}
      <aside className="w-64 bg-gradient-to-b from-slate-900 via-slate-900 to-slate-800 text-white flex flex-col p-6 shadow-2xl">

        <div className="flex items-center gap-3 mb-10 border-b border-white/10 pb-4">

          <div className="w-9 h-9 bg-gradient-to-br from-red-500 to-pink-500 rounded-xl flex items-center justify-center font-black text-white">
            D
          </div>

          <span className="font-black text-xl">DOCUSYNC</span>

        </div>

        <nav className="space-y-1 flex-1">

          <p className="text-[10px] font-bold text-slate-500 uppercase tracking-[2px] mb-4 px-4">
            Main Menu
          </p>

          <NavItem
            icon={<PieChart size={18} />}
            label="Overview"
            active={activeTab === "overview"}
            onClick={() => setActiveTab("overview")}
          />

          <NavItem
            icon={<FileText size={18} />}
            label="My Documents"
            active={activeTab === "documents"}
            onClick={() => setActiveTab("documents")}
          />

          <NavItem
            icon={<History size={18} />}
            label="AI History"
            active={activeTab === "history"}
            onClick={() => setActiveTab("history")}
          />

          <div className="pt-6">

            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-[2px] mb-4 px-4">
              System
            </p>

            <NavItem
              icon={<Settings size={18} />}
              label="Settings"
              active={activeTab === "settings"}
              onClick={() => setActiveTab("settings")}
            />

            <NavItem
              icon={<LogOut size={18} />}
              label="Logout"
              color="text-red-400"
              onClick={() => {
                if (window.confirm("Bạn có chắc chắn muốn đăng xuất?")) {
                  clearAuth();
                  window.location.href = "/login";
                }
              }}
            />

          </div>
        </nav>
      </aside>

      {/* MAIN */}
      <main className="flex-1 overflow-y-auto flex flex-col">

        {/* HEADER */}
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

              <span className="text-xs font-black uppercase text-slate-700">
                {user?.fullName || "Người dùng"}
              </span>

              <div className="w-9 h-9 bg-gradient-to-br from-red-500 to-pink-500 rounded-xl flex items-center justify-center text-white font-bold text-xs">
                HA
              </div>

            </div>

          </div>

        </header>

        <div className="flex-1">
          {renderContent()}
        </div>

      </main>

      {/* FLOATING AI BUTTON */}

      <button className="fixed bottom-8 right-8 bg-red-500 text-white p-4 rounded-2xl shadow-2xl hover:scale-110 transition">
        <Sparkles size={22} />
      </button>

    </div>
  );
};

//////////////////////////////////////////////////////////
// OVERVIEW
//////////////////////////////////////////////////////////

const OverviewView = ({ setTab }) => (

  <div className="p-8 space-y-8">

    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

      
    </div>

    <div>

      <h3 className="text-lg font-black mb-6">
        Chức năng phổ biến
      </h3>

      <div className="grid md:grid-cols-3 gap-5">

        <FeatureCard
          title="Tổng hợp báo cáo"
          desc="Kết hợp nhiều file thành 1 báo cáo"
          icon={<Zap />}
        />

        <FeatureCard
          title="Trích xuất dữ liệu"
          desc="AI lấy dữ liệu từ bảng biểu"
          icon={<BarChart3 />}
        />

        <FeatureCard
          title="So sánh văn bản"
          desc="Phát hiện thay đổi giữa 2 file"
          icon={<FileSearch />}
        />

      </div>

    </div>

    <div className="bg-white rounded-3xl shadow-sm border overflow-hidden">

      <div className="px-6 py-4 border-b flex justify-between">

        <h3 className="font-bold">Hoạt động gần đây</h3>

        <button
          onClick={() => setTab("documents")}
          className="text-red-500 text-xs font-bold"
        >
          Xem tất cả
        </button>

      </div>

      <table className="w-full">

        <tbody>

          <ActivityRow name="Hợp đồng.pdf" date="2 phút trước" status="Done" />

          <ActivityRow name="Báo cáo.docx" date="1 giờ trước" status="Processing" />

          <ActivityRow name="Marketing.pdf" date="Hôm qua" status="Done" />

        </tbody>

      </table>

    </div>

  </div>

);

//////////////////////////////////////////////////////////
// DOCUMENTS
//////////////////////////////////////////////////////////

const MyDocumentsView = () => (

  <div className="p-8 space-y-6">

    <div>

      <h2 className="text-3xl font-black">
        Tài liệu của tôi
      </h2>

      <p className="text-slate-500 text-sm">
        Quản lý tất cả tài liệu của bạn
      </p>

    </div>

    <DocumentTable />

  </div>

);

//////////////////////////////////////////////////////////
// AI HISTORY
//////////////////////////////////////////////////////////

const AIHistoryView = () => (

  <div className="p-8 space-y-6">

    <h2 className="text-3xl font-black">
      Lịch sử AI
    </h2>

    <HistoryItem title="Phân tích khách hàng" time="15 phút trước" />

    <HistoryItem title="So sánh hợp đồng" time="2 giờ trước" />

  </div>

);

//////////////////////////////////////////////////////////
// SETTINGS
//////////////////////////////////////////////////////////

const SettingsView = () => (

  <div className="p-8 max-w-3xl mx-auto">

    <h2 className="text-3xl font-black mb-6">
      Cài đặt
    </h2>

    <div className="bg-white rounded-3xl p-6 border shadow-sm space-y-4">

      <InputGroup label="Họ tên" value="Hoàng Nam" />

      <InputGroup label="Email" value="nam@gmail.com" />

    </div>

  </div>

);

//////////////////////////////////////////////////////////
// COMPONENTS
//////////////////////////////////////////////////////////

const NavItem = ({ icon, label, active, onClick, color }) => (

  <button
    onClick={onClick}
    className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl font-bold text-sm transition
    ${active
      ? "bg-red-500 text-white"
      : color || "text-slate-400 hover:text-white hover:bg-white/5"
    }`}
  >

    {icon} {label}

  </button>

);

const StatCard = ({ label, value, icon }) => (

  <div className="bg-white p-6 rounded-3xl border shadow-sm flex items-center gap-4 hover:shadow-xl transition">

    <div className="w-12 h-12 bg-slate-100 rounded-2xl flex items-center justify-center">
      {icon}
    </div>

    <div>

      <p className="text-xs text-slate-400 uppercase font-bold">
        {label}
      </p>

      <p className="text-2xl font-black">
        {value}
      </p>

    </div>

  </div>

);

const FeatureCard = ({ title, desc, icon }) => (

  <div className="bg-white p-6 rounded-3xl border shadow-sm hover:shadow-xl hover:-translate-y-1 transition cursor-pointer">

    <div className="mb-3 text-red-500">
      {icon}
    </div>

    <h4 className="font-bold mb-1">
      {title}
    </h4>

    <p className="text-sm text-slate-500">
      {desc}
    </p>

  </div>

);

const DocumentRow = ({ name, date, size, status }) => (

  <tr className="hover:bg-slate-50 transition">

    <td className="px-6 py-4 font-bold">
      {name}
    </td>

    <td className="px-6 text-sm text-slate-500">
      {date}
    </td>

    <td className="px-6 text-sm text-slate-500">
      {size}
    </td>

    <td className="px-6 text-sm">
      {status}
    </td>

    <td className="px-6">

      <button className="text-red-400 hover:text-red-600">
        <Trash2 size={16} />
      </button>

    </td>

  </tr>

);

const ActivityRow = ({ name, date, status }) => (

  <tr>

    <td className="px-6 py-3">
      {name}
    </td>

    <td className="px-6 text-xs text-slate-400">
      {date}
    </td>

    <td className="px-6 text-xs text-indigo-500">
      {status}
    </td>

  </tr>

);

const HistoryItem = ({ title, time }) => (

  <div className="bg-white p-5 rounded-3xl border shadow-sm flex justify-between items-center">

    <div>

      <h4 className="font-bold">
        {title}
      </h4>

      <p className="text-xs text-slate-400">
        {time}
      </p>

    </div>

    <Download size={18} />

  </div>

);

const InputGroup = ({ label, value }) => (

  <div className="flex flex-col gap-1">

    <label className="text-xs text-slate-400 font-bold">
      {label}
    </label>

    <input
      defaultValue={value}
      className="px-4 py-2 bg-slate-100 rounded-xl"
    />

  </div>

);

export default Dashboard;