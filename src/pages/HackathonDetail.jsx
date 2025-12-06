import { useParams, Link } from 'react-router-dom';
import { Calendar, MapPin, Users, DollarSign, Clock, Award, ChevronLeft } from 'lucide-react';
import Button from '../components/Button';
import Badge from '../components/Badge';
import { activeHackathons, featuredHackathons, pastHackathons } from '../data/mockData';

function HackathonDetail() {
  const { id } = useParams();
  const allHackathons = [...featuredHackathons, ...activeHackathons, ...pastHackathons];
  const hackathon = allHackathons.find(h => h.id === id);

  if (!hackathon) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="font-['Space_Grotesk'] font-bold text-3xl mb-4">Hackathon Not Found</h2>
          <Link to="/hackathons">
            <Button variant="primary">Back to Hackathons</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-8">
      <div className="container mx-auto px-4">
        {/* Back Button */}
        <Link to="/hackathons" className="inline-flex items-center gap-2 text-zinc-400 hover:text-white mb-8 transition-colors">
          <ChevronLeft size={20} />
          Back to Hackathons
        </Link>

        {/* Hero Banner */}
        <div className="glass rounded-3xl overflow-hidden mb-8">
          <div className="h-64 bg-gradient-to-br from-purple-600 via-pink-500 to-orange-500 relative overflow-hidden">
            <div className="absolute inset-0 opacity-20">
              <div className="absolute top-10 left-10 w-40 h-40 bg-white rounded-full blur-3xl"></div>
              <div className="absolute bottom-10 right-10 w-48 h-48 bg-yellow-300 rounded-full blur-3xl"></div>
            </div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <h1 className="font-['Space_Grotesk'] font-black text-5xl md:text-6xl text-white mb-4">
                  {hackathon.title}
                </h1>
                {hackathon.prize && (
                  <p className="text-2xl font-bold text-white/90">{hackathon.prize}</p>
                )}
              </div>
            </div>
          </div>

          <div className="p-8">
            <div className="flex flex-wrap gap-3 mb-6">
              {hackathon.badges?.map((badge, index) => (
                <Badge key={index} variant={badge.toLowerCase()}>
                  {badge}
                </Badge>
              ))}
              {hackathon.theme && <Badge variant="theme">{hackathon.theme}</Badge>}
            </div>

            <p className="text-lg text-zinc-300 leading-relaxed mb-8">
              {hackathon.description || 'Join this exciting hackathon and showcase your skills. Collaborate with talented developers, designers, and innovators from around the world to build something amazing.'}
            </p>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-purple-500/20 rounded-lg flex items-center justify-center text-purple-500">
                  <Calendar size={20} />
                </div>
                <div>
                  <p className="text-sm text-zinc-500">Duration</p>
                  <p className="font-semibold">{hackathon.startDate || '3 Days'}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center text-blue-500">
                  <Users size={20} />
                </div>
                <div>
                  <p className="text-sm text-zinc-500">Participants</p>
                  <p className="font-semibold">{hackathon.participantCount}+ registered</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-pink-500/20 rounded-lg flex items-center justify-center text-pink-500">
                  <MapPin size={20} />
                </div>
                <div>
                  <p className="text-sm text-zinc-500">Mode</p>
                  <p className="font-semibold">{hackathon.badges?.includes('ONLINE') ? 'Online' : 'In-Person'}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-orange-500/20 rounded-lg flex items-center justify-center text-orange-500">
                  <Award size={20} />
                </div>
                <div>
                  <p className="text-sm text-zinc-500">Prizes</p>
                  <p className="font-semibold">{hackathon.prize || 'TBA'}</p>
                </div>
              </div>
            </div>

            <Button 
              variant={hackathon.status === 'ended' ? 'secondary' : 'primary'} 
              size="lg" 
              className="w-full md:w-auto"
            >
              {hackathon.status === 'ended' ? 'View Submissions' : 'Register Now'}
            </Button>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            <div className="glass rounded-2xl p-8">
              <h2 className="font-['Space_Grotesk'] font-bold text-2xl mb-4">About This Hackathon</h2>
              <div className="prose prose-invert max-w-none text-zinc-300">
                <p className="leading-relaxed mb-4">
                  This is an exciting opportunity to showcase your skills and collaborate with innovators from around the globe. 
                  Whether you're a seasoned developer or just starting out, this hackathon welcomes participants of all skill levels.
                </p>
                <p className="leading-relaxed mb-4">
                  Build groundbreaking projects, learn new technologies, and compete for amazing prizes. 
                  Our mentors and judges include industry experts who will provide guidance throughout the event.
                </p>
                <p className="leading-relaxed">
                  Don't miss this chance to be part of something special. Register now and start preparing for an unforgettable experience!
                </p>
              </div>
            </div>

            <div className="glass rounded-2xl p-8">
              <h2 className="font-['Space_Grotesk'] font-bold text-2xl mb-6">Timeline</h2>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-purple-500/20 rounded-lg flex items-center justify-center text-purple-500 flex-shrink-0">
                    <Clock size={20} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Registration Opens</h3>
                    <p className="text-zinc-400">Sign up and form your team</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center text-blue-500 flex-shrink-0">
                    <Calendar size={20} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Hackathon Begins</h3>
                    <p className="text-zinc-400">Start building your project</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-pink-500/20 rounded-lg flex items-center justify-center text-pink-500 flex-shrink-0">
                    <Award size={20} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Judging & Results</h3>
                    <p className="text-zinc-400">Winners announced and prizes awarded</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <div className="glass rounded-2xl p-6">
              <h3 className="font-['Space_Grotesk'] font-bold text-xl mb-4">Quick Info</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-zinc-400">Status</span>
                  <Badge variant={hackathon.status === 'ended' ? 'ended' : 'open'} size="sm">
                    {hackathon.status === 'ended' ? 'ENDED' : 'OPEN'}
                  </Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-400">Type</span>
                  <span className="font-medium">{hackathon.type || 'Hackathon'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-400">Theme</span>
                  <span className="font-medium">{hackathon.theme || 'Open'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-400">Team Size</span>
                  <span className="font-medium">1-4 members</span>
                </div>
              </div>
            </div>

            <div className="glass rounded-2xl p-6">
              <h3 className="font-['Space_Grotesk'] font-bold text-xl mb-4">Prizes</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-yellow-500/20 rounded-lg flex items-center justify-center text-yellow-500">
                    🥇
                  </div>
                  <div>
                    <p className="font-semibold">1st Prize</p>
                    <p className="text-sm text-zinc-400">$5,000</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-gray-400/20 rounded-lg flex items-center justify-center text-gray-400">
                    🥈
                  </div>
                  <div>
                    <p className="font-semibold">2nd Prize</p>
                    <p className="text-sm text-zinc-400">$3,000</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-orange-600/20 rounded-lg flex items-center justify-center text-orange-600">
                    🥉
                  </div>
                  <div>
                    <p className="font-semibold">3rd Prize</p>
                    <p className="text-sm text-zinc-400">$2,000</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="glass rounded-2xl p-6">
              <h3 className="font-['Space_Grotesk'] font-bold text-xl mb-4">Organizer</h3>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full flex items-center justify-center font-bold">
                  H
                </div>
                <div>
                  <p className="font-semibold">HackPortal Team</p>
                  <p className="text-sm text-zinc-400">Official Organizer</p>
                </div>
              </div>
              <Button variant="outline" size="sm" className="w-full">
                Contact Organizer
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HackathonDetail;
