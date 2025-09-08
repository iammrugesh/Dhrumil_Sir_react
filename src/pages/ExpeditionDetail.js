import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { API_URL } from '../config/api';
import { ArrowLeft, CheckCircle, Clock, Users, Star } from 'lucide-react';

const ExpeditionDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch(`${API_URL}/api/expeditions/${id}`);
        if (!res.ok) throw new Error('failed');
        const json = await res.json();
        const e = json.data || null;
        if (!e) throw new Error('not found');
        const normalized = {
          ...e,
          id: e._id || e.id,
          image: (e.image && e.image.startsWith('/uploads')) ? `${API_URL}${e.image}` : e.image,
          features: Array.isArray(e.features) ? e.features : []
        };
        setItem(normalized);
      } catch (err) {
        setError('Failed to load expedition');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

  if (loading) return (<div className="pt-16 md:pt-20 min-h-screen flex items-center justify-center"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600" /></div>);
  if (!item) return (
    <div className="pt-16 md:pt-20 min-h-screen flex items-center justify-center">
      <div className="text-center">
        <p className="text-gray-600 mb-4">{error || 'Expedition not found'}</p>
        <Link to="/expeditions" className="btn-primary inline-flex items-center"><ArrowLeft className="w-4 h-4 mr-2" /> Back to Expeditions</Link>
      </div>
    </div>
  );

  const bookingUrl = `/contact?subject=${encodeURIComponent('Expedition Booking: ' + item.title)}&message=${encodeURIComponent('I would like to book the expedition ' + item.title + ' (' + item.duration + ').')}`;

  return (
    <>
      <Helmet>
        <title>{item.title} - Expedition Details</title>
        <meta name="description" content={item.description?.slice(0, 150) || ''} />
      </Helmet>
      <div className="pt-16 md:pt-20">
        <section className="section-padding bg-white">
          <div className="container-custom max-w-5xl">
            <button onClick={() => navigate(-1)} className="text-primary-600 hover:text-primary-700 inline-flex items-center mb-4"><ArrowLeft className="w-4 h-4 mr-2" />Back</button>
            <div className="bg-white rounded-2xl shadow overflow-hidden">
              {item.image && <img src={item.image} alt={item.title} className="w-full h-72 object-cover" />}
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="bg-primary-100 text-primary-700 px-3 py-1 rounded-full text-sm">{item.category}</span>
                  <div className="flex items-center gap-1 text-sm text-gray-600"><Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />{item.rating} ({item.reviews})</div>
                </div>
                <h1 className="text-3xl font-serif font-bold text-gray-900 mb-3">{item.title}</h1>
                <p className="text-gray-700 mb-4">{item.description}</p>
                <div className="flex items-center gap-6 text-gray-700 mb-6">
                  <div className="flex items-center gap-2"><Clock className="w-4 h-4" />{item.duration}</div>
                  <div className="flex items-center gap-2"><Users className="w-4 h-4" />{item.maxParticipants}</div>
                </div>
                {item.features?.length > 0 && (
                  <div className="mb-6">
                    <h3 className="font-semibold text-gray-900 mb-2">What's Included</h3>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {item.features.map((f, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-gray-700"><CheckCircle className="w-4 h-4 text-green-500" />{f}</li>
                      ))}
                    </ul>
                  </div>
                )}
                <div className="flex items-center justify-between">
                  <div className="text-3xl font-bold text-primary-600">{item.price}</div>
                  <Link to={bookingUrl} className="btn-primary">Book Now</Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default ExpeditionDetail;











