'use client';

import { useParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { ArrowLeft, Mail, MapPin, Baby, Calendar, Code, Download, MessageCircle, Copy, Check } from 'lucide-react';

interface DataProps {
  id: string;
  nama: string;
  nomor: string;
  alamat: string;
  nama_anak: string;
  tanggal_lahir: string;
}

export default function DataDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = Array.isArray(params.id) ? params.id[0] : params.id;

  const [data, setData] = useState<DataProps | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch(`/api/datas/${id}`, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
          },
        });

        if (!res.ok) {
          const text = await res.text();
          throw new Error(`Status ${res.status}: ${text}`);
        }

        const result = await res.json();
        setData({ id: id as string, ...result });
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Error fetching data');
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchData();
  }, [id]);

  const handleCopy = () => {
    navigator.clipboard.writeText(id as string);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
          <p className="text-slate-400 mt-4">Loading data...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4">
        <div className="bg-red-500/10 border border-red-500/50 rounded-lg p-6 max-w-md w-full text-center">
          <p className="text-red-400">Error: {error}</p>
          <button
            onClick={() => router.back()}
            className="mt-4 inline-block text-blue-400 hover:text-blue-300 transition-colors"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4">
        <div className="text-center">
          <p className="text-slate-400">No data found</p>
          <button
            onClick={() => router.back()}
            className="mt-4 text-blue-400 hover:text-blue-300 transition-colors"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-4 md:p-8">
      {/* Header */}
      <div className="mb-8">
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors mb-6"
        >
          <ArrowLeft size={20} />
          <span>Back</span>
        </button>
        
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-4xl font-bold text-white mb-2">{data.nama}</h1>
            <p className="text-slate-400">Record Details & Information</p>
          </div>
          <div className="text-right">
            <p className="text-sm text-slate-500">Record ID</p>
            <div className="flex items-center gap-2 mt-1">
              <code className="text-blue-400 bg-blue-500/10 px-3 py-1 rounded text-sm">{id}</code>
              <button
                onClick={handleCopy}
                className="p-1 hover:bg-slate-700 rounded transition-colors"
                title="Copy ID"
              >
                {copied ? <Check size={18} className="text-green-400" /> : <Copy size={18} className="text-slate-400" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Analytics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-gradient-to-br from-blue-500/20 to-blue-500/5 border border-blue-500/30 rounded-lg p-6">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-slate-400 text-sm">Name</p>
              <p className="text-white font-semibold mt-1 truncate">{data.nama.substring(0, 15)}</p>
            </div>
            <Mail size={24} className="text-blue-400" />
          </div>
        </div>

        <div className="bg-gradient-to-br from-purple-500/20 to-purple-500/5 border border-purple-500/30 rounded-lg p-6">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-slate-400 text-sm">Phone Number</p>
              <p className="text-white font-semibold mt-1">{data.nomor}</p>
            </div>
            <Code size={24} className="text-purple-400" />
          </div>
        </div>

        <div className="bg-gradient-to-br from-green-500/20 to-green-500/5 border border-green-500/30 rounded-lg p-6">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-slate-400 text-sm">Child Name</p>
              <p className="text-white font-semibold mt-1 truncate">{data.nama_anak.substring(0, 15)}</p>
            </div>
            <Baby size={24} className="text-green-400" />
          </div>
        </div>

        <div className="bg-gradient-to-br from-orange-500/20 to-orange-500/5 border border-orange-500/30 rounded-lg p-6">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-slate-400 text-sm">Birth Date</p>
              <p className="text-white font-semibold mt-1">{new Date(data.tanggal_lahir).toLocaleDateString()}</p>
            </div>
            <Calendar size={24} className="text-orange-400" />
          </div>
        </div>
      </div>

      {/* Main Detail Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Information */}
        <div className="lg:col-span-2">
          <div className="bg-slate-800/50 border border-slate-700/50 rounded-lg p-8 backdrop-blur-sm">
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
              <MapPin size={24} className="text-blue-400" />
              Full Details
            </h2>

            <div className="space-y-6">
              <div>
                <label className="text-slate-400 text-sm font-semibold mb-2 block">Full Name</label>
                <div className="bg-slate-700/30 border border-slate-600/50 rounded-lg p-4">
                  <p className="text-white text-lg font-medium">{data.nama}</p>
                </div>
              </div>

              <div>
                <label className="text-slate-400 text-sm font-semibold mb-2 block">Phone Number</label>
                <div className="bg-slate-700/30 border border-slate-600/50 rounded-lg p-4">
                  <p className="text-white text-lg font-medium">{data.nomor}</p>
                </div>
              </div>

              <div>
                <label className="text-slate-400 text-sm font-semibold mb-2 block">Address</label>
                <div className="bg-slate-700/30 border border-slate-600/50 rounded-lg p-4">
                  <p className="text-white text-lg font-medium">{data.alamat}</p>
                </div>
              </div>

              <div>
                <label className="text-slate-400 text-sm font-semibold mb-2 block">Child Name</label>
                <div className="bg-slate-700/30 border border-slate-600/50 rounded-lg p-4">
                  <p className="text-white text-lg font-medium">{data.nama_anak}</p>
                </div>
              </div>

              <div>
                <label className="text-slate-400 text-sm font-semibold mb-2 block">Date of Birth</label>
                <div className="bg-slate-700/30 border border-slate-600/50 rounded-lg p-4">
                  <p className="text-white text-lg font-medium">
                    {new Date(data.tanggal_lahir).toLocaleDateString('id-ID', {
                      weekday: 'long',
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar - Quick Actions */}
        <div className="lg:col-span-1">
          <div className="sticky top-8">
            <div className="bg-slate-800/50 border border-slate-700/50 rounded-lg p-6 backdrop-blur-sm mb-6">
              <h3 className="text-lg font-bold text-white mb-4">Quick Actions</h3>
              
              <div className="space-y-3">
                <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition-colors flex items-center justify-center gap-2">
                  <MessageCircle size={18} />
                  Edit Record
                </button>
                
                <button className="w-full bg-slate-700 hover:bg-slate-600 text-white font-semibold py-3 rounded-lg transition-colors flex items-center justify-center gap-2">
                  <Download size={18} />
                  Export PDF
                </button>
                
                <button className="w-full border border-red-500/50 hover:bg-red-500/10 text-red-400 font-semibold py-3 rounded-lg transition-colors">
                  Delete Record
                </button>
              </div>
            </div>

            {/* Info Card */}
            <div className="bg-slate-800/50 border border-slate-700/50 rounded-lg p-6 backdrop-blur-sm">
              <h3 className="text-lg font-bold text-white mb-4">Record Info</h3>
              
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-400">Status</span>
                  <span className="bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-xs font-semibold">Active</span>
                </div>
                
                <div className="flex justify-between">
                  <span className="text-slate-400">Created</span>
                  <span className="text-slate-300">Today</span>
                </div>
                
                <div className="flex justify-between">
                  <span className="text-slate-400">Last Updated</span>
                  <span className="text-slate-300">Just now</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
