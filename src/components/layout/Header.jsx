import React from 'react';
import { UserCircle, Bell, Search } from 'lucide-react';

const Header = () => {
  return (
    <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 sticky top-0 z-10">
      <div className="flex items-center bg-slate-100 px-4 py-2 rounded-xl w-96">
        <Search size={18} className="text-slate-400" />
        <input type="text" placeholder="Tìm kiếm tài liệu..." className="bg-transparent border-none outline-none ml-2 text-sm w-full" />
      </div>

      <div className="flex items-center gap-4">
        <Bell size={20} className="text-slate-500 cursor-pointer" />
        <div className="h-8 w-px bg-slate-200 mx-2"></div>
        <div className="flex items-center gap-2">
          <span className="text-sm font-bold text-slate-700">Admin</span>
          <UserCircle size={32} className="text-indigo-600" />
        </div>
      </div>
    </header>
  );
};

export default Header;