import { Link } from 'react-router-dom';
import { MapPin, Users, MessageSquare, ArrowRight } from 'lucide-react';
import StatusBadge from './StatusBadge';

export default function PetitionCard({ petition }) {
  const goal = petition.goal || 500;
  const supporters = petition.supportersCount || 0;
  const progress = Math.min(Math.round((supporters / goal) * 100), 100);

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm hover:shadow-md transition flex flex-col justify-between">
      <div>
        {/* Category & Status */}
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="text-xs font-semibold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-md">
            {petition.category}
          </span>
          <StatusBadge status={petition.status} />
        </div>

        {/* Title & Description */}
        <Link to={`/petitions/${petition.id}`}>
          <h3 className="text-lg font-bold text-slate-900 hover:text-indigo-600 transition line-clamp-2 mb-2">
            {petition.title}
          </h3>
        </Link>
        <p className="text-sm text-slate-600 line-clamp-2 mb-4">
          {petition.description}
        </p>

        {/* Location */}
        <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-4">
          <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
          <span>{petition.location}</span>
        </div>
      </div>

      <div>
        {/* Signature Progress Bar */}
        <div className="mb-3">
          <div className="flex items-center justify-between text-xs font-medium mb-1">
            <span className="text-slate-800 flex items-center gap-1">
              <Users className="w-3.5 h-3.5 text-indigo-600" />
              {supporters.toLocaleString()} supporters
            </span>
            <span className="text-slate-500">Goal: {goal.toLocaleString()}</span>
          </div>
          <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-indigo-600 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Footer Action */}
        <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
          <span className="text-xs text-slate-500 flex items-center gap-1">
            <MessageSquare className="w-3.5 h-3.5" />
            {petition.comments?.length || 0} comments
          </span>
          <Link
            to={`/petitions/${petition.id}`}
            className="inline-flex items-center gap-1 text-sm font-semibold text-indigo-600 hover:text-indigo-700"
          >
            View & Support
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}