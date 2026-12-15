import React, { useState } from 'react';
import { Trash2, ClipboardList, CheckCircle2, Search } from 'lucide-react';
import { SchoolEnquiry } from '../data/renovationData';

interface AdminEnquiryDashboardProps {
  enquiries: SchoolEnquiry[];
  onUpdateStatus: (id: string, status: SchoolEnquiry['status']) => void;
  onDeleteEnquiry: (id: string) => void;
}

const STATUS_BADGE: Record<SchoolEnquiry['status'], string> = {
  New: 'bg-[#F28C28]/15 text-[#F28C28]',
  'In Discussion': 'bg-sky-100 text-sky-800',
  Planned: 'bg-[#142B49]/10 text-[#142B49]',
  Approved: 'bg-emerald-100 text-emerald-800',
};

export const AdminEnquiryDashboard: React.FC<AdminEnquiryDashboardProps> = ({
  enquiries,
  onUpdateStatus,
  onDeleteEnquiry,
}) => {
  const [filterStatus, setFilterStatus] = useState<string>('All');
  const [search, setSearch] = useState('');

  const filtered = enquiries.filter((item) => {
    const matchesStatus = filterStatus === 'All' || item.status === filterStatus;
    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q ||
      item.schoolName.toLowerCase().includes(q) ||
      item.city.toLowerCase().includes(q) ||
      item.developScope.toLowerCase().includes(q);
    return matchesStatus && matchesSearch;
  });

  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#142B49] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#F28C28]">
            <ClipboardList className="h-3.5 w-3.5" />
            Admin Dashboard • School Enquiries
          </span>
          <h2 className="mt-3 text-3xl font-extrabold text-[#142B49]">
            Manage Custom School Enquiries
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Track incoming school renovation requests, update consultation status, and review custom
            budget notes submitted from the planner.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search school or city..."
              className="rounded-xl border border-slate-300 bg-white py-2 pl-9 pr-3 text-base outline-none focus:border-[#F28C28] sm:text-xs"
            />
          </div>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-base font-bold text-[#142B49] outline-none sm:text-xs"
          >
            <option value="All">All Statuses ({enquiries.length})</option>
            <option value="New">New</option>
            <option value="In Discussion">In Discussion</option>
            <option value="Planned">Planned</option>
            <option value="Approved">Approved</option>
          </select>
        </div>
      </div>

      <div className="mb-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {(['New', 'In Discussion', 'Planned', 'Approved'] as SchoolEnquiry['status'][]).map(
          (st) => {
            const count = enquiries.filter((e) => e.status === st).length;
            return (
              <div
                key={st}
                className="rounded-2xl border border-[#142B49]/10 bg-[#F5F7FA] p-4 transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <p className="text-xs font-semibold text-slate-500">{st}</p>
                <p className="mt-1 text-2xl font-extrabold text-[#142B49]">{count}</p>
              </div>
            );
          }
        )}
      </div>

      <div className="overflow-hidden rounded-3xl border border-[#142B49]/12 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#142B49] text-white">
              <tr>
                <th className="px-4 py-3.5 font-bold">Enquiry ID & School</th>
                <th className="px-4 py-3.5 font-bold">Scope & Area</th>
                <th className="px-4 py-3.5 font-bold">Budget Plan</th>
                <th className="px-4 py-3.5 font-bold">Contact</th>
                <th className="px-4 py-3.5 font-bold">Status</th>
                <th className="px-4 py-3.5 font-bold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((enq) => (
                <tr key={enq.id} className="transition hover:bg-[#F5F7FA]/80">
                  <td className="px-4 py-4">
                    <span className="font-mono text-[11px] font-bold text-[#F28C28]">
                      {enq.id}
                    </span>
                    <p className="font-bold text-[#142B49]">{enq.schoolName}</p>
                    <p className="text-[11px] text-slate-500">
                      {enq.city} • {enq.institutionType}
                    </p>
                  </td>
                  <td className="px-4 py-4">
                    <p className="font-semibold text-[#142B49]">{enq.developScope}</p>
                    <p className="text-[11px] text-slate-500">{enq.projectArea}</p>
                    {enq.additionalNotes && (
                      <p className="mt-1 max-w-xs truncate text-[11px] text-slate-500">
                        {enq.additionalNotes}
                      </p>
                    )}
                  </td>
                  <td className="px-4 py-4 font-bold text-[#142B49]">{enq.customBudget}</td>
                  <td className="px-4 py-4">
                    <p className="font-semibold text-[#142B49]">{enq.contactPerson}</p>
                    <p className="text-[11px] text-slate-500">{enq.phoneOrEmail}</p>
                  </td>
                  <td className="px-4 py-4">
                    <select
                      value={enq.status}
                      onChange={(e) =>
                        onUpdateStatus(enq.id, e.target.value as SchoolEnquiry['status'])
                      }
                      className={`rounded-full px-2.5 py-1 text-[11px] font-bold outline-none cursor-pointer ${
                        STATUS_BADGE[enq.status]
                      }`}
                    >
                      <option value="New">New</option>
                      <option value="In Discussion">In Discussion</option>
                      <option value="Planned">Planned</option>
                      <option value="Approved">Approved</option>
                    </select>
                  </td>
                  <td className="px-4 py-4 text-right">
                    <button
                      onClick={() => onDeleteEnquiry(enq.id)}
                      className="rounded-lg p-1.5 text-slate-400 transition hover:bg-rose-50 hover:text-rose-600 cursor-pointer"
                      title="Delete enquiry"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-4 py-10 text-center text-slate-500">
                    <CheckCircle2 className="mx-auto mb-2 h-6 w-6 text-slate-400" />
                    No matching enquiries found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};
