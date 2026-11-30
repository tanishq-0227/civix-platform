import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getPetitionById, toggleSupportPetition, addCommentToPetition } from '../utils/petitionStore';
import StatusBadge from '../components/StatusBadge';
import { MapPin, Users, Calendar, ThumbsUp, MessageSquare, CheckCircle2, ArrowLeft, Send } from 'lucide-react';

export default function PetitionDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [petition, setPetition] = useState(null);
  const [commentText, setCommentText] = useState('');

  useEffect(() => {
    setPetition(getPetitionById(id));
  }, [id]);

  if (!petition) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center">
        <p className="text-slate-600 mb-4">Petition not found.</p>
        <Link to="/explore" className="text-indigo-600 font-semibold hover:underline">
          ← Back to Explore
        </Link>
      </div>
    );
  }

  const hasSigned = user && petition.signedBy?.includes(user.id);
  const progress = Math.min(Math.round((petition.supportersCount / petition.goal) * 100), 100);

  const handleSupport = () => {
    if (!user) {
      navigate('/login');
      return;
    }
    const updated = toggleSupportPetition(petition.id, user.id);
    setPetition(updated);
  };

  const handleCommentSubmit = (e) => {
    e.preventDefault();
    if (!user) {
      navigate('/login');
      return;
    }
    if (!commentText.trim()) return;
    const updated = addCommentToPetition(petition.id, user.name, commentText.trim());
    setPetition(updated);
    setCommentText('');
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link
        to="/explore"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-indigo-600 mb-6"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Petitions
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Details, Evidence, Progress Timeline & Discussion */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className="text-xs font-semibold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-md">
                {petition.category}
              </span>
              <StatusBadge status={petition.status} />
            </div>

            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-4">
              {petition.title}
            </h1>

            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 mb-6 pb-4 border-b border-slate-100">
              <span className="flex items-center gap-1">
                <MapPin className="w-4 h-4 text-slate-400" />
                {petition.location}
              </span>
              <span className="flex items-center gap-1">
                <Calendar className="w-4 h-4 text-slate-400" />
                Raised on {petition.createdAt} by <strong>{petition.createdBy?.name}</strong>
              </span>
            </div>

            {petition.evidenceUrl && (
              <img
                src={petition.evidenceUrl}
                alt={petition.title}
                className="w-full h-64 object-cover rounded-xl mb-6 border border-slate-200"
              />
            )}

            <p className="text-slate-700 leading-relaxed whitespace-pre-line">
              {petition.description}
            </p>
          </div>

          {/* Official Progress Updates */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2 mb-4">
              <CheckCircle2 className="w-5 h-5 text-indigo-600" />
              Official Progress & Status Updates
            </h2>
            {!petition.updates || petition.updates.length === 0 ? (
              <p className="text-sm text-slate-500">
                Awaiting initial review from civic administrators.
              </p>
            ) : (
              <div className="space-y-4 border-l-2 border-indigo-200 pl-4 ml-2">
                {petition.updates.map((upd, idx) => (
                  <div key={idx} className="relative">
                    <div className="flex items-center gap-2 mb-1">
                      <StatusBadge status={upd.status} />
                      <span className="text-xs text-slate-400">{upd.date}</span>
                    </div>
                    <p className="text-sm text-slate-700">{upd.note}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Community Discussion */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2 mb-4">
              <MessageSquare className="w-5 h-5 text-indigo-600" />
              Community Discussion ({petition.comments?.length || 0})
            </h2>

            <form onSubmit={handleCommentSubmit} className="flex gap-2 mb-6">
              <input
                type="text"
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                placeholder={user ? 'Share your thoughts or local context...' : 'Login to join the discussion'}
                className="flex-1 px-3.5 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold rounded-lg flex items-center gap-1.5 transition cursor-pointer"
              >
                <Send className="w-4 h-4" />
                Post
              </button>
            </form>

            <div className="space-y-3">
              {(!petition.comments || petition.comments.length === 0) ? (
                <p className="text-sm text-slate-500">No comments yet. Start the discussion!</p>
              ) : (
                petition.comments.map((c) => (
                  <div key={c.id} className="p-3.5 rounded-xl bg-slate-50 border border-slate-100">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-semibold text-slate-800">{c.author}</span>
                      <span className="text-xs text-slate-400">{c.date}</span>
                    </div>
                    <p className="text-sm text-slate-600">{c.text}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Right Column: Support Action Card */}
        <div>
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm sticky top-24">
            <div className="flex items-center gap-2 text-slate-900 font-bold text-2xl mb-1">
              <Users className="w-6 h-6 text-indigo-600" />
              {petition.supportersCount.toLocaleString()}
            </div>
            <p className="text-sm text-slate-500 mb-4">
              citizens signed out of <strong>{petition.goal.toLocaleString()}</strong> goal
            </p>

            <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden mb-6">
              <div
                className="h-full bg-indigo-600 rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>

            <button
              onClick={handleSupport}
              className={`w-full py-3 px-4 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition cursor-pointer ${
                hasSigned
                  ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100'
                  : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-sm'
              }`}
            >
              <ThumbsUp className="w-4 h-4" />
              {hasSigned ? 'Supported (Click to Undo)' : 'Sign & Support This Petition'}
            </button>

            {!user && (
              <p className="text-xs text-center text-slate-500 mt-3">
                You will be prompted to sign in before supporting.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}