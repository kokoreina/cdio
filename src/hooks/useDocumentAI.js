import { useEffect, useState } from 'react';
import api from '../lib/api';

const normalizeDocument = (doc) => ({
  id: doc.id,
  name: doc.originalName,
  status: doc.status,
  date: new Date(doc.createdAt).toLocaleDateString('vi-VN'),
  size: doc.size,
});

const useDocumentAI = () => {
  const [loading, setLoading] = useState(false);
  const [documents, setDocuments] = useState([]);
  const [result, setResult] = useState(null);

  const fetchDocuments = async () => {
    try {
      const { data } = await api.get('/documents');
      setDocuments(data.map(normalizeDocument));
    } catch (error) {
      console.error('Load documents failed', error);
    }
  };

  useEffect(() => {
    if (localStorage.getItem('token')) {
      fetchDocuments();
    }
  }, []);

  const uploadFile = async (file) => {
    const fileName = file.name.toLowerCase();
    if (!fileName.endsWith('.doc') && !fileName.endsWith('.docx')) {
      alert('Chỉ hỗ trợ .doc hoặc .docx');
      return;
    }

    const formData = new FormData();
    formData.append('file', file);

    setLoading(true);
    try {
      await api.post('/documents/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      await fetchDocuments();
    } catch (error) {
      const message = error.response?.data?.message;
      alert(Array.isArray(message) ? message.join('\n') : message || 'Upload thất bại');
    } finally {
      setLoading(false);
    }
  };

  const summarize = async (docIds) => {
    setLoading(true);
    try {
      const { data } = await api.post('/reports', {
        title: `Báo cáo tổng hợp ${new Date().toLocaleString('vi-VN')}`,
        documentIds: docIds,
      });
      setResult(data);
    } catch (error) {
      const message = error.response?.data?.message;
      alert(Array.isArray(message) ? message.join('\n') : message || 'Tạo báo cáo thất bại');
    } finally {
      setLoading(false);
    }
  };

  const removeDocument = async (id) => {
    setLoading(true);
    try {
      await api.delete(`/documents/${id}`);
      await fetchDocuments();
    } catch (error) {
      const message = error.response?.data?.message;
      alert(Array.isArray(message) ? message.join('\n') : message || 'Xóa file thất bại');
    } finally {
      setLoading(false);
    }
  };

  return { documents, uploadFile, summarize, removeDocument, result, loading, refreshDocuments: fetchDocuments };
};

export default useDocumentAI;
