import { useState, useMemo } from 'react';
import { getPetitions, updatePetitionStatusAdmin, deletePetitionAdmin } from '../utils/petitionStore';
import StatusBadge from '../components/StatusBadge';
import { ShieldCheck, BarChart3, Users, CheckCircle2, Clock, Trash2, MessageSquarePlus } from 'lucide-react';

const STATUS_OPTIONS = ['PENDING', 'UNDER_REVIEW', 'IN_PROGRESS', 'RESOLVED', 'REJECTED'];

export default function AdminDashboard() {
  const [petitions, setPetitions] = useState(() => getPetitions());
  const [selectedId, setSelectedId] = useState(null);
  const [newStatus, setNewStatus] = useState('UNDER_REVIEW');
  const [statusNote, setStatusNote] = useState('');

  const stats = useMemo(() => {
    const total = petitions.length;
    const totalSupporters = petitions.reduce((acc, p) => acc + (p.supportersCount || 0), 0);
    const resolved = petitions.filter((p) => p.status === 'RESOLVED').length;
    const active = petitions.filter((p) => ['PENDING', 'UNDER_REVIEW', 'IN_PROGRESS'].includes(p.status)).length;

    const byCategory = petitions.reduce((acc, p) => {
      acc[p.category] = (acc[p.category] || 0) + 1;
      return acc;
    }, {});

    return { total, totalSupporters, resolved, active, byCategory };
  }, [petitions]);

  const openModal = (petition) => {
    setSelectedId(petition.id);
    setNewStatus(petition.status);
    setStatusNote('');
  };

  const handleStatusSave = (e) => {
    e.preventDefault();
    if (!selectedId) return;
    const updated = updatePetitionStatusAdmin(selectedId, newStatus, statusNote.trim());
    setPetitions(updated);
    setSelectedId(null);
  };

  const handleDelete = (id) => {
    if (!window.confirm('Remove this petition from the platform?')) return;
    const updated = deletePetitionAdmin(id);
    setPetitions(updated);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-2.5">
          <ShieldCheck className="w-8 h-8 text-indigo-600" />
          Admin Management & Civic Analytics
        </h1>
        <p className="text-slate-600 mt-1">
          Review citizen petitions, publish official status updates, moderate content, and monitor participation insights.
        </p>
      </div>

      {/* Analytics KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 text-sm mb-2">
            <span>Total Petitions</span>
            <BarChart3 className="w-4 h-4 text-indigo-600" />
          </div>
          <p className="text-3xl font-extrabold text-slate-900">{stats.total}</p>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 text-sm mb-2">
            <span>Community Signatures</span>
            <Users className="w-4 h-4 text-blue-600" />
          </div>
          <p className="text-3xl font-extrabold text-slate-900">{stats.totalSupporters.toLocaleString()}</p>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 text-sm mb-2">
            <span>Active / Under Review</span>
            <Clock className="w-4 h-4 text-amber-600" />
          </div>
          <p className="text-3xl font-extrabold text-slate-900">{stats.active}</p>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 text-sm mb-2">
            <span>Resolved Issues</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          </div>
          <p className="text-3xl font-extrabold text-slate-900">{stats.resolved}</p>
        </div>
      </div>

      {/* Category Breakdown Bar */}
      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
        <h2 className="text-base font-bold text-slate-900 mb-4">Issues by Civic Category</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {Object.entries(stats.byCategory).map(([cat, count]) => {
            const pct = stats.total ? Math.round((count / stats.total) * 100) : 0;
            return (
              <div key={cat} className="p-3.5 rounded-lg bg-slate-50 border border-slate-100">
                <div className="flex justify-between text-sm font-semibold text-slate-800 mb-1.5">
                  <span>{cat}</span>
                  <span>{count} ({pct}%)</span>
                </div>
                <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                  <div className="h-full bg-indigo-600 rounded-full" style={{ width: `${pct}%` }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Petition Moderation & Status Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200">
          <h2 className="text-lg font-bold text-slate-900">All Submitted Petitions</h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 text-xs uppercase text-slate-500 border-b border-slate-200">
                <th className="py-3 px-4">Petition</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4">Location</th>
                <th className="py-3 px-4">Supporters</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {petitions.map((p) => (
                <tr key={p.id} className="hover:bg-slate-50/70">
                  <td className="py-3.5 px-4 font-semibold text-slate-900 max-w-xs truncate">
                    {p.title}
                  </td>
                  <td className="py-3.5 px-4 text-slate-600">{p.category}</td>
                  <td className="py-3.5 px-4 text-slate-600">{p.location}</td>
                  <td className="py-3.5 px-4 font-semibold text-slate-800">
                    {p.supportersCount} / {p.goal}
                  </td>
                  <td className="py-3.5 px-4">
                    <StatusBadge status={p.status} />
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <div className="inline-flex items-center gap-2">
                      <button
                        onClick={() => openModal(p)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold bg-indigo-50 text-indigo-700 hover:bg-indigo-100 rounded-lg transition cursor-pointer"
                      >
                        <MessageSquarePlus className="w-3.5 h-3.5" />
                        Update Status
                      </button>
                      <button
                        onClick={() => handleDelete(p.id)}
                        title="Remove Petition"
                        className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg transition cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Status Update Modal */}
      {selectedId && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl">
            <h3 className="text-lg font-bold text-slate-900 mb-4">Publish Official Status Update</h3>
            <form onSubmit={handleStatusSave} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">New Status</label>
                <select
                  value={newStatus}
                  onChange={(e) => setNewStatus(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  {STATUS_OPTIONS.map((st) => (
                    <option key={st} value={st}>{st}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Official Progress Note</label>
                <textarea
                  rows={3}
                  required
                  value={statusNote}
                  onChange={(e) => setStatusNote(e.target.value)}
                  placeholder="e.g., Verified by ward engineer; repair crew assigned for Monday."
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setSelectedId(null)}
                  className="px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-100 rounded-lg cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg cursor-pointer"
                >
                  Save & Publish
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}