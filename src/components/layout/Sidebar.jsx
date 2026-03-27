import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, FolderOpen, ShieldCheck, LogOut, Settings } from 'lucide-react';

const Sidebar = () => {
  const { pathname } = useLocation();
  const isAdmin = localStorage.getItem('role') === 'admin';

  const menu = [
    { name: 'Tổng quan', path: '/', icon: LayoutDashboard },
    { name: 'Kho tài liệu', path: '/documents', icon: FolderOpen },
    { name: 'Cài đặt', path: '/settings', icon: Settings }, // Thêm cái Cài đặt cho đủ bộ
  ];

  if (isAdmin) {
    menu.push({ name: 'Quản trị hệ thống', path: '/admin', icon: ShieldCheck });
  }

  return (
    <div className="w-72 bg-[#0F172A] text-slate-400 h-screen flex flex-col p-6 shadow-2xl z-20">
      <div className="flex items-center gap-3 text-white font-black text-2xl mb-12 italic">
        <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/40 not-italic">M</div>
        MyDoc AI
      </div>

      <nav className="flex-1 space-y-2">
        {menu.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`flex items-center gap-4 px-5 py-4 rounded-2xl transition-all font-bold ${
              pathname === item.path ? 'bg-indigo-600 text-white shadow-lg' : 'hover:bg-slate-800'
            }`}
          >
            <item.icon size={22} /> {item.name}
          </Link>
        ))}
      </nav>

      {/* --- PHẦN NÀY LÀ NÚT THOÁT MÀ ANH CẦN --- */}
      <div className="pt-4 border-t border-white/5">
        <button 
          onClick={() => { 
            localStorage.clear(); 
            window.location.href = '/login'; 
          }}
          className="w-full flex items-center gap-4 px-5 py-4 rounded-2xl bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white transition-all font-black text-sm border border-red-500/20"
        >
          <LogOut size={20} /> 
          <span>THOÁT RA LOGIN</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;