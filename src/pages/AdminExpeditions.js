import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { API_URL, authHeader } from '../config/api';
import { Plus, Upload, X, Save, Edit, Trash2, ArrowLeft } from 'lucide-react';

const AdminExpeditions = () => {
  const navigate = useNavigate();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [editing, setEditing] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [heroForm, setHeroForm] = useState({ heroTitle: 'Our Expeditions', heroSubtitle: '', testimonialTitle: 'What Our Clients Say', testimonialSubtitle: "Don't just take our word for it. Here's what participants have to say about our expeditions.", testimonials: [] });
  const [form, setForm] = useState({
    title: '', description: '', price: '', duration: '', maxParticipants: 0,
    features: '', image: '', category: '', rating: 5, reviews: 0
  });

  const load = async () => {
    try {
      setLoading(true);
      const res = await fetch(`${API_URL}/api/expeditions`);
      const json = await res.json();
      const rows = (json.data || []).map(e => ({ ...e, id: e._id || e.id, image: e.image?.startsWith('/uploads') ? `${API_URL}${e.image}` : e.image }));
      setItems(rows);
      // Load hero content
      try {
        const cres = await fetch(`${API_URL}/content/expeditions`);
        const cjson = await cres.json();
        if (cjson && cjson.data) setHeroForm(prev => ({ ...prev, ...cjson.data }));
      } catch {}
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const submit = async (e) => {
    e.preventDefault();
    try {
      setUploading(true);
      const fd = new FormData();
      Object.entries(form).forEach(([k,v]) => { if (v !== undefined && v !== null) fd.append(k, v); });
      if (imageFile) fd.append('image', imageFile);
      const tokenHeader = authHeader();
      const url = editing ? `${API_URL}/api/expeditions/${editing.id}` : `${API_URL}/api/expeditions`;
      const method = editing ? 'PUT' : 'POST';
      const res = await fetch(url, { method, headers: { ...(tokenHeader || {}) }, body: fd });
      if (!res.ok) throw new Error('save failed');
      setShowModal(false); setEditing(null); setImageFile(null);
      setForm({ title: '', description: '', price: '', duration: '', maxParticipants: 0, features: '', image: '', category: '', rating: 5, reviews: 0 });
      await load();
    } catch (err) {
      alert('Failed to save expedition. Check auth/server.');
    } finally {
      setUploading(false);
    }
  };

  const remove = async (row) => {
    if (!window.confirm('Delete this expedition?')) return;
    const tokenHeader = authHeader();
    const res = await fetch(`${API_URL}/api/expeditions/${row.id}`, { method: 'DELETE', headers: { ...(tokenHeader || {}) } });
    if (res.ok) load();
  };

  const saveHero = async () => {
    try {
      const tokenHeader = authHeader();
      const fd = new FormData();
      fd.append('data', JSON.stringify(heroForm));
      const res = await fetch(`${API_URL}/content/expeditions`, { method: 'PUT', headers: { ...(tokenHeader || {}) }, body: fd });
      if (!res.ok) throw new Error('failed');
      // Reload from server so admin reflects persisted data
      await load();
      alert('Section updated');
    } catch {
      alert('Failed to update');
    }
  };

  if (loading) return (<div className="min-h-screen bg-gray-50 flex items-center justify-center"><div className="loading-spinner" /></div>);

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <button onClick={() => navigate('/admin/dashboard')} className="p-2 text-gray-400 hover:text-gray-600"><ArrowLeft className="w-5 h-5" /></button>
              <h1 className="text-xl font-bold text-gray-900">Expeditions Management</h1>
            </div>
            <button onClick={() => { setShowModal(true); setEditing(null); }} className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 flex items-center gap-2"><Plus className="w-4 h-4" />Add Expedition</button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Section content editor */}
        <div className="bg-white rounded-xl shadow p-6 mb-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Section Content</h2>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
            <input className="md:col-span-4 px-3 py-2 border rounded" value={heroForm.heroTitle} onChange={(e)=>setHeroForm({ ...heroForm, heroTitle: e.target.value })} placeholder="Section Title" />
            <input className="md:col-span-7 px-3 py-2 border rounded" value={heroForm.heroSubtitle} onChange={(e)=>setHeroForm({ ...heroForm, heroSubtitle: e.target.value })} placeholder="Section Subtitle" />
            <button onClick={saveHero} className="md:col-span-1 px-4 py-2 bg-primary-600 text-white rounded">Save</button>
          </div>
          {/* Testimonials editor removed as requested */}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map(row => (
            <motion.div key={row.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-xl shadow overflow-hidden">
              {row.image && (<img src={row.image} alt={row.title} className="w-full h-48 object-cover" />)}
              <div className="p-4">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-semibold text-gray-900">{row.title}</h3>
                    <p className="text-sm text-gray-600 line-clamp-2">{row.description}</p>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => { setEditing(row); setForm({ ...row, features: (row.features || []).join(', ') }); setShowModal(true); }} className="p-2 text-gray-500 hover:text-gray-800"><Edit className="w-4 h-4" /></button>
                    <button onClick={() => remove(row)} className="p-2 text-red-500 hover:text-red-700"><Trash2 className="w-4 h-4" /></button>
                  </div>
                </div>
                <div className="mt-2 text-sm text-gray-700 flex justify-between"><span>{row.duration}</span><span className="font-semibold text-primary-600">{row.price}</span></div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="bg-white rounded-xl shadow-xl max-w-xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-gray-900">{editing ? 'Edit' : 'Add'} Expedition</h2>
                <button onClick={() => setShowModal(false)} className="p-2 text-gray-400 hover:text-gray-600"><X className="w-5 h-5" /></button>
              </div>
              <form onSubmit={submit} className="space-y-4">
                <input value={form.title} onChange={(e)=>setForm({ ...form, title: e.target.value })} placeholder="Title" className="w-full px-3 py-2 border rounded" required />
                <textarea value={form.description} onChange={(e)=>setForm({ ...form, description: e.target.value })} placeholder="Description" rows={4} className="w-full px-3 py-2 border rounded" />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <input value={form.price} onChange={(e)=>setForm({ ...form, price: e.target.value })} placeholder="Price (e.g., ₹2,500)" className="px-3 py-2 border rounded" />
                  <input value={form.duration} onChange={(e)=>setForm({ ...form, duration: e.target.value })} placeholder="Duration" className="px-3 py-2 border rounded" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <input type="number" value={form.maxParticipants} onChange={(e)=>setForm({ ...form, maxParticipants: Number(e.target.value) })} placeholder="Max Participants" className="px-3 py-2 border rounded" />
                  <input value={form.category} onChange={(e)=>setForm({ ...form, category: e.target.value })} placeholder="Category" className="px-3 py-2 border rounded" />
                </div>
                <input value={form.features} onChange={(e)=>setForm({ ...form, features: e.target.value })} placeholder="Features (comma separated)" className="w-full px-3 py-2 border rounded" />
                <div className="border-2 border-dashed rounded p-4 text-center">
                  <Upload className="w-6 h-6 text-gray-400 mx-auto mb-2" />
                  <input type="file" accept="image/*" onChange={(e)=> setImageFile(e.target.files?.[0] || null)} className="hidden" id="expedition-image" />
                  <label htmlFor="expedition-image" className="cursor-pointer text-primary-600">Choose image</label>
                </div>
                <div className="flex gap-3 pt-2">
                  <button type="button" onClick={()=>setShowModal(false)} className="flex-1 px-4 py-2 border rounded">Cancel</button>
                  <button type="submit" disabled={uploading} className="flex-1 px-4 py-2 bg-primary-600 text-white rounded flex items-center justify-center gap-2">{uploading ? 'Saving...' : (<><Save className="w-4 h-4" />Save</>)}</button>
                </div>
              </form>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default AdminExpeditions;





