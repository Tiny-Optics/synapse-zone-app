'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';

interface FormState {
  firstName: string;
  lastName: string;
  email: string;
  location: string;
  role: string;
  bio: string;
}

const inputClass =
  'w-full bg-white rounded-xl px-4 py-3 text-body-lg text-[#3e494a] placeholder-[#3e494a]/30 border border-[#3e494a]/10 focus:outline-none focus:border-[#3e494a]/30';

const labelClass = 'block text-label-md text-[#3e494a]/50 uppercase tracking-widest mb-2';

export default function RegisterPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState<FormState>({
    firstName: '',
    lastName: '',
    email: '',
    location: '',
    role: 'member',
    bio: '',
  });

  const set = (key: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  if (submitted) {
    return (
      <div className="min-h-screen bg-[#effbff] flex items-center justify-center px-8">
        <div className="bg-[#dff8ff] rounded-2xl p-12 max-w-md w-full text-center">
          <div
            className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6"
            style={{ backgroundColor: '#e49038' }}
          >
            <CheckCircle2 className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-headline-md text-[#1a2a2b] mb-3">
            Welcome, {form.firstName}!
          </h2>
          <p className="text-body-lg text-[#3e494a] mb-8">
            Your application has been submitted. We&apos;ll review your details and be in touch
            shortly.
          </p>
          <Link
            href="/membership"
            className="inline-block bg-[#e49038] text-white rounded-xl px-7 py-3.5 text-title-md transition-transform hover:-translate-y-0.5"
          >
            Browse Members
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#effbff] px-8 py-16">
      <div className="max-w-2xl mx-auto">
        <Link
          href="/membership"
          className="inline-flex items-center gap-2 text-label-md text-[#3e494a]/50 hover:text-[#3e494a] transition-colors mb-12"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Members
        </Link>

        <div className="mb-10">
          <p className="text-label-md text-[#e49038] uppercase tracking-widest mb-3">Join Synapse</p>
          <h1 className="text-display-lg text-[#1a2a2b] mb-4">Register</h1>
          <p className="text-body-lg text-[#3e494a]">
            Fill in your details to apply for membership in the Synapse community.
          </p>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSubmitted(true);
          }}
          className="bg-[#dff8ff] rounded-2xl p-10 flex flex-col gap-6"
        >
          {/* Name row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>First Name</label>
              <input
                required
                value={form.firstName}
                onChange={set('firstName')}
                placeholder="Jane"
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Last Name</label>
              <input
                required
                value={form.lastName}
                onChange={set('lastName')}
                placeholder="Doe"
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <label className={labelClass}>Email</label>
            <input
              type="email"
              required
              value={form.email}
              onChange={set('email')}
              placeholder="jane@example.com"
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass}>Location</label>
            <input
              value={form.location}
              onChange={set('location')}
              placeholder="City, Country"
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass}>Role</label>
            <select value={form.role} onChange={set('role')} className={inputClass}>
              <option value="member">Member</option>
              <option value="moderator">Moderator</option>
            </select>
          </div>

          <div>
            <label className={labelClass}>About You</label>
            <textarea
              rows={4}
              value={form.bio}
              onChange={set('bio')}
              placeholder="Tell us a bit about yourself…"
              className={`${inputClass} resize-none`}
            />
          </div>

          <div className="pt-2 flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <button
              type="submit"
              className="bg-[#e49038] text-white rounded-xl px-8 py-3.5 text-title-md transition-transform hover:-translate-y-0.5"
            >
              Submit Application
            </button>
            <p className="text-label-md text-[#3e494a]/40">
              Admin roles are assigned by the team.
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}
