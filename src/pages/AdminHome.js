import React, { useEffect, useState } from 'react';
import { API_URL, authHeader } from '../config/api';

const AdminHome = () => {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({ featuredTitle: 'Featured Captures', featuredSubtitle: '', homeTestimonialTitle: 'What Clients Say', homeTestimonialSubtitle: "", homeTestimonials: [] });

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch(`${API_URL}/content/home`);
        if (res.ok) {
          const json = await res.json();
          if (json && json.data) setForm(prev => ({ ...prev, ...json.data }));
        }
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const save = async (e) => {
    e.preventDefault();
    try {
      setSaving(true);
      const fd = new FormData();
      fd.append('data', JSON.stringify(form));
      const res = await fetch(`${API_URL}/content/home`, { method: 'PUT', headers: { ...(authHeader()||{}) }, body: fd });
      if (!res.ok) throw new Error('failed');
      alert('Saved');
    } catch {
      alert('Failed to save');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return (<div className="min-h-screen bg-gray-50 flex items-center justify-center"><div className="loading-spinner" /></div>);

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-3xl mx-auto bg-white rounded-xl shadow p-6 space-y-4">
        <h1 className="text-xl font-bold text-gray-900">Homepage Content</h1>
        <form onSubmit={save} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Featured Title</label>
            <input value={form.featuredTitle} onChange={(e)=>setForm({ ...form, featuredTitle: e.target.value })} className="w-full px-3 py-2 border rounded" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Featured Subtitle</label>
            <textarea value={form.featuredSubtitle} onChange={(e)=>setForm({ ...form, featuredSubtitle: e.target.value })} rows={3} className="w-full px-3 py-2 border rounded" />
          </div>
          <hr />
          <h2 className="text-lg font-semibold text-gray-900">Homepage Testimonials</h2>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
            <input className="md:col-span-5 px-3 py-2 border rounded" placeholder="Testimonials Title" value={form.homeTestimonialTitle} onChange={(e)=>setForm({ ...form, homeTestimonialTitle: e.target.value })} />
            <input className="md:col-span-7 px-3 py-2 border rounded" placeholder="Testimonials Subtitle" value={form.homeTestimonialSubtitle} onChange={(e)=>setForm({ ...form, homeTestimonialSubtitle: e.target.value })} />
          </div>
          <div>
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-medium text-gray-900">Testimonials</h3>
              <button type="button" onClick={()=> setForm(prev => ({ ...prev, homeTestimonials: [...(prev.homeTestimonials||[]), { name: '', role: '', company: '', text: '', rating: 5, image: '' }] }))} className="text-primary-600 text-sm">+ Add</button>
            </div>
            <div className="space-y-3">
              {(form.homeTestimonials || []).map((t, idx) => (
                <div key={idx} className="grid grid-cols-1 md:grid-cols-12 gap-3 border rounded p-3">
                  <input className="md:col-span-3 px-3 py-2 border rounded" placeholder="Name" value={t.name || ''} onChange={(e)=>{
                    const v=e.target.value; setForm(prev => ({ ...prev, homeTestimonials: prev.homeTestimonials.map((x,i)=> i===idx ? { ...x, name: v } : x) }));
                  }} />
                  <input className="md:col-span-3 px-3 py-2 border rounded" placeholder="Role" value={t.role || ''} onChange={(e)=>{
                    const v=e.target.value; setForm(prev => ({ ...prev, homeTestimonials: prev.homeTestimonials.map((x,i)=> i===idx ? { ...x, role: v } : x) }));
                  }} />
                  <input className="md:col-span-3 px-3 py-2 border rounded" placeholder="Company" value={t.company || ''} onChange={(e)=>{
                    const v=e.target.value; setForm(prev => ({ ...prev, homeTestimonials: prev.homeTestimonials.map((x,i)=> i===idx ? { ...x, company: v } : x) }));
                  }} />
                  <input className="md:col-span-2 px-3 py-2 border rounded" type="number" min={1} max={5} placeholder="Rating" value={t.rating ?? 5} onChange={(e)=>{
                    const v=Number(e.target.value); setForm(prev => ({ ...prev, homeTestimonials: prev.homeTestimonials.map((x,i)=> i===idx ? { ...x, rating: v } : x) }));
                  }} />
                  <button type="button" onClick={()=> setForm(prev => ({ ...prev, homeTestimonials: prev.homeTestimonials.filter((_,i)=> i!==idx) }))} className="md:col-span-1 text-red-600 text-sm">Remove</button>
                  <input className="md:col-span-12 px-3 py-2 border rounded" placeholder="Text" value={t.text || ''} onChange={(e)=>{
                    const v=e.target.value; setForm(prev => ({ ...prev, homeTestimonials: prev.homeTestimonials.map((x,i)=> i===idx ? { ...x, text: v } : x) }));
                  }} />
                  <div className="md:col-span-12 grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
                    <input className="md:col-span-9 px-3 py-2 border rounded" placeholder="Image URL (or /uploads/...)" value={t.image || ''} onChange={(e)=>{
                      const v=e.target.value; setForm(prev => ({ ...prev, homeTestimonials: prev.homeTestimonials.map((x,i)=> i===idx ? { ...x, image: v } : x) }));
                    }} />
                    <div className="md:col-span-3">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={async (e) => {
                          const file = e.target.files?.[0];
                          if (!file) return;
                          try {
                            const fd = new FormData();
                            fd.append('file', file);
                            const res = await fetch(`${API_URL}/uploads`, { method: 'POST', headers: { ...(authHeader()||{}) }, body: fd });
                            const json = await res.json();
                            if (res.ok && json.url) {
                              const url = json.url.startsWith('/uploads') ? `${API_URL}${json.url}` : json.url;
                              setForm(prev => ({ ...prev, homeTestimonials: prev.homeTestimonials.map((x,i)=> i===idx ? { ...x, image: url } : x) }));
                            }
                          } catch {}
                        }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="flex justify-end">
            <button type="submit" disabled={saving} className="px-4 py-2 bg-primary-600 text-white rounded">{saving ? 'Saving...' : 'Save'}</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AdminHome;


