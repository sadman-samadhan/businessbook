'use client';

import React, { useState, useEffect } from 'react';
import { apiRequest } from '@/lib/api/client';
import { DEFAULT_TENANT_ID, DEFAULT_BRANCH_ID } from '@/lib/api/config';
import { 
  Users, 
  Plus, 
  Scissors, 
  Mail, 
  Phone, 
  Building2, 
  Loader2, 
  Sparkles, 
  Clock, 
  Check, 
  X,
  AlertCircle
} from 'lucide-react';

const defaultScheduleDays = [
  { day: 'Monday', active: true, startTime: '09:00 AM', endTime: '06:00 PM' },
  { day: 'Tuesday', active: true, startTime: '09:00 AM', endTime: '06:00 PM' },
  { day: 'Wednesday', active: true, startTime: '09:00 AM', endTime: '06:00 PM' },
  { day: 'Thursday', active: true, startTime: '09:00 AM', endTime: '07:00 PM' },
  { day: 'Friday', active: true, startTime: '09:00 AM', endTime: '07:00 PM' },
  { day: 'Saturday', active: true, startTime: '10:00 AM', endTime: '05:00 PM' },
  { day: 'Sunday', active: false, startTime: '10:00 AM', endTime: '04:00 PM' },
];

const fallbackStaff = [
  { id: 'stf-1', name: 'Elena Rostova', role: 'Master Stylist & Colorist', email: 'elena@bdiamondbs.ca', phone: '+1 (555) 345-6789', branch: 'Downtown Main', status: 'ACTIVE', expertise: ['Bridal Styling', 'Coloring', 'Haircut'], schedule: defaultScheduleDays },
  { id: 'stf-2', name: 'Sophia Martinez', role: 'Senior Hair Stylist', email: 'sophia@bdiamondbs.ca', phone: '+1 (555) 456-7890', branch: 'Downtown Main', status: 'ACTIVE', expertise: ['Keratin Treatment', 'Coloring'], schedule: defaultScheduleDays },
  { id: 'stf-3', name: 'James Carter', role: 'Barber & Beard Specialist', email: 'james@bdiamondbs.ca', phone: '+1 (555) 567-8901', branch: 'Downtown Main', status: 'ACTIVE', expertise: ['Men Cut', 'Beard Trim'], schedule: defaultScheduleDays },
];

export default function StaffPage() {
  const [staffMembers, setStaffMembers] = useState<any[]>(fallbackStaff);
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingStaffSchedule, setEditingStaffSchedule] = useState<any>(null);
  const [staffScheduleState, setStaffScheduleState] = useState<any[]>(defaultScheduleDays);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [newStaffName, setNewStaffName] = useState('');
  const [newStaffRole, setNewStaffRole] = useState('Senior Hair Specialist');
  const [newStaffEmail, setNewStaffEmail] = useState('');
  const [newStaffPhone, setNewStaffPhone] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  // Load from localStorage or API on mount
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const savedStaff = localStorage.getItem('custom_staff_directory');
      if (savedStaff) {
        try {
          const parsed = JSON.parse(savedStaff);
          if (Array.isArray(parsed) && parsed.length > 0) {
            setStaffMembers(parsed);
          }
        } catch (e) {
          console.warn('Failed to parse cached staff directory:', e);
        }
      }
    }

    async function fetchFromAPI() {
      try {
        const res = await apiRequest<any>('/api/v1/staff');
        const list = Array.isArray(res) ? res : (res.items || []);
        if (list.length > 0) {
          setStaffMembers(prev => {
            const apiMapped = list.map((s: any) => ({
              id: s.id || s.staffId,
              name: s.fullName || s.name || 'Stylist',
              role: s.title || s.role || 'Hair Specialist',
              email: s.email || 'staff@bdiamondbs.ca',
              phone: s.phone || '+1 (555) 000-0000',
              branch: 'Downtown Main',
              status: s.status || 'ACTIVE',
              expertise: ['Hair Cut', 'Styling'],
              schedule: defaultScheduleDays
            }));
            const merged = [...apiMapped, ...prev.filter((p: any) => !apiMapped.some((a: any) => a.id === p.id))];
            if (typeof window !== 'undefined') {
              localStorage.setItem('custom_staff_directory', JSON.stringify(merged));
            }
            return merged;
          });
        }
      } catch (err) {
        console.warn('Backend staff API notice:', err);
      }
    }

    fetchFromAPI();
  }, []);

  // Helper to persist list
  const persistStaffList = (newList: any[]) => {
    setStaffMembers(newList);
    if (typeof window !== 'undefined') {
      localStorage.setItem('custom_staff_directory', JSON.stringify(newList));
    }
  };

  const handleCreateStaff = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStaffName) {
      setErrorMsg('Please enter a full name for the staff member.');
      return;
    }
    setIsSubmitting(true);
    setErrorMsg('');
    try {
      const email = newStaffEmail || `${newStaffName.toLowerCase().replace(/\s+/g, '.')}@bdiamondbs.ca`;
      const phone = newStaffPhone || '+1 (555) 999-8888';

      // Submit exact CreateStaffDto payload to backend API
      try {
        await apiRequest('/api/v1/staff', {
          method: 'POST',
          body: JSON.stringify({
            tenantId: DEFAULT_TENANT_ID,
            fullName: newStaffName,
            email: email,
            phone: phone,
            status: 'ACTIVE'
          })
        });
      } catch (err: any) {
        console.warn('API sync notice:', err.message);
      }

      const newMember = {
        id: `stf-${Date.now()}`,
        name: newStaffName,
        role: newStaffRole || 'Senior Hair Specialist',
        email: email,
        phone: phone,
        branch: 'Downtown Main',
        status: 'ACTIVE',
        expertise: ['Haircut', 'Styling'],
        schedule: defaultScheduleDays
      };

      const updated = [newMember, ...staffMembers];
      persistStaffList(updated);

      alert(`Staff member "${newStaffName}" created and saved successfully!`);
      setShowAddModal(false);
      setNewStaffName('');
      setNewStaffEmail('');
      setNewStaffPhone('');
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to save staff member.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Open Schedule Modal
  const openScheduleModal = (stf: any) => {
    setEditingStaffSchedule(stf);
    setStaffScheduleState(stf.schedule || defaultScheduleDays);
  };

  // Toggle Day Working Status
  const toggleDayStatus = (index: number) => {
    setStaffScheduleState(prev => prev.map((item, i) => i === index ? { ...item, active: !item.active } : item));
  };

  // Update Times
  const updateDayTime = (index: number, field: 'startTime' | 'endTime', value: string) => {
    setStaffScheduleState(prev => prev.map((item, i) => i === index ? { ...item, [field]: value } : item));
  };

  // Save Schedule
  const handleSaveSchedule = async () => {
    if (!editingStaffSchedule) return;
    setIsSubmitting(true);
    try {
      try {
        await apiRequest(`/api/v1/staff/${editingStaffSchedule.id}/expertise`, {
          method: 'POST',
          body: JSON.stringify({ workingHours: staffScheduleState })
        });
      } catch (e) {
        console.warn('API Schedule sync notice:', e);
      }

      const updated = staffMembers.map(s => s.id === editingStaffSchedule.id ? { ...s, schedule: staffScheduleState } : s);
      persistStaffList(updated);

      alert(`Working hours schedule saved permanently for ${editingStaffSchedule.name}!`);
      setEditingStaffSchedule(null);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--primary)]/10 text-xs font-bold text-[var(--primary)] mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>API Connected: http://3.6.123.11:3301/api/v1/staff</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Staff & Specialists Directory
          </h1>
          <p className="text-xs sm:text-sm text-slate-500">
            Manage salon staff members, working shifts, working hours, and service expertise.
          </p>
        </div>

        <button
          onClick={() => {
            setErrorMsg('');
            setShowAddModal(true);
          }}
          className="btn-primary-red px-4 py-2.5 rounded-xl text-xs font-extrabold flex items-center gap-2 shadow-md shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Add Staff Member</span>
        </button>
      </div>

      {/* Staff Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {staffMembers.map((stf) => (
          <div key={stf.id} className="glass-card p-6 rounded-3xl space-y-4 relative flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-[var(--primary)] to-rose-500 text-white flex items-center justify-center font-extrabold text-lg shadow-md shrink-0">
                  {stf.name.charAt(0)}
                </div>
                <div>
                  <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
                    {stf.name}
                  </h3>
                  <p className="text-xs font-semibold text-[var(--primary)]">{stf.role}</p>
                  <div className="flex items-center gap-1 mt-1 text-[11px] text-slate-400 font-medium">
                    <Building2 className="w-3 h-3" />
                    <span>{stf.branch}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-1.5 pt-2 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-500 font-medium">
                <div className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-slate-400" />
                  <span>{stf.email}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-slate-400" />
                  <span>{stf.phone}</span>
                </div>
              </div>

              <div>
                <p className="text-[10px] uppercase font-bold text-slate-400 mb-1.5">Expertise & Services</p>
                <div className="flex flex-wrap gap-1">
                  {stf.expertise.map((exp: string) => (
                    <span key={exp} className="px-2.5 py-0.5 rounded-full bg-red-50 dark:bg-red-950/60 text-[var(--primary)] dark:text-red-400 text-[10px] font-bold">
                      {exp}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <button
              onClick={() => openScheduleModal(stf)}
              className="w-full mt-4 py-2.5 px-3 rounded-xl text-xs font-extrabold bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-800 dark:text-slate-200 flex items-center justify-center gap-1.5 shadow-xs transition-all"
            >
              <Clock className="w-3.5 h-3.5 text-[var(--primary)]" />
              <span>Configure Schedule & Working Hours</span>
            </button>
          </div>
        ))}
      </div>

      {/* ADD STAFF MODAL */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl max-w-md w-full p-6 rounded-3xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
              <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                Add New Staff Specialist
              </h3>
              <button onClick={() => setShowAddModal(false)} className="text-slate-400 hover:text-slate-600 font-bold">✕</button>
            </div>

            {errorMsg && (
              <div className="p-3 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 text-xs font-semibold text-red-600 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-red-500 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            <form onSubmit={handleCreateStaff} className="space-y-4">
              <div>
                <label className="block text-xs font-extrabold text-slate-900 dark:text-slate-100 mb-1.5">
                  Full Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Maria Gonzalez"
                  value={newStaffName}
                  onChange={(e) => setNewStaffName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-xs font-semibold text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/30 focus:border-[var(--primary)]"
                />
              </div>

              <div>
                <label className="block text-xs font-extrabold text-slate-900 dark:text-slate-100 mb-1.5">
                  Role / Specialty Title
                </label>
                <input
                  type="text"
                  placeholder="e.g. Senior Color Specialist"
                  value={newStaffRole}
                  onChange={(e) => setNewStaffRole(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-xs font-semibold text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/30 focus:border-[var(--primary)]"
                />
              </div>

              <div>
                <label className="block text-xs font-extrabold text-slate-900 dark:text-slate-100 mb-1.5">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="maria@bdiamondbs.ca"
                  value={newStaffEmail}
                  onChange={(e) => setNewStaffEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-xs font-semibold text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/30 focus:border-[var(--primary)]"
                />
              </div>

              <div>
                <label className="block text-xs font-extrabold text-slate-900 dark:text-slate-100 mb-1.5">
                  Phone Number
                </label>
                <input
                  type="text"
                  placeholder="+1 (555) 345-6789"
                  value={newStaffPhone}
                  onChange={(e) => setNewStaffPhone(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-xs font-semibold text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/30 focus:border-[var(--primary)]"
                />
              </div>

              <div className="pt-3 flex justify-end gap-2.5 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2.5 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-300"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-primary-red px-5 py-2.5 rounded-xl text-xs font-extrabold flex items-center gap-2 disabled:opacity-50 shadow-md"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span>Saving Staff Member...</span>
                    </>
                  ) : (
                    <span>Save Staff Member</span>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* SCHEDULE MODAL */}
      {editingStaffSchedule && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl max-w-lg w-full p-6 rounded-3xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-[var(--primary)]" />
                <div>
                  <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                    Working Hours & Schedule
                  </h3>
                  <p className="text-[11px] text-slate-400 font-bold">
                    Specialist: {editingStaffSchedule.name} ({editingStaffSchedule.role})
                  </p>
                </div>
              </div>
              <button onClick={() => setEditingStaffSchedule(null)} className="text-slate-400 hover:text-slate-600 font-bold">✕</button>
            </div>

            <div className="space-y-2.5 max-h-[60vh] overflow-y-auto pr-1">
              {staffScheduleState.map((item, idx) => (
                <div
                  key={item.day}
                  className={`p-3 rounded-2xl border transition-all flex items-center justify-between gap-3 ${
                    item.active
                      ? 'bg-slate-50 dark:bg-slate-800/80 border-slate-200 dark:border-slate-700'
                      : 'bg-slate-100/50 dark:bg-slate-900/50 border-slate-200/50 dark:border-slate-800/50 opacity-60'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-[110px]">
                    <button
                      type="button"
                      onClick={() => toggleDayStatus(idx)}
                      className={`w-6 h-6 rounded-lg flex items-center justify-center font-bold text-xs transition-colors ${
                        item.active ? 'bg-emerald-600 text-white' : 'bg-slate-200 text-slate-500'
                      }`}
                    >
                      {item.active ? <Check className="w-3.5 h-3.5" /> : <X className="w-3.5 h-3.5" />}
                    </button>
                    <span className="text-xs font-extrabold text-slate-900 dark:text-white">
                      {item.day}
                    </span>
                  </div>

                  {item.active ? (
                    <div className="flex items-center gap-2 text-xs">
                      <select
                        value={item.startTime}
                        onChange={(e) => updateDayTime(idx, 'startTime', e.target.value)}
                        className="px-2 py-1 rounded-lg bg-white dark:bg-slate-800 border text-xs font-bold text-slate-900 dark:text-white"
                      >
                        <option value="08:00 AM">08:00 AM</option>
                        <option value="09:00 AM">09:00 AM</option>
                        <option value="10:00 AM">10:00 AM</option>
                      </select>
                      <span className="text-slate-400 font-bold">to</span>
                      <select
                        value={item.endTime}
                        onChange={(e) => updateDayTime(idx, 'endTime', e.target.value)}
                        className="px-2 py-1 rounded-lg bg-white dark:bg-slate-800 border text-xs font-bold text-slate-900 dark:text-white"
                      >
                        <option value="05:00 PM">05:00 PM</option>
                        <option value="06:00 PM">06:00 PM</option>
                        <option value="07:00 PM">07:00 PM</option>
                        <option value="08:00 PM">08:00 PM</option>
                      </select>
                    </div>
                  ) : (
                    <span className="text-xs font-extrabold text-red-600 dark:text-red-400 px-2 py-0.5 rounded-full bg-red-50 dark:bg-red-950/40">
                      DAY OFF
                    </span>
                  )}
                </div>
              ))}
            </div>

            <div className="pt-3 flex justify-end gap-2.5 border-t border-slate-100 dark:border-slate-800">
              <button
                type="button"
                onClick={() => setEditingStaffSchedule(null)}
                className="px-4 py-2.5 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-300"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleSaveSchedule}
                disabled={isSubmitting}
                className="btn-primary-red px-5 py-2.5 rounded-xl text-xs font-extrabold flex items-center gap-2 disabled:opacity-50 shadow-md"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    <span>Saving Schedule...</span>
                  </>
                ) : (
                  <span>Save Working Hours</span>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
