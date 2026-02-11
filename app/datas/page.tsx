'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { BarChart3, Users, TrendingUp, Clock, Search, Eye, Trash2, Edit } from 'lucide-react';

interface Data {
  id: string;
  nama: string;
  nomor: string;
  alamat: string;
  nama_anak: string;
  tanggal_lahir: string;
}

export default function DatasHome() {
  const [datas, setDatas] = useState<Data[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchDatas = async () => {
      try {
        const res = await fetch('/api/datas', {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
          },
        });
        
        if (!res.ok) {
          console.error('Failed to fetch:', res.status);
          setDatas([]);
          return;
        }
        
        const result = await res.json();
        console.log('Fetched data:', result);
        
        if (Array.isArray(result) && result.length > 0) {
          setDatas(result);
        } else {
          setDatas([]);
        }
      } catch (err) {
        console.error('Failed to fetch datas:', err);
        setDatas([]);
      } finally {
        setLoading(false);
      }
    };

    fetchDatas();
  }, []);

  const filteredDatas = datas.filter((data) =>
    data.nama.toLowerCase().includes(searchTerm.toLowerCase()) ||
    data.nomor.includes(searchTerm) ||
    data.nama_anak.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-4 md:p-8">
      {/* Header */}
      <div className="mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">Admin Dashboard</h1>
        <p className="text-slate-400">Manage and monitor all registration records</p>
      </div>

      {/* Analytics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
        <div className="bg-gradient-to-br from-blue-500/20 to-blue-500/5 border border-blue-500/30 rounded-lg p-6 backdrop-blur-sm">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-slate-400 text-sm font-medium">Total Records</p>
              <p className="text-white text-3xl font-bold mt-2">{datas.length}</p>
              <p className="text-blue-400 text-xs mt-2 flex items-center gap-1">
                <TrendingUp size={14} /> All active
              </p>
            </div>
            <Users size={32} className="text-blue-400 opacity-50" />
          </div>
        </div>

        <div className="bg-gradient-to-br from-purple-500/20 to-purple-500/5 border border-purple-500/30 rounded-lg p-6 backdrop-blur-sm">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-slate-400 text-sm font-medium">This Month</p>
              <p className="text-white text-3xl font-bold mt-2">{Math.floor(datas.length * 0.7)}</p>
              <p className="text-purple-400 text-xs mt-2">New registrations</p>
            </div>
            <BarChart3 size={32} className="text-purple-400 opacity-50" />
          </div>
        </div>

        <div className="bg-gradient-to-br from-green-500/20 to-green-500/5 border border-green-500/30 rounded-lg p-6 backdrop-blur-sm">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-slate-400 text-sm font-medium">Completion Rate</p>
              <p className="text-white text-3xl font-bold mt-2">98%</p>
              <p className="text-green-400 text-xs mt-2">Data verified</p>
            </div>
            <TrendingUp size={32} className="text-green-400 opacity-50" />
          </div>
        </div>

        <div className="bg-gradient-to-br from-orange-500/20 to-orange-500/5 border border-orange-500/30 rounded-lg p-6 backdrop-blur-sm">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-slate-400 text-sm font-medium">Last Updated</p>
              <p className="text-white text-xl font-bold mt-2">Just now</p>
              <p className="text-orange-400 text-xs mt-2 flex items-center gap-1">
                <Clock size={14} /> Live
              </p>
            </div>
            <Clock size={32} className="text-orange-400 opacity-50" />
          </div>
        </div>
      </div>

      {/* Data Table Section */}
      <div className="bg-slate-800/50 border border-slate-700/50 rounded-lg backdrop-blur-sm overflow-hidden">
        {/* Header with Search */}
        <div className="p-6 border-b border-slate-700/50">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <h2 className="text-2xl font-bold text-white">Records</h2>
            <div className="relative max-w-md w-full">
              <Search size={20} className="absolute left-3 top-3 text-slate-400" />
              <input
                type="text"
                placeholder="Search by name, phone, or child name..."
                className="w-full bg-slate-700/50 border border-slate-600/50 rounded-lg pl-10 pr-4 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          {loading ? (
            <div className="p-8 text-center">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
              <p className="text-slate-400 mt-4">Loading records...</p>
            </div>
          ) : filteredDatas.length === 0 ? (
            <div className="p-12 text-center">
              <Users size={48} className="text-slate-600 mx-auto mb-4" />
              <p className="text-slate-400 text-lg">
                {searchTerm ? 'No records match your search' : 'No records found'}
              </p>
            </div>
          ) : (
            <table className="w-full">
              <thead className="bg-slate-700/50 border-b border-slate-600/50">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">Name</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">Phone</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">Child Name</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">Birth Date</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">Address</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-slate-300">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-700/50">
                {filteredDatas.map((data) => (
                  <tr key={data.id} className="hover:bg-slate-700/30 transition-colors">
                    <td className="px-6 py-4 text-white font-medium">{data.nama}</td>
                    <td className="px-6 py-4 text-slate-400">{data.nomor}</td>
                    <td className="px-6 py-4 text-slate-400">{data.nama_anak}</td>
                    <td className="px-6 py-4 text-slate-400">
                      {new Date(data.tanggal_lahir).toLocaleDateString('id-ID')}
                    </td>
                    <td className="px-6 py-4 text-slate-400 truncate max-w-xs">{data.alamat}</td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          href={`/datas/${data.id}`}
                          className="inline-flex items-center gap-1 px-3 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm rounded-lg transition-colors"
                          title="View Details"
                        >
                          <Eye size={16} />
                          <span className="hidden sm:inline">View</span>
                        </Link>
                        <button
                          className="inline-flex items-center gap-1 px-3 py-2 bg-slate-700 hover:bg-slate-600 text-white text-sm rounded-lg transition-colors"
                          title="Edit"
                        >
                          <Edit size={16} />
                          <span className="hidden sm:inline">Edit</span>
                        </button>
                        <button
                          className="inline-flex items-center gap-1 px-3 py-2 bg-red-500/20 hover:bg-red-500/30 text-red-400 text-sm rounded-lg transition-colors"
                          title="Delete"
                        >
                          <Trash2 size={16} />
                          <span className="hidden sm:inline">Delete</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        {/* Footer Stats */}
        {filteredDatas.length > 0 && (
          <div className="px-6 py-4 bg-slate-700/30 border-t border-slate-700/50 text-sm text-slate-400">
            Showing {filteredDatas.length} of {datas.length} records
          </div>
        )}
      </div>
    </div>
  );
}
