
import React, { useState } from 'react';
import { Search, Filter, Trash2, Edit, Plus, FileText } from 'lucide-react';
import { Publication, PublicationType } from '../types';
// Use namespace import and destructuring to resolve missing named exports in some environments
import * as ReactRouterDOM from 'react-router-dom';
const { useNavigate } = ReactRouterDOM as any;

interface PublicationListProps {
  publications: Publication[];
  onDelete: (id: string) => void;
}

const PublicationList: React.FC<PublicationListProps> = ({ publications, onDelete }) => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<string>('');

  const filtered = publications.filter(p => {
    const matchesSearch = p.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          p.journal.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          p.authors.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === '' || p.type === filterType;
    return matchesSearch && matchesType;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Danh mục Công báo Quốc tế</h1>
          <p className="text-slate-500">Quản lý danh sách các bài báo ISI, Scopus...</p>
        </div>
        <button 
          onClick={() => navigate('/add-publication')}
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors shadow-sm"
        >
          <Plus size={18} /> Thêm bài báo mới
        </button>
      </div>

      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col md:flex-row gap-4">
        <div className="relative flex-grow">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input
            type="text"
            placeholder="Tìm theo tên bài báo, tạp chí, tác giả..."
            className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <select
          className="border border-slate-200 rounded-lg px-4 py-2 bg-white focus:ring-2 focus:ring-blue-500 outline-none"
          value={filterType}
          onChange={(e) => setFilterType(e.target.value)}
        >
          <option value="">Tất cả loại bài</option>
          <option value="ISI">ISI</option>
          <option value="Scopus">Scopus</option>
          <option value="Q1">Q1</option>
          <option value="Q2">Q2</option>
          <option value="Khác">Khác</option>
        </select>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Bài báo & Tạp chí</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Loại</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Năm</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Tác giả</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {filtered.length > 0 ? (
                filtered.map((pub) => (
                  <tr key={pub.id} className="hover:bg-slate-50">
                    <td className="px-6 py-4">
                      <div className="text-sm font-semibold text-slate-700 line-clamp-1">{pub.title}</div>
                      <div className="text-xs text-blue-600 italic">{pub.journal}</div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex px-2 py-0.5 rounded text-xs font-bold bg-blue-100 text-blue-700">
                        {pub.type}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-600">{pub.year}</td>
                    <td className="px-6 py-4 text-sm text-slate-600 truncate max-w-[200px]">{pub.authors}</td>
                    <td className="px-6 py-4 text-right space-x-2">
                      <button 
                        onClick={() => navigate(`/edit-publication/${pub.id}`)}
                        className="text-slate-400 hover:text-blue-600 transition-colors"
                      >
                        <Edit size={16} />
                      </button>
                      <button 
                        onClick={() => onDelete(pub.id)} 
                        className="text-slate-400 hover:text-red-600 transition-colors"
                      >
                        <Trash2 size={16} />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr><td colSpan={5} className="px-6 py-12 text-center text-slate-400">Chưa có dữ liệu bài báo.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default PublicationList;
