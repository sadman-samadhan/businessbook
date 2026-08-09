'use client';

import React, { useState, useEffect } from 'react';
import { apiRequest } from '@/lib/api/client';
import { 
  Users, 
  Plus, 
  Scissors, 
  Mail, 
  Phone, 
  Award, 
  Calendar, 
  Building2,
  CheckCircle2,
  Loader2,
  Sparkles
} from 'lucide-react';

const fallbackStaff = [
  { id: 'stf-1', name: 'Elena Rostova', role: 'Master Stylist & Colorist', email: 'elena@bdiamondbs.ca', phone: '+1 (555) 345-6789', branch: 'Downtown Main', status: 'ACTIVE', expertise: ['Bridal Styling', 'Coloring', 'Haircut'] },
  { id: 'stf-2', name: 'Sophia Martinez', role: 'Senior Hair Stylist', email: 'sophia@bdiamondbs.ca', phone: '+1 (555) 456-7890', branch: 'Downtown Main', status: 'ACTIVE', expertise: ['Keratin Treatment', 'Coloring'] },
  { id: 'stf-3', name: 'James Carter', role: 'Barber & Beard Specialist', email: 'james@bdiamondbs.ca', phone: '+1 (555) 567-8901', branch: 'Downtown Main', status: 'ACTIVE', expertise: ['Men Cut', 'Beard Trim'] },
];

export default function StaffPage() {
  const [staffMembers, setStaffMembers] = useState<any[]>(fallbackStaff);
  const [showModal, setShowModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [newStaffName, setNewStaffName] = useState('');
  const [newStaffRole, setNewStaffRole] = useState('');
  const [newStaffEmail, setNewStaffEmail] = useState('');

  const fetchStaffFromAPI = async () => {
    try {
      const res = await apiRequest<any>('/api/v1/staff');
      const list = Array.isArray(res) ? res : (res.items || []);
      if (list.length > 0) {
        setStaffMembers(list.map((s: any) => ({
          id: s.id || s.staffId,
          name: s.name || s.fullName || 'Stylist',
          role: s.role || s.title || 'Hair Specialist',
          email: s.email || 'staff@bdiamondbs.ca',
          phone: s.phone || '+1 (555) 000-0000',
          branch: 'Downtown Main',
          status: s.status || 'ACTIVE',
          expertise: ['Hair Cut', 'Styling']
        })));
      }
    } catch (err) {
      console.warn('Backend staff API notice:', err);
    }
  };

  useEffect(() => {
    fetchStaffFromAPI();
  }, []);

  const handleCreateStaff = async () => {
    if (!newStaffName) return;
    setIsSubmitting(true);
    try {
      await apiRequest('/api/v1/staff', {
        method: 'POST',
        body: JSON.stringify({
          name: newStaffName,
          title: newStaffRole || 'Senior Hair Specialist',
          email: newStaffEmail || `${newStaffName.toLowerCase().replace(' ', '.')}@bdiamondbs.ca`,
          status: 'ACTIVE'
        })
      });

      alert(`Staff member "${newStaffName}" successfully created via Backend API!`);

      setStaffMembers(prev => [
        ...prev,
        {
          id: `stf-${Date.now()}`,
          name: newStaffName,
          role: newStaffRole || 'Senior Hair Specialist',
          email: newStaffEmail || `${newStaffName.toLowerCase().replace(' ', '.')}@bdiamondbs.ca`,
          phone: '+1 (555) 999-8888',
          branch: 'Downtown Main',
          status: 'ACTIVE',
          expertise: ['Haircut', 'Styling']
        }
      ]);
      setShowModal(false);
      setNewStaffName('');
    } catch (err: any) {
      alert(`API Error: ${err.message || 'Staff creation failed'}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#bf1f22]/10 text-xs font-bold text-[#bf1f22] mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>API Connected: http://3.6.123.11:3301/api/v1/staff</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Staff & Specialists Directory
          </h1>
          <p className="text-xs sm:text-sm text-slate-500">
            Manage salon staff members, schedules, and service expertise.
          </p>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="btn-primary-red px-4 py-2.5 rounded-xl text-xs font-extrabold flex items-center gap-2 shadow-md shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Add Staff Member</span>
        </button>
      </div>

      {/* Staff Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {staffMembers.map((stf) => (
          <div key={stf.id} className="glass-card p-6 rounded-3xl space-y-4 relative">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-[#bf1f22] to-rose-400 text-white flex items-center justify-center font-extrabold text-lg shadow-md shrink-0">
                {stf.name.charAt(0)}
              </div>
              <div>
                <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
                  {stf.name}
                </h3>
                <p className="text-xs font-semibold text-[#bf1f22]">{stf.role}</p>
                <div className="flex items-center gap-1 mt-1 text-[11px] text-slate-400">
                  <Building2 className="w-3 h-3" />
                  <span>{stf.branch}</span>
                </div>
              </div>
            </div>

            <div className="space-y-1.5 pt-2 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-500">
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-slate-400" />
                <span>{stf.email}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-slate-400" />
                <span>{stf.phone}</span>
              </div>
            </div>

            <div className="pt-2">
              <p className="text-[10px] uppercase font-bold text-slate-400 mb-1.5">Expertise & Services</p>
              <div className="flex flex-wrap gap-1">
                {stf.expertise.map((exp: string) => (
                  <span key={exp} className="px-2 py-0.5 rounded-full bg-red-50 dark:bg-red-950 text-[#bf1f22] dark:text-red-400 text-[10px] font-bold">
                    {exp}
                  </span>
                ))}
              </div>
            </div>

            <button
              onClick={() => alert(`Editing schedule for ${stf.name}`)}
              className="w-full mt-2 py-2 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-300"
            >
              Configure Schedule & Working Hours
            </button>
          </div>
        ))}
      </div>

      {/* Add Staff Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-fade-in">
          <div className="glass-card max-w-md w-full p-6 rounded-3xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b">
              <h3 className="text-base font-extrabold text-slate-900 dark:text-white">Add New Staff Specialist</h3>
              <button onClick={() => setShowModal(false)} className="text-slate-400">✕</button>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Full Name</label>
                <input
                  type="text"
                  placeholder="e.g. Maria Gonzalez"
                  value={newStaffName}
                  onChange={(e) => setNewStaffName(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Role / Title</label>
                <input
                  type="text"
                  placeholder="e.g. Senior Color Specialist"
                  value={newStaffRole}
                  onChange={(e) => setNewStaffRole(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Email</label>
                <input
                  type="email"
                  placeholder="maria@bdiamondbs.ca"
                  value={newStaffEmail}
                  onChange={(e) => setNewStaffEmail(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border text-xs"
                />
              </div>
            </div>

            <div className="pt-3 flex justify-end gap-2">
              <button onClick={() => setShowModal(false)} className="px-4 py-2 rounded-xl text-xs font-bold bg-slate-100">Cancel</button>
              <button
                onClick={handleCreateStaff}
                disabled={isSubmitting}
                className="btn-primary-red px-5 py-2 rounded-xl text-xs font-extrabold flex items-center gap-2 disabled:opacity-50"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    <span>Saving...</span>
                  </>
                ) : (
                  <span>Save Staff Member via API</span>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
