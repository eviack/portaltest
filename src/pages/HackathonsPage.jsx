import { useState } from 'react';
import { Search, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import HackathonCarousel from '../components/HackathonCarousel';
import HackathonCard from '../components/HackathonCard';
import { featuredHackathons, activeHackathons, pastHackathons } from '../data/mockData';

function HackathonsPage() {
  const [activeTab, setActiveTab] = useState('HACKATHONS');
  const [searchQuery, setSearchQuery] = useState('');
  const [showPast, setShowPast] = useState(false);

  const tabs = ['DISCOVER', 'HACKATHONS', 'BUILDERS'];

  return (
    <div className="min-h-screen pt-24 pb-8">
      <div className="container mx-auto px-4">
        {/* Header with Tabs */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-6">
            <div className="flex gap-4">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-6 py-2.5 rounded-lg font-semibold transition-all ${
                    activeTab ===tab
                      ? 'bg-blue-600 text-white'
                      : 'text-zinc-400 hover:text-white hover:bg-[#1a1a26]'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Search Bar */}
            <div className="flex-1 max-w-md">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" size={20} />
                <input
                  type="text"
                  placeholder="Type to begin search, or use the global shortcut"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-24 py-3 bg-[#1a1a26] border border-white/10 rounded-lg text-white placeholder:text-zinc-500 focus:outline-none focus:border-purple-500 transition-colors"
                />
                <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-1 text-xs text-zinc-500">
                  <kbd className="px-2 py-1 bg-[#12121a] border border-white/10 rounded">Ctrl</kbd>
                  <span>+</span>
                  <kbd className="px-2 py-1 bg-[#12121a] border border-white/10 rounded">K</kbd>
                </div>
              </div>
            </div>

            {/* Your Hackathons Link */}
            <Link 
              to="/dashboard" 
              className="px-6 py-2.5 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all flex items-center gap-2 whitespace-nowrap"
            >
              Your hackathons
              <ChevronRight size={18} />
            </Link>
          </div>
        </div>

        {/* Featured Section */}
        <section className="mb-16">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="font-['Space_Grotesk'] font-bold text-3xl mb-2">Featured Hackathons</h2>
              <p className="text-zinc-400">Don't miss out on these amazing opportunities</p>
            </div>
          </div>
          <HackathonCarousel hackathons={featuredHackathons} />
        </section>

        {/* Open/Active Hackathons Section */}
        <section className="mb-16">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="font-['Space_Grotesk'] font-bold text-3xl mb-2">Open</h2>
              <p className="text-zinc-400">{activeHackathons.length} active hackathons you can join right now</p>
            </div>
            <Link 
              to="/hackathons/all" 
              className="text-blue-500 hover:text-purple-500 font-medium flex items-center gap-1 transition-colors"
            >
              All open hackathons
              <ChevronRight size={18} />
            </Link>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {activeHackathons.slice(0, 6).map((hackathon) => (
              <HackathonCard key={hackathon.id} hackathon={hackathon} />
            ))}
          </div>

          {activeHackathons.length > 6 && (
            <div className="text-center mt-8">
              <Link to="/hackathons/all">
                <button className="px-8 py-3 glass rounded-lg font-semibold hover:border-purple-500 transition-all">
                  View All Active Hackathons
                </button>
              </Link>
            </div>
          )}
        </section>

        {/* Past Hackathons Section */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="font-['Space_Grotesk'] font-bold text-3xl mb-2">Past Hackathons</h2>
              <p className="text-zinc-400">Check out the projects from previous events</p>
            </div>
            <button 
              onClick={() => setShowPast(!showPast)}
              className="text-blue-500 hover:text-purple-500 font-medium flex items-center gap-1 transition-colors"
            >
              {showPast ? 'Hide' : 'Show all'}
              <ChevronRight size={18} className={`transition-transform ${showPast ? 'rotate-90' : ''}`} />
            </button>
          </div>

          {showPast && (
            <div className="grid md:grid-cols-2 gap-6">
              {pastHackathons.map((hackathon) => (
                <HackathonCard key={hackathon.id} hackathon={hackathon} />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

export default HackathonsPage;
