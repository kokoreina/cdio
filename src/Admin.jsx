import React from 'react';
import { Users, Settings, Activity, Database } from 'lucide-react';

const Admin = () => {
  return (
    <div className="p-8 space-y-8">
      <h2 className="text-2xl font-black text-slate-800 uppercase">Hệ thống Quản trị (Admin)</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
            <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-blue-50 text-blue-600 rounded-xl"><Users /></div>
                <h3 className="font-bold">Người dùng</h3>
            </div>
            <p className="text-2xl font-black">128</p>
            <p className="text-xs text-slate-400">Hoạt động trong 24h qua</p>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
            <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-amber-50 text-amber-600 rounded-xl"><Activity /></div>
                <h3 className="font-bold">Hàng đợi AI</h3>
            </div>
            <p className="text-2xl font-black text-amber-600">5 Jobs</p>
            <p className="text-xs text-slate-400 text-amber-500 animate-pulse">Đang xử lý...</p>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
            <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-green-50 text-green-600 rounded-xl"><Database /></div>
                <h3 className="font-bold">Cấu hình File</h3>
            </div>
            <p className="text-sm font-bold">Max: 20MB</p>
            <p className="text-sm font-bold">Định dạng: .docx</p>
        </div>
      </div>
    </div>
  );
};

export default Admin;