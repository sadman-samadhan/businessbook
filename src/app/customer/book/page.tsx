'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { 
  Scissors, 
  User, 
  Calendar as CalendarIcon, 
  Clock, 
  CheckCircle2, 
  ArrowLeft, 
  ArrowRight,
  Sparkles,
  ShieldCheck
} from 'lucide-react';

const availableServices = [
  { id: 'srv-1', name: 'Bridal Styling & Hair Cut', price: '$145.00', duration: '90 min', category: 'Styling' },
  { id: 'srv-2', name: 'Luxury Hair Coloring', price: '$220.00', duration: '120 min', category: 'Color' },
  { id: 'srv-3', name: 'Scalp Treatment & Wash', price: '$85.00', duration: '45 min', category: 'Treatment' },
  { id: 'srv-4', name: 'Beard Trim & Men Cut', price: '$65.00', duration: '45 min', category: 'Barber' },
];

const availableStaff = [
  { id: 'stf-1', name: 'Elena Rostova', role: 'Master Stylist & Colorist' },
  { id: 'stf-2', name: 'Sophia Martinez', role: 'Senior Hair Stylist' },
  { id: 'stf-3', name: 'James Carter', role: 'Barber & Beard Specialist' },
  { id: 'stf-any', name: 'Any Available Specialist', role: 'First available slot' },
];

const timeSlots = [
  '09:00 AM', '10:00 AM', '11:30 AM', '01:00 PM', '02:30 PM', '04:00 PM'
];

export default function CustomerBookPage() {
  const router = useRouter();
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [selectedService, setSelectedService] = useState(availableServices[0]);
  const [selectedStaff, setSelectedStaff] = useState(availableStaff[0]);
  const [selectedDate, setSelectedDate] = useState('2026-08-10');
  const [selectedTime, setSelectedTime] = useState('10:00 AM');
  const [isSuccess, setIsSuccess] = useState(false);

  const handleCompleteBooking = () => {
    setIsSuccess(true);
    setTimeout(() => {
      router.push('/customer/profile');
    }, 2000);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8 animate-fade-in py-4">
      {/* Top Header */}
      <div className="flex items-center justify-between">
        <Link
          href="/customer/profile"
          className="flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-[var(--primary)]"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Profile</span>
        </Link>

        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-50 dark:bg-red-950/40 text-xs font-bold text-[var(--primary)]">
          <Scissors className="w-3.5 h-3.5" />
          <span>B Diamond Online Booking</span>
        </div>
      </div>

      {/* Booking Wizard Card */}
      <div className="glass-card p-6 sm:p-8 rounded-3xl space-y-6">
        {/* Progress Tracker */}
        <div className="grid grid-cols-4 gap-2 border-b border-slate-100 dark:border-slate-800 pb-4">
          <div className={`text-center py-1 border-b-2 text-xs font-extrabold ${step >= 1 ? 'border-[var(--primary)] text-[var(--primary)]' : 'border-transparent text-slate-400'}`}>
            1. Service
          </div>
          <div className={`text-center py-1 border-b-2 text-xs font-extrabold ${step >= 2 ? 'border-[var(--primary)] text-[var(--primary)]' : 'border-transparent text-slate-400'}`}>
            2. Specialist
          </div>
          <div className={`text-center py-1 border-b-2 text-xs font-extrabold ${step >= 3 ? 'border-[var(--primary)] text-[var(--primary)]' : 'border-transparent text-slate-400'}`}>
            3. Date & Slot
          </div>
          <div className={`text-center py-1 border-b-2 text-xs font-extrabold ${step >= 4 ? 'border-[var(--primary)] text-[var(--primary)]' : 'border-transparent text-slate-400'}`}>
            4. Confirm
          </div>
        </div>

        {/* Step 1: Select Service */}
        {step === 1 && (
          <div className="space-y-4">
            <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
              Select Your Beauty Service
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {availableServices.map((srv) => (
                <div
                  key={srv.id}
                  onClick={() => setSelectedService(srv)}
                  className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                    selectedService.id === srv.id
                      ? 'border-[var(--primary)] bg-red-50/50 dark:bg-red-950/30 ring-2 ring-[var(--primary)]/20'
                      : 'border-slate-200 dark:border-slate-700 hover:border-slate-300'
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <h3 className="text-xs font-extrabold text-slate-900 dark:text-white">
                      {srv.name}
                    </h3>
                    <span className="text-xs font-extrabold text-[var(--primary)]">{srv.price}</span>
                  </div>
                  <div className="flex items-center gap-2 mt-2 text-[11px] text-slate-400">
                    <Clock className="w-3.5 h-3.5 text-slate-400" />
                    <span>{srv.duration}</span>
                    <span>• {srv.category}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-4 flex justify-end">
              <button
                onClick={() => setStep(2)}
                className="btn-primary-red px-6 py-2.5 rounded-xl text-xs font-extrabold flex items-center gap-2"
              >
                <span>Continue to Specialist</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Step 2: Select Staff */}
        {step === 2 && (
          <div className="space-y-4">
            <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
              Choose Stylist / Specialist
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {availableStaff.map((stf) => (
                <div
                  key={stf.id}
                  onClick={() => setSelectedStaff(stf)}
                  className={`p-4 rounded-2xl border cursor-pointer transition-all flex items-center gap-3 ${
                    selectedStaff.id === stf.id
                      ? 'border-[var(--primary)] bg-red-50/50 dark:bg-red-950/30 ring-2 ring-[var(--primary)]/20'
                      : 'border-slate-200 dark:border-slate-700 hover:border-slate-300'
                  }`}
                >
                  <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[var(--primary)] to-rose-400 text-white flex items-center justify-center font-bold text-xs shrink-0">
                    {stf.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="text-xs font-extrabold text-slate-900 dark:text-white">
                      {stf.name}
                    </h3>
                    <p className="text-[11px] text-slate-400">{stf.role}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-4 flex justify-between">
              <button
                onClick={() => setStep(1)}
                className="px-5 py-2.5 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
              >
                Back
              </button>
              <button
                onClick={() => setStep(3)}
                className="btn-primary-red px-6 py-2.5 rounded-xl text-xs font-extrabold flex items-center gap-2"
              >
                <span>Select Available Slot</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Date & Slot */}
        {step === 3 && (
          <div className="space-y-4">
            <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
              Select Date & Time Slot
            </h2>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                Preferred Date
              </label>
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-900 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                Available Time Slots (B Diamond Downtown)
              </label>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                {timeSlots.map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => setSelectedTime(slot)}
                    className={`py-2 px-2 rounded-xl text-xs font-extrabold border transition-all ${
                      selectedTime === slot
                        ? 'bg-[var(--primary)] text-white border-[var(--primary)] shadow-sm'
                        : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-[var(--primary)]'
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-4 flex justify-between">
              <button
                onClick={() => setStep(2)}
                className="px-5 py-2.5 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
              >
                Back
              </button>
              <button
                onClick={() => setStep(4)}
                className="btn-primary-red px-6 py-2.5 rounded-xl text-xs font-extrabold flex items-center gap-2"
              >
                <span>Review & Confirm</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Step 4: Summary & Confirm */}
        {step === 4 && (
          <div className="space-y-6">
            <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
              Confirm Your Appointment
            </h2>

            {isSuccess ? (
              <div className="p-8 text-center space-y-3 bg-emerald-50 dark:bg-emerald-950/40 rounded-3xl border border-emerald-200">
                <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto" />
                <h3 className="text-lg font-extrabold text-emerald-700 dark:text-emerald-300">
                  Appointment Confirmed!
                </h3>
                <p className="text-xs text-slate-500">
                  We look forward to welcoming you at B Diamond Beauty Salon. Redirecting to profile...
                </p>
              </div>
            ) : (
              <>
                <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-3">
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-slate-400">Service:</span>
                    <span className="font-extrabold text-slate-900 dark:text-white">{selectedService.name}</span>
                  </div>
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-slate-400">Specialist:</span>
                    <span className="font-extrabold text-slate-900 dark:text-white">{selectedStaff.name}</span>
                  </div>
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-slate-400">Date & Time:</span>
                    <span className="font-extrabold text-[var(--primary)]">{selectedDate} at {selectedTime}</span>
                  </div>
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-slate-400">Branch Location:</span>
                    <span className="font-extrabold text-slate-900 dark:text-white">Downtown Main (B Diamond)</span>
                  </div>
                  <div className="flex justify-between text-sm font-extrabold pt-2 border-t border-slate-200 dark:border-slate-700">
                    <span>Total Amount:</span>
                    <span className="text-emerald-600">{selectedService.price} CAD</span>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900/40 text-xs font-medium text-amber-700 dark:text-amber-300 flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 shrink-0" />
                  <span>Phase 1 Payment Notice: Pay in Cash at salon checkout upon completion.</span>
                </div>

                <div className="pt-2 flex justify-between">
                  <button
                    onClick={() => setStep(3)}
                    className="px-5 py-2.5 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                  >
                    Back
                  </button>
                  <button
                    onClick={handleCompleteBooking}
                    className="btn-primary-red px-8 py-3 rounded-xl text-xs font-extrabold shadow-lg"
                  >
                    Confirm Booking
                  </button>
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
