'use client';

import React, { useState, useEffect } from 'react';
import { apiRequest } from '@/lib/api/client';
import { DEFAULT_BRANCH_ID } from '@/lib/api/config';
import { Scissors, Plus, Clock, DollarSign, Tag, Sparkles, Loader2 } from 'lucide-react';

const serviceCategories = ['All Services', 'Hair Styling', 'Coloring', 'Barber & Beard', 'Treatment'];

const fallbackServices = [
  { id: 'srv-1', name: 'Bridal Styling & Hair Cut', category: 'Hair Styling', price: '$145.00', duration: '90 min', description: 'Complete luxury bridal hair design and styling.' },
  { id: 'srv-2', name: 'Luxury Hair Coloring', category: 'Coloring', price: '$220.00', duration: '120 min', description: 'Full balayage, highlight, and toner treatment.' },
  { id: 'srv-3', name: 'Scalp Treatment & Wash', category: 'Treatment', price: '$85.00', duration: '45 min', description: 'Revitalizing scalp oil treatment and deep blow dry.' },
  { id: 'srv-4', name: 'Beard Trim & Men Cut', category: 'Barber & Beard', price: '$65.00', duration: '45 min', description: 'Precision razor fade and hot towel beard trim.' },
  { id: 'srv-5', name: 'Glossing & Shine Service', category: 'Coloring', price: '$60.00', duration: '30 min', description: 'Quick gloss shine treatment to restore hair vibrancy.' },
];

export default function ServicesPage() {
  const [services, setServices] = useState<any[]>(fallbackServices);
  const [selectedCategory, setSelectedCategory] = useState('All Services');
  const [showModal, setShowModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [newServiceName, setNewServiceName] = useState('');
  const [newServicePrice, setNewServicePrice] = useState('120');
  const [newServiceDuration, setNewServiceDuration] = useState('60');

  const fetchServicesFromAPI = async () => {
    try {
      const res = await apiRequest<any[]>(`/api/v1/services/branches/${DEFAULT_BRANCH_ID}`);
      if (Array.isArray(res) && res.length > 0) {
        setServices(res.map(s => ({
          id: s.id || s.serviceId,
          name: s.serviceName || s.name,
          category: s.category || 'Hair Styling',
          price: `$${s.basePrice || s.price || 100}.00`,
          duration: `${s.durationMinutes || 60} min`,
          description: s.description || 'Professional salon service at B Diamond Salon.'
        })));
      }
    } catch (err) {
      console.warn('Backend services API notice:', err);
    }
  };

  useEffect(() => {
    fetchServicesFromAPI();
  }, []);

  const handleCreateService = async () => {
    if (!newServiceName) return;
    setIsSubmitting(true);
    try {
      await apiRequest('/api/v1/services', {
        method: 'POST',
        body: JSON.stringify({
          serviceName: newServiceName,
          description: 'Added via B Diamond Salon Frontend',
          basePrice: parseFloat(newServicePrice) || 120,
          durationMinutes: parseInt(newServiceDuration) || 60,
          isActive: true
        })
      });

      alert(`Service "${newServiceName}" successfully created via Backend API!`);
      
      setServices(prev => [
        ...prev,
        {
          id: `srv-${Date.now()}`,
          name: newServiceName,
          category: 'Hair Styling',
          price: `$${newServicePrice}.00`,
          duration: `${newServiceDuration} min`,
          description: 'Added via B Diamond Salon Frontend'
        }
      ]);
      setShowModal(false);
      setNewServiceName('');
    } catch (err: any) {
      alert(`API Error: ${err.message || 'Service creation failed'}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  const filtered = selectedCategory === 'All Services'
    ? services
    : services.filter(s => s.category === selectedCategory);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-50 text-xs font-bold text-[var(--primary)] mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>API Connected: http://3.6.123.11:3301/api/v1/services</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Services Catalog & Pricing
          </h1>
          <p className="text-xs sm:text-sm text-slate-500">
            Define salon services, pricing tiers, durations, and category groupings.
          </p>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="btn-primary-red px-4 py-2.5 rounded-xl text-xs font-extrabold flex items-center gap-2 shadow-md shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Service</span>
        </button>
      </div>

      {/* Category Tabs */}
      <div className="flex items-center gap-2 p-1 rounded-2xl bg-slate-100 dark:bg-slate-800/80 overflow-x-auto">
        {serviceCategories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-xl text-xs font-extrabold whitespace-nowrap transition-all ${
              selectedCategory === cat
                ? 'bg-[var(--primary)] text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filtered.map((srv) => (
          <div key={srv.id} className="glass-card p-6 rounded-3xl space-y-3 relative flex flex-col justify-between">
            <div>
              <div className="flex items-start justify-between">
                <div>
                  <span className="px-2.5 py-0.5 rounded-full bg-red-50 dark:bg-red-950 text-[var(--primary)] text-[10px] font-extrabold">
                    {srv.category}
                  </span>
                  <h3 className="text-base font-extrabold text-slate-900 dark:text-white mt-1.5">
                    {srv.name}
                  </h3>
                </div>
                <span className="text-base font-extrabold text-[var(--primary)] dark:text-red-400">
                  {srv.price} CAD
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                {srv.description}
              </p>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-400">
              <span className="flex items-center gap-1 font-semibold">
                <Clock className="w-3.5 h-3.5" />
                {srv.duration}
              </span>
              <button
                onClick={() => alert(`Editing service ${srv.name}`)}
                className="font-bold text-[var(--primary)] hover:underline"
              >
                Edit Pricing & Duration
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Add Service Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-fade-in">
          <div className="glass-card max-w-md w-full p-6 rounded-3xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b">
              <h3 className="text-base font-extrabold text-slate-900 dark:text-white">Add New Salon Service</h3>
              <button onClick={() => setShowModal(false)} className="text-slate-400">✕</button>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Service Name</label>
                <input
                  type="text"
                  placeholder="e.g. Keratin Hair Treatment"
                  value={newServiceName}
                  onChange={(e) => setNewServiceName(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 border text-xs"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Price (CAD $)</label>
                  <input
                    type="number"
                    value={newServicePrice}
                    onChange={(e) => setNewServicePrice(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 border text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Duration (Minutes)</label>
                  <input
                    type="number"
                    value={newServiceDuration}
                    onChange={(e) => setNewServiceDuration(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 border text-xs"
                  />
                </div>
              </div>
            </div>

            <div className="pt-3 flex justify-end gap-2">
              <button onClick={() => setShowModal(false)} className="px-4 py-2 rounded-xl text-xs font-bold bg-slate-100">Cancel</button>
              <button
                onClick={handleCreateService}
                disabled={isSubmitting}
                className="btn-primary-red px-5 py-2 rounded-xl text-xs font-extrabold flex items-center gap-2 disabled:opacity-50"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    <span>Saving...</span>
                  </>
                ) : (
                  <span>Save Service via API</span>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
