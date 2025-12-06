import { User, Trophy, Calendar, Settings, Award, Target } from 'lucide-react';
import Badge from '../components/Badge';
import Button from '../components/Button';
import { activeHackathons } from '../data/mockData';

function DashboardPage() {
  const userRegistrations = activeHackathons.slice(0, 3);

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="font-['Space_Grotesk'] font-bold text-4xl mb-2">Dashboard</h1>
          <p className="text-zinc-400">Welcome back! Here's your hackathon activity</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Stats Overview */}
            <div className="grid md:grid-cols-3 gap-6">
              <div className="glass rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 bg-purple-500/20 rounded-lg flex items-center justify-center text-purple-500">
                    <Calendar size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-zinc-400">Registered</p>
                    <p className="font-['Space_Grotesk'] font-bold text-2xl">3</p>
                  </div>
                </div>
              </div>

              <div className="glass rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center text-blue-500">
                    <Trophy size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-zinc-400">Submissions</p>
                    <p className="font-['Space_Grotesk'] font-bold text-2xl">2</p>
                  </div>
                </div>
              </div>

              <div className="glass rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 bg-pink-500/20 rounded-lg flex items-center justify-center text-pink-500">
                    <Award size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-zinc-400">Wins</p>
                    <p className="font-['Space_Grotesk'] font-bold text-2xl">1</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Registered Hackathons */}
            <div className="glass rounded-2xl p-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-['Space_Grotesk'] font-bold text-2xl">My Hackathons</h2>
                <Badge variant="open">3 Active</Badge>
              </div>

              <div className="space-y-4">
                {userRegistrations.map((hackathon) => (
                  <div key={hackathon.id} className="flex items-center justify-between p-4 bg-[#12121a] rounded-xl border border-white/10 hover:border-purple-500/50 transition-all">
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg mb-1">{hackathon.title}</h3>
                      <div className="flex flex-wrap gap-2">
                        {hackathon.badges?.map((badge, idx) => (
                          <Badge key={idx} variant={badge.toLowerCase()} size="sm">
                            {badge}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <Button variant="secondary" size="sm">
                      View Details
                    </Button>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Activity */}
            <div className="glass rounded-2xl p-8">
              <h2 className="font-['Space_Grotesk'] font-bold text-2xl mb-6">Recent Activity</h2>
              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center text-green-500 flex-shrink-0">
                    <Target size={20} />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium">Registered for AI Innovation Challenge</p>
                    <p className="text-sm text-zinc-400">2 hours ago</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center text-blue-500 flex-shrink-0">
                    <Trophy size={20} />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium">Submitted project for Web3 Builders</p>
                    <p className="text-sm text-zinc-400">1 day ago</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-10 h-10 bg-purple-500/20 rounded-lg flex items-center justify-center text-purple-500 flex-shrink-0">
                    <Award size={20} />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium">Won 1st place in Summer Code Fest 2024!</p>
                    <p className="text-sm text-zinc-400">1 week ago</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Profile Card */}
            <div className="glass rounded-2xl p-6">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full flex items-center justify-center text-2xl font-bold">
                  U
                </div>
                <div>
                  <h3 className="font-bold text-lg">User Name</h3>
                  <p className="text-sm text-zinc-400">@username</p>
                </div>
              </div>
              <Button variant="outline" size="sm" className="w-full" icon={<Settings size={16} />}>
                Edit Profile
              </Button>
            </div>

            {/* Achievements */}
            <div className="glass rounded-2xl p-6">
              <h3 className="font-['Space_Grotesk'] font-bold text-xl mb-4">Achievements</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-yellow-500/20 rounded-lg flex items-center justify-center">
                    🏆
                  </div>
                  <div>
                    <p className="font-medium text-sm">First Win</p>
                    <p className="text-xs text-zinc-500">Won your first hackathon</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center">
                    🎯
                  </div>
                  <div>
                    <p className="font-medium text-sm">Consistent Builder</p>
                    <p className="text-xs text-zinc-500">Participated in 5+ hackathons</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 opacity-50">
                  <div className="w-10 h-10 bg-zinc-500/20 rounded-lg flex items-center justify-center">
                    🔒
                  </div>
                  <div>
                    <p className="font-medium text-sm">Team Player</p>
                    <p className="text-xs text-zinc-500">Locked - Complete 3 team projects</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Skills */}
            <div className="glass rounded-2xl p-6">
              <h3 className="font-['Space_Grotesk'] font-bold text-xl mb-4">Skills</h3>
              <div className="flex flex-wrap gap-2">
                <Badge variant="default">JavaScript</Badge>
                <Badge variant="default">React</Badge>
                <Badge variant="default">Node.js</Badge>
                <Badge variant="default">Python</Badge>
                <Badge variant="default">AI/ML</Badge>
              </div>
              <Button variant="ghost" size="sm" className="w-full mt-4">
                + Add Skills
              </Button>
            </div>
          </div>
        </div>
        </div>
      </div>
    </div>
  );
}

export default DashboardPage;
