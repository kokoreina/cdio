import React from 'react';
import { File, Upload, Trash2, CheckCircle, Clock3 } from 'lucide-react';
import useDocumentAI from '../../hooks/useDocumentAI';

const statusMap = {
  UPLOADED: {
    label: 'Đã tải lên',
    className: 'bg-green-100 text-green-600',
    icon: <CheckCircle size={12} />,
  },
  PROCESSING: {
    label: 'Đang xử lý',
    className: 'bg-yellow-100 text-yellow-700',
    icon: <Clock3 size={12} />,
  },
  SUMMARIZED: {
    label: 'Đã tổng hợp',
    className: 'bg-indigo-100 text-indigo-600',
    icon: <CheckCircle size={12} />,
  },
};

const DocumentTable = () => {
  const { documents, uploadFile, removeDocument, loading } = useDocumentAI();

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) uploadFile(file);
    e.target.value = '';
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm">
      <div className="p-6 border-b border-slate-100 flex justify-between items-center">
        <h3 className="font-bold text-slate-800">Tài liệu của tôi</h3>
        <label className={`cursor-pointer px-4 py-2 rounded-lg font-bold text-sm flex items-center gap-2 transition-all ${loading ? 'bg-slate-100 text-slate-400' : 'bg-indigo-50 text-indigo-600 hover:bg-indigo-100'}`}>
          <Upload size={18} /> {loading ? 'Đang tải...' : 'Tải lên .doc/.docx'}
          <input type="file" className="hidden" accept=".doc,.docx" onChange={handleFileChange} disabled={loading} />
        </label>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-slate-50/50 text-slate-500 text-xs uppercase font-bold">
            <tr>
              <th className="p-4">Tên file</th>
              <th className="p-4 text-center">Ngày tải</th>
              <th className="p-4 text-center">Trạng thái</th>
              <th className="p-4 text-center">Thao tác</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {documents.length === 0 && (
              <tr>
                <td colSpan="4" className="p-8 text-center text-slate-400 text-sm">
                  Chưa có tài liệu nào. Hãy upload file đầu tiên.
                </td>
              </tr>
            )}
            {documents.map((doc) => {
              const status = statusMap[doc.status] || statusMap.UPLOADED;
              return (
                <tr key={doc.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="p-4 font-medium text-slate-700 flex items-center gap-3">
                    <File className="text-blue-500" size={20} /> {doc.name}
                  </td>
                  <td className="p-4 text-center text-sm text-slate-500">{doc.date}</td>
                  <td className="p-4">
                    <div className="flex justify-center">
                      <span className={`${status.className} px-3 py-1 rounded-full text-[11px] font-bold flex items-center gap-1`}>
                        {status.icon} {status.label}
                      </span>
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="flex justify-center gap-2">
                      <button onClick={() => removeDocument(doc.id)} className="p-2 text-slate-400 hover:text-red-500 transition-colors" title="Xóa file">
                        <Trash2 size={18}/>
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DocumentTable;
