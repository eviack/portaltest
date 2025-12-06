import ProfileCard from '../ProfileCard';
import { mentors, speakers } from '../../data/mentors';
import { useState } from 'react';

function MentorsSpeakers() {
  const [filter, setFilter] = useState('all');

  const allProfiles = [...mentors, ...speakers];
  const filteredProfiles = filter === 'all' 
    ? allProfiles 
    : filter === 'mentors' 
    ? mentors 
    : speakers;

  return (
    <section className="py-20 bg-gradient-to-b from-transparent to-purple-500/5">
      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h2 className="font-['Space_Grotesk'] font-bold text-4xl md:text-5xl mb-6">
              Mentors & <span className="bg-gradient-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent">Speakers</span>
            </h2>
            <p className="text-xl text-zinc-400 max-w-3xl mx-auto mb-8">
              Learn from industry leaders and experts who will guide you throughout your journey
            </p>

            {/* Filter Buttons */}
            <div className="flex justify-center gap-4">
              <button
                onClick={() => setFilter('all')}
                className={`px-6 py-2 rounded-lg font-semibold transition-all ${
                  filter === 'all'
                    ? 'bg-purple-600 text-white'
                    : 'text-zinc-400 hover:text-white hover:bg-white/5'
                }`}
              >
                All
              </button>
              <button
                onClick={() => setFilter('mentors')}
                className={`px-6 py-2 rounded-lg font-semibold transition-all ${
                  filter === 'mentors'
                    ? 'bg-purple-600 text-white'
                    : 'text-zinc-400 hover:text-white hover:bg-white/5'
                }`}
              >
                Mentors
              </button>
              <button
                onClick={() => setFilter('speakers')}
                className={`px-6 py-2 rounded-lg font-semibold transition-all ${
                  filter === 'speakers'
                    ? 'bg-purple-600 text-white'
                    : 'text-zinc-400 hover:text-white hover:bg-white/5'
                }`}
              >
                Speakers
              </button>
            </div>
          </div>

          {/* Profiles Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProfiles.map((profile) => (
              <ProfileCard key={profile.id} profile={profile} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default MentorsSpeakers;
