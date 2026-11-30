import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getPetitions } from '../utils/petitionStore';
import PetitionCard from '../components/PetitionCard';
import { FileText, PlusCircle } from 'lucide-react';

export default function MyPetitions() {
  const { user } = useAuth();
  const [tab, setTab] = useState('created');

  const allPetitions = getPetitions();
  const createdByMe = allPetitions.filter((p) => p.createdBy?.id === user?.id);
  const supportedByMe = allPetitions.filter((p) => p.signedBy?.includes(user?.id));

  const displayed = tab === 'created' ? createdByMe : supportedByMe;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-2.5">
            <FileText className="w-7 h-7 text-indigo-600" />
            Track My Civic Impact
          </h1>
          <p className="text-slate-600 mt-1">
            Monitor status updates, supporter milestones, and official responses.
          </p>
        </div>

        <Link
          to="/create"
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold rounded-xl transition"
        >
          <PlusCircle className="w-4 h-4" />
          New Petition
        </Link>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-slate-200 mb-6">
        <button
          onClick={() => setTab('created')}
          className={`px-4 py-2.5 text-sm font-semibold border-b-2 transition cursor-pointer ${
            tab === 'created'
              ? 'border-indigo-600 text-indigo-600'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          Raised by Me ({createdByMe.length})
        </button>
        <button
          onClick={() => setTab('supported')}
          className={`px-4 py-2.5 text-sm font-semibold border-b-2 transition cursor-pointer ${
            tab === 'supported'
              ? 'border-indigo-600 text-indigo-600'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          Signed & Supported ({supportedByMe.length})
        </button>
      </div>

      {displayed.length === 0 ? (
        <div className="bg-white rounded-xl border border-slate-200 p-12 text-center">
          <p className="text-slate-600 mb-4">
            {tab === 'created'
              ? "You haven't raised any civic petitions yet."
              : "You haven't signed any petitions yet."}
          </p>
          <Link
            to={tab === 'created' ? '/create' : '/explore'}
            className="inline-block px-5 py-2.5 bg-indigo-600 text-white text-sm font-semibold rounded-lg hover:bg-indigo-700"
          >
            {tab === 'created' ? 'Raise Your First Petition' : 'Explore Petitions'}
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayed.map((petition) => (
            <PetitionCard key={petition.id} petition={petition} />
          ))}
        </div>
      )}
    </div>
  );
}