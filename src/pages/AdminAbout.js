import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { API_URL, authHeader } from '../config/api';
import { motion } from 'framer-motion';
import { Save, Upload, ArrowLeft } from 'lucide-react';

const AdminAbout = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [imageFile, setImageFile] = useState(null);
  const [form, setForm] = useState({
    personalStory: {
      title: 'The Journey Begins',
      content: [
        ''
      ],
      quote: '',
      image: ''
    },
    achievements: [],
    equipment: [],
    skills: [],
    certifications: [],
    testimonials: [],
    press: [],
    faqs: [],
    timeline: []
  });

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch(`${API_URL}/content/about`);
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

  const updateStoryContent = (idx, value) => {
    setForm(prev => ({
      ...prev,
      personalStory: {
        ...prev.personalStory,
        content: prev.personalStory.content.map((p, i) => i === idx ? value : p)
      }
    }));
  };

  const addParagraph = () => {
    setForm(prev => ({
      ...prev,
      personalStory: {
        ...prev.personalStory,
        content: [...(prev.personalStory.content || []), '']
      }
    }));
  };

  // ========== Achievements ==========
  const addAchievement = () => {
    setForm(prev => ({
      ...prev,
      achievements: [...(prev.achievements || []), { title: '', description: '', iconName: 'award' }]
    }));
  };
  const updateAchievement = (idx, key, value) => {
    setForm(prev => ({
      ...prev,
      achievements: prev.achievements.map((a, i) => i === idx ? { ...a, [key]: value } : a)
    }));
  };
  const removeAchievement = (idx) => {
    setForm(prev => ({
      ...prev,
      achievements: prev.achievements.filter((_, i) => i !== idx)
    }));
  };

  // ========== Equipment ==========
  const addEquipment = () => {
    setForm(prev => ({
      ...prev,
      equipment: [...(prev.equipment || []), { name: '', type: '' }]
    }));
  };
  const updateEquipment = (idx, key, value) => {
    setForm(prev => ({
      ...prev,
      equipment: prev.equipment.map((e, i) => i === idx ? { ...e, [key]: value } : e)
    }));
  };
  const removeEquipment = (idx) => {
    setForm(prev => ({
      ...prev,
      equipment: prev.equipment.filter((_, i) => i !== idx)
    }));
  };

  // ========== Skills ==========
  const addSkill = () => {
    setForm(prev => ({
      ...prev,
      skills: [...(prev.skills || []), { name: '', level: 50 }]
    }));
  };
  const updateSkill = (idx, key, value) => {
    setForm(prev => ({
      ...prev,
      skills: prev.skills.map((s, i) => i === idx ? { ...s, [key]: value } : s)
    }));
  };
  const removeSkill = (idx) => {
    setForm(prev => ({
      ...prev,
      skills: prev.skills.filter((_, i) => i !== idx)
    }));
  };

  // ========== Certifications ==========
  const addCertification = () => {
    setForm(prev => ({
      ...prev,
      certifications: [...(prev.certifications || []), { title: '', issuer: '', year: '', description: '' }]
    }));
  };
  const updateCertification = (idx, key, value) => {
    setForm(prev => ({
      ...prev,
      certifications: prev.certifications.map((c, i) => i === idx ? { ...c, [key]: value } : c)
    }));
  };
  const removeCertification = (idx) => {
    setForm(prev => ({
      ...prev,
      certifications: prev.certifications.filter((_, i) => i !== idx)
    }));
  };

  // ========== Testimonials ==========
  const addTestimonial = () => {
    setForm(prev => ({
      ...prev,
      testimonials: [...(prev.testimonials || []), { name: '', role: '', content: '', rating: 5 }]
    }));
  };
  const updateTestimonial = (idx, key, value) => {
    setForm(prev => ({
      ...prev,
      testimonials: prev.testimonials.map((t, i) => i === idx ? { ...t, [key]: value } : t)
    }));
  };
  const removeTestimonial = (idx) => {
    setForm(prev => ({
      ...prev,
      testimonials: prev.testimonials.filter((_, i) => i !== idx)
    }));
  };

  // ========== Press ==========
  const addPress = () => {
    setForm(prev => ({
      ...prev,
      press: [...(prev.press || []), { title: '', outlet: '', date: '', url: '', summary: '' }]
    }));
  };
  const updatePress = (idx, key, value) => {
    setForm(prev => ({
      ...prev,
      press: prev.press.map((p, i) => i === idx ? { ...p, [key]: value } : p)
    }));
  };
  const removePress = (idx) => {
    setForm(prev => ({
      ...prev,
      press: prev.press.filter((_, i) => i !== idx)
    }));
  };

  // ========== FAQs ==========
  const addFaq = () => {
    setForm(prev => ({
      ...prev,
      faqs: [...(prev.faqs || []), { q: '', a: '' }]
    }));
  };
  const updateFaq = (idx, key, value) => {
    setForm(prev => ({
      ...prev,
      faqs: prev.faqs.map((f, i) => i === idx ? { ...f, [key]: value } : f)
    }));
  };
  const removeFaq = (idx) => {
    setForm(prev => ({
      ...prev,
      faqs: prev.faqs.filter((_, i) => i !== idx)
    }));
  };

  // ========== Timeline ==========
  const addTimeline = () => {
    setForm(prev => ({
      ...prev,
      timeline: [...(prev.timeline || []), { title: '', year: '', description: '' }]
    }));
  };
  const updateTimeline = (idx, key, value) => {
    setForm(prev => ({
      ...prev,
      timeline: prev.timeline.map((t, i) => i === idx ? { ...t, [key]: value } : t)
    }));
  };
  const removeTimeline = (idx) => {
    setForm(prev => ({
      ...prev,
      timeline: prev.timeline.filter((_, i) => i !== idx)
    }));
  };

  const onSave = async (e) => {
    e.preventDefault();
    try {
      setSaving(true);
      const tokenHeader = authHeader();
      const formData = new FormData();
      formData.append('data', JSON.stringify(form));
      if (imageFile) formData.append('image', imageFile);
      const res = await fetch(`${API_URL}/content/about`, {
        method: 'PUT',
        headers: { ...(tokenHeader || {}) },
        body: formData
      });
      if (!res.ok) throw new Error('save failed');
      navigate('/admin/dashboard');
    } catch (e) {
      alert('Failed to save. Please check your connection and auth.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="loading-spinner" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <button onClick={() => navigate('/admin/dashboard')} className="p-2 text-gray-500 hover:text-gray-800">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-xl font-bold text-gray-900">Edit About Page</h1>
          <div />
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <form onSubmit={onSave} className="space-y-6">
          <div className="bg-white rounded-xl shadow p-6 space-y-4">
            <h2 className="text-lg font-semibold text-gray-900">Personal Story</h2>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
              <input
                type="text"
                value={form.personalStory.title || ''}
                onChange={(e) => setForm(prev => ({ ...prev, personalStory: { ...prev.personalStory, title: e.target.value } }))}
                className="w-full px-3 py-2 border rounded-lg"
              />
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">Paragraphs</label>
              {(form.personalStory.content || []).map((p, idx) => (
                <textarea
                  key={idx}
                  value={p}
                  onChange={(e) => updateStoryContent(idx, e.target.value)}
                  rows={3}
                  className="w-full px-3 py-2 border rounded-lg"
                />
              ))}
              <button type="button" onClick={addParagraph} className="text-primary-600 text-sm">+ Add paragraph</button>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Quote</label>
              <input
                type="text"
                value={form.personalStory.quote || ''}
                onChange={(e) => setForm(prev => ({ ...prev, personalStory: { ...prev.personalStory, quote: e.target.value } }))}
                className="w-full px-3 py-2 border rounded-lg"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Hero Image</label>
              <div className="border-2 border-dashed p-4 rounded-lg text-center">
                <Upload className="w-6 h-6 text-gray-400 mx-auto mb-2" />
                <input type="file" accept="image/*" onChange={(e)=> setImageFile(e.target.files?.[0] || null)} className="hidden" id="about-image" />
                <label htmlFor="about-image" className="cursor-pointer text-primary-600">Choose an image</label>
                {form.personalStory.image && (
                  <div className="mt-3">
                    <img src={form.personalStory.image} alt="about" className="h-32 object-cover rounded" />
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Achievements Editor */}
          <div className="bg-white rounded-xl shadow p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900">Achievements</h2>
              <button type="button" onClick={addAchievement} className="text-primary-600 text-sm">+ Add achievement</button>
            </div>
            <div className="space-y-4">
              {(form.achievements || []).map((a, idx) => (
                <div key={idx} className="grid grid-cols-1 md:grid-cols-12 gap-3 border rounded-lg p-3">
                  <input
                    type="text"
                    placeholder="Title"
                    value={a.title || ''}
                    onChange={(e)=>updateAchievement(idx,'title',e.target.value)}
                    className="md:col-span-3 px-3 py-2 border rounded"
                  />
                  <input
                    type="text"
                    placeholder="Description"
                    value={a.description || ''}
                    onChange={(e)=>updateAchievement(idx,'description',e.target.value)}
                    className="md:col-span-7 px-3 py-2 border rounded"
                  />
                  <select
                    value={a.iconName || 'award'}
                    onChange={(e)=>updateAchievement(idx,'iconName',e.target.value)}
                    className="md:col-span-1 px-3 py-2 border rounded"
                  >
                    <option value="award">award</option>
                    <option value="camera">camera</option>
                    <option value="users">users</option>
                    <option value="star">star</option>
                  </select>
                  <button type="button" onClick={()=>removeAchievement(idx)} className="md:col-span-1 text-red-600 text-sm">Remove</button>
                </div>
              ))}
            </div>
          </div>

          {/* Equipment Editor */}
          <div className="bg-white rounded-xl shadow p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900">Equipment</h2>
              <button type="button" onClick={addEquipment} className="text-primary-600 text-sm">+ Add equipment</button>
            </div>
            <div className="space-y-3">
              {(form.equipment || []).map((e, idx) => (
                <div key={idx} className="grid grid-cols-1 md:grid-cols-12 gap-3 border rounded-lg p-3">
                  <input
                    type="text"
                    placeholder="Name"
                    value={e.name || ''}
                    onChange={(ev)=>updateEquipment(idx,'name',ev.target.value)}
                    className="md:col-span-6 px-3 py-2 border rounded"
                  />
                  <input
                    type="text"
                    placeholder="Type"
                    value={e.type || ''}
                    onChange={(ev)=>updateEquipment(idx,'type',ev.target.value)}
                    className="md:col-span-5 px-3 py-2 border rounded"
                  />
                  <button type="button" onClick={()=>removeEquipment(idx)} className="md:col-span-1 text-red-600 text-sm">Remove</button>
                </div>
              ))}
            </div>
          </div>

          {/* Skills Editor */}
          <div className="bg-white rounded-xl shadow p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900">Skills</h2>
              <button type="button" onClick={addSkill} className="text-primary-600 text-sm">+ Add skill</button>
            </div>
            <div className="space-y-3">
              {(form.skills || []).map((s, idx) => (
                <div key={idx} className="grid grid-cols-1 md:grid-cols-12 gap-3 border rounded-lg p-3">
                  <input
                    type="text"
                    placeholder="Name"
                    value={s.name || ''}
                    onChange={(ev)=>updateSkill(idx,'name',ev.target.value)}
                    className="md:col-span-6 px-3 py-2 border rounded"
                  />
                  <input
                    type="number"
                    min={0}
                    max={100}
                    placeholder="Level (0-100)"
                    value={s.level ?? 50}
                    onChange={(ev)=>updateSkill(idx,'level', Number(ev.target.value))}
                    className="md:col-span-5 px-3 py-2 border rounded"
                  />
                  <button type="button" onClick={()=>removeSkill(idx)} className="md:col-span-1 text-red-600 text-sm">Remove</button>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications Editor */}
          <div className="bg-white rounded-xl shadow p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900">Certifications</h2>
              <button type="button" onClick={addCertification} className="text-primary-600 text-sm">+ Add certification</button>
            </div>
            <div className="space-y-3">
              {(form.certifications || []).map((c, idx) => (
                <div key={idx} className="grid grid-cols-1 md:grid-cols-12 gap-3 border rounded-lg p-3">
                  <input className="md:col-span-4 px-3 py-2 border rounded" placeholder="Title" value={c.title || ''} onChange={(e)=>updateCertification(idx,'title',e.target.value)} />
                  <input className="md:col-span-3 px-3 py-2 border rounded" placeholder="Issuer" value={c.issuer || ''} onChange={(e)=>updateCertification(idx,'issuer',e.target.value)} />
                  <input className="md:col-span-2 px-3 py-2 border rounded" placeholder="Year" value={c.year || ''} onChange={(e)=>updateCertification(idx,'year',e.target.value)} />
                  <input className="md:col-span-2 px-3 py-2 border rounded" placeholder="Description" value={c.description || ''} onChange={(e)=>updateCertification(idx,'description',e.target.value)} />
                  <button type="button" onClick={()=>removeCertification(idx)} className="md:col-span-1 text-red-600 text-sm">Remove</button>
                </div>
              ))}
            </div>
          </div>

          {/* Testimonials Editor */}
          <div className="bg-white rounded-xl shadow p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900">Testimonials</h2>
              <button type="button" onClick={addTestimonial} className="text-primary-600 text-sm">+ Add testimonial</button>
            </div>
            <div className="space-y-3">
              {(form.testimonials || []).map((t, idx) => (
                <div key={idx} className="grid grid-cols-1 md:grid-cols-12 gap-3 border rounded-lg p-3">
                  <input className="md:col-span-3 px-3 py-2 border rounded" placeholder="Name" value={t.name || ''} onChange={(e)=>updateTestimonial(idx,'name',e.target.value)} />
                  <input className="md:col-span-3 px-3 py-2 border rounded" placeholder="Role" value={t.role || ''} onChange={(e)=>updateTestimonial(idx,'role',e.target.value)} />
                  <input className="md:col-span-2 px-3 py-2 border rounded" type="number" min={1} max={5} placeholder="Rating" value={t.rating ?? 5} onChange={(e)=>updateTestimonial(idx,'rating', Number(e.target.value))} />
                  <input className="md:col-span-3 px-3 py-2 border rounded" placeholder="Content" value={t.content || ''} onChange={(e)=>updateTestimonial(idx,'content',e.target.value)} />
                  <button type="button" onClick={()=>removeTestimonial(idx)} className="md:col-span-1 text-red-600 text-sm">Remove</button>
                </div>
              ))}
            </div>
          </div>

          {/* Press Editor */}
          <div className="bg-white rounded-xl shadow p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900">Press</h2>
              <button type="button" onClick={addPress} className="text-primary-600 text-sm">+ Add press item</button>
            </div>
            <div className="space-y-3">
              {(form.press || []).map((p, idx) => (
                <div key={idx} className="grid grid-cols-1 md:grid-cols-12 gap-3 border rounded-lg p-3">
                  <input className="md:col-span-3 px-3 py-2 border rounded" placeholder="Title" value={p.title || ''} onChange={(e)=>updatePress(idx,'title',e.target.value)} />
                  <input className="md:col-span-2 px-3 py-2 border rounded" placeholder="Outlet" value={p.outlet || ''} onChange={(e)=>updatePress(idx,'outlet',e.target.value)} />
                  <input className="md:col-span-2 px-3 py-2 border rounded" placeholder="Date" value={p.date || ''} onChange={(e)=>updatePress(idx,'date',e.target.value)} />
                  <input className="md:col-span-3 px-3 py-2 border rounded" placeholder="URL" value={p.url || ''} onChange={(e)=>updatePress(idx,'url',e.target.value)} />
                  <input className="md:col-span-1 px-3 py-2 border rounded" placeholder="Summary" value={p.summary || ''} onChange={(e)=>updatePress(idx,'summary',e.target.value)} />
                  <button type="button" onClick={()=>removePress(idx)} className="md:col-span-1 text-red-600 text-sm">Remove</button>
                </div>
              ))}
            </div>
          </div>

          {/* FAQs Editor */}
          <div className="bg-white rounded-xl shadow p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900">FAQs</h2>
              <button type="button" onClick={addFaq} className="text-primary-600 text-sm">+ Add FAQ</button>
            </div>
            <div className="space-y-3">
              {(form.faqs || []).map((f, idx) => (
                <div key={idx} className="grid grid-cols-1 md:grid-cols-12 gap-3 border rounded-lg p-3">
                  <input className="md:col-span-5 px-3 py-2 border rounded" placeholder="Question" value={f.q || ''} onChange={(e)=>updateFaq(idx,'q',e.target.value)} />
                  <input className="md:col-span-6 px-3 py-2 border rounded" placeholder="Answer" value={f.a || ''} onChange={(e)=>updateFaq(idx,'a',e.target.value)} />
                  <button type="button" onClick={()=>removeFaq(idx)} className="md:col-span-1 text-red-600 text-sm">Remove</button>
                </div>
              ))}
            </div>
          </div>

          {/* Timeline Editor */}
          <div className="bg-white rounded-xl shadow p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900">Timeline</h2>
              <button type="button" onClick={addTimeline} className="text-primary-600 text-sm">+ Add timeline item</button>
            </div>
            <div className="space-y-3">
              {(form.timeline || []).map((t, idx) => (
                <div key={idx} className="grid grid-cols-1 md:grid-cols-12 gap-3 border rounded-lg p-3">
                  <input className="md:col-span-5 px-3 py-2 border rounded" placeholder="Title" value={t.title || ''} onChange={(e)=>updateTimeline(idx,'title',e.target.value)} />
                  <input className="md:col-span-2 px-3 py-2 border rounded" placeholder="Year" value={t.year || ''} onChange={(e)=>updateTimeline(idx,'year',e.target.value)} />
                  <input className="md:col-span-4 px-3 py-2 border rounded" placeholder="Description" value={t.description || ''} onChange={(e)=>updateTimeline(idx,'description',e.target.value)} />
                  <button type="button" onClick={()=>removeTimeline(idx)} className="md:col-span-1 text-red-600 text-sm">Remove</button>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-end">
            <button type="submit" disabled={saving} className="px-6 py-3 bg-primary-600 text-white rounded-lg flex items-center gap-2">
              <Save className="w-4 h-4" />
              {saving ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AdminAbout;


