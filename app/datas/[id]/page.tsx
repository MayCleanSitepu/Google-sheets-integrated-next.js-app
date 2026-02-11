'use client';

import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';

interface DataProps {
  nama: string;
  nomor: string;
  alamat: string;
  nama_anak: string;
  tanggal_lahir: string;
}

export default function DatasPage() {
  const params = useParams();
  const id = Array.isArray(params.id) ? params.id[0] : params.id;

  const [data, setData] = useState<DataProps | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch(`/api/datas/${id}`);

        if (!res.ok) {
          const text = await res.text();
          throw new Error(`Status ${res.status}: ${text}`);
        }

        const result = await res.json();
        setData(result);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Error');
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchData();
  }, [id]);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;
  if (!data) return <div>No data found</div>;

  return (
    <article>
      <h1>{data.nama}</h1>
      <p>Nomor: {data.nomor}</p>
      <p>Alamat: {data.alamat}</p>
      <p>Nama Anak: {data.nama_anak}</p>
      <p>Tanggal Lahir: {data.tanggal_lahir}</p>
    </article>
  );
}
