import React, { useEffect, useState } from 'react';
import { API_URL, authHeader } from '../config/api';

const AdminSubscribers = () => {
  const [subs, setSubs] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    try {
      setLoading(true);
      const res = await fetch(`${API_URL}/api/subscribers`, { headers: { ...(authHeader()||{}) } });
      const json = await res.json();
      setSubs(json.data || []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  if (loading) return (<div className="min-h-screen bg-gray-50 flex items-center justify-center"><div className="loading-spinner" /></div>);

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto bg-white rounded-xl shadow p-6">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-xl font-bold text-gray-900">Blog Subscribers</h1>
          <button onClick={load} className="px-3 py-2 border rounded">Refresh</button>
        </div>
        {subs.length === 0 ? (
          <p className="text-gray-600">No subscribers yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead>
                <tr className="text-left text-sm text-gray-600">
                  <th className="py-2 pr-4">Email</th>
                  <th className="py-2 pr-4">Name</th>
                  <th className="py-2 pr-4">Source</th>
                  <th className="py-2 pr-4">Subscribed</th>
                </tr>
              </thead>
              <tbody>
                {subs.map((s) => (
                  <tr key={s._id || s.id} className="border-t text-sm">
                    <td className="py-2 pr-4">{s.email}</td>
                    <td className="py-2 pr-4">{s.name || '-'}</td>
                    <td className="py-2 pr-4">{s.source || 'blog'}</td>
                    <td className="py-2 pr-4">{new Date(s.createdAt).toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminSubscribers;





