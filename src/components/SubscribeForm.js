import React, { useState } from 'react';
import { API_URL } from '../config/api';

const SubscribeForm = () => {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [status, setStatus] = useState('idle');
  const [message, setMessage] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      setMessage('Please enter a valid email');
      return;
    }
    try {
      setStatus('loading');
      setMessage('');
      const res = await fetch(`${API_URL}/api/subscribers`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, name })
      });
      const json = await res.json();
      if (res.ok && json.success) {
        setStatus('success');
        setMessage('Subscribed successfully!');
        setEmail('');
        setName('');
      } else {
        setStatus('error');
        setMessage(json.error || 'Subscription failed');
      }
    } catch (err) {
      setStatus('error');
      setMessage('Network error, please try again.');
    }
  };

  return (
    <form onSubmit={submit} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
      <input
        type="text"
        placeholder="Your name (optional)"
        value={name}
        onChange={(e)=>setName(e.target.value)}
        className="flex-1 px-4 py-3 rounded-lg text-gray-900 focus:ring-2 focus:ring-white focus:outline-none"
      />
      <input
        type="email"
        placeholder="Enter your email"
        value={email}
        onChange={(e)=>setEmail(e.target.value)}
        required
        className="flex-1 px-4 py-3 rounded-lg text-gray-900 focus:ring-2 focus:ring-white focus:outline-none"
      />
      <button type="submit" disabled={status==='loading'} className="bg-white text-primary-600 px-6 py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors duration-200">
        {status==='loading' ? 'Subscribing...' : 'Subscribe'}
      </button>
      {message && (
        <div className="w-full text-sm text-white/90 text-center">{message}</div>
      )}
    </form>
  );
};

export default SubscribeForm;





