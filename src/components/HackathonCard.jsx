import { Link } from 'react-router-dom';
import Badge from './Badge';
import Button from './Button';
import { Link2, Instagram, Twitter } from 'lucide-react';

function HackathonCard({ hackathon }) {
  const { id, title, type, theme, participants, participantCount, status, badges, links, startDate } = hackathon;

  return (
    <div className="glass rounded-2xl p-6 group hover:border-purple-500/50 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-purple-500/20">
      {/* Header */}
      <div className="flex items-start justify-between mb-5">
        <div className="flex-1">
          <Link to={`/hackathons/${id}`} className="font-['Space_Grotesk'] font-bold text-xl text-white hover:text-purple-400 transition-colors block mb-1.5 group-hover:text-purple-400">
            {title}
          </Link>
          <p className="text-zinc-500 text-sm font-medium">{type}</p>
        </div>
        
        <div className="flex gap-2 ml-4">
          {links?.website && (
            <a href={links.website} target="_blank" rel="noopener noreferrer" className="w-9 h-9 flex items-center justify-center rounded-lg border border-white/10 text-zinc-400 hover:border-blue-500 hover:text-blue-500 hover:bg-blue-500/10 transition-all hover:scale-110">
              <Link2 size={16} />
            </a>
          )}
          {links?.instagram && (
            <a href={links.instagram} target="_blank" rel="noopener noreferrer" className="w-9 h-9 flex items-center justify-center rounded-lg border border-white/10 text-zinc-400 hover:border-pink-500 hover:text-pink-500 hover:bg-pink-500/10 transition-all hover:scale-110">
              <Instagram size={16} />
            </a>
          )}
          {links?.twitter && (
            <a href={links.twitter} target="_blank" rel="noopener noreferrer" className="w-9 h-9 flex items-center justify-center rounded-lg border border-white/10 text-zinc-400 hover:border-blue-400 hover:text-blue-400 hover:bg-blue-400/10 transition-all hover:scale-110">
              <Twitter size={16} />
            </a>
          )}
        </div>
      </div>

      {/* Theme */}
      {theme && (
        <div className="mb-5">
          <p className="text-xs text-zinc-500 uppercase tracking-wider mb-2 font-semibold">Theme</p>
          <Badge variant="default">{theme}</Badge>
        </div>
      )}

      {/* Participants */}
      <div className="flex items-center gap-3 mb-6">
        <div className="flex -space-x-3">
          {participants?.slice(0, 3).map((participant, index) => (
            <div 
              key={index} 
              className="w-9 h-9 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 border-2 border-[#0a0a0f] flex items-center justify-center text-xs font-bold shadow-lg hover:scale-110 transition-transform cursor-pointer"
              style={{ zIndex: 3 - index }}
            >
              {participant.charAt(0)}
            </div>
          ))}
        </div>
        <span className="text-sm font-semibold text-green-400">+{participantCount} participating</span>
      </div>

      {/* Status Badges */}
      <div className="flex flex-wrap gap-2 mb-6">
        {badges?.map((badge, index) => (
          <Badge key={index} variant={badge.toLowerCase()} size="sm">
            {badge}
          </Badge>
        ))}
        {startDate && <Badge variant="default" size="sm">STARTS {startDate}</Badge>}
      </div>

      {/* Action */}
      <Button 
        variant={status === 'ended' ? 'secondary' : 'primary'} 
        size="md" 
        className="w-full"
      >
        {status === 'ended' ? 'See Projects' : 'Apply Now'}
      </Button>
    </div>
  );
}

export default HackathonCard;
