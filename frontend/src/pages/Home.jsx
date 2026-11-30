import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Users, FilePlus2, ShieldCheck, BarChart3 } from 'lucide-react';
import { getPetitions } from '../utils/petitionStore';
import PetitionCard from '../components/PetitionCard';

export default function Home() {
  const petitions = getPetitions().slice(0, 3);

  const workflowSteps = [
    { icon: FilePlus2, title: '1. Raise Civic Issue', desc: 'Submit title, category, location & evidence.' },
    { icon: Users, title: '2. Community Support', desc: 'Citizens sign, comment & amplify urgent issues.' },
    { icon: ShieldCheck, title: '3. Admin Review', desc: 'Authorities verify & assign department action.' },
    { icon: BarChart3, title: '4. Track Progress', desc: 'Real-time status updates until issue resolution.' },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-indigo-700 via-indigo-600 to-blue-600 text-white py-16 px-4">
        <div className="max-w-5xl mx-auto text-center">
          <span className="inline-block bg-white/15 text-white text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full mb-4">
            Digital Civic Engagement & Petition Platform
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-4">
            Turn Local Civic Issues Into Verified Action.
          </h1>
          <p className="text-indigo-100 text-base sm:text-lg max-w-2xl mx-auto mb-8">
            Raise neighborhood petitions, rally community signatures, engage in constructive discussions, and track real-time government resolution.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/create"
              className="px-6 py-3 bg-white text-indigo-700 font-bold rounded-xl shadow-md hover:bg-indigo-50 transition flex items-center gap-2"
            >
              Start a Petition
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/explore"
              className="px-6 py-3 bg-indigo-500/30 border border-white/30 text-white font-semibold rounded-xl hover:bg-indigo-500/40 transition"
            >
              Explore Active Petitions
            </Link>
          </div>
        </div>
      </section>

      {/* Workflow Overview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-2xl font-bold text-slate-900 text-center mb-8">
          How Civix Works
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {workflowSteps.map((step) => {
            const Icon = step.icon;
            return (
              <div key={step.title} className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
                <div className="w-10 h-10 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center mb-3">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-slate-900 mb-1">{step.title}</h3>
                <p className="text-sm text-slate-600">{step.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Trending Petitions */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <CheckCircle2 className="w-6 h-6 text-indigo-600" />
            Trending Civic Petitions
          </h2>
          <Link to="/explore" className="text-sm font-semibold text-indigo-600 hover:underline">
            View all →
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {petitions.map((petition) => (
            <PetitionCard key={petition.id} petition={petition} />
          ))}
        </div>
      </section>
    </div>
  );
}