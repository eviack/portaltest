import { Linkedin, Twitter, Github, User } from 'lucide-react';

function ProfileCard({ profile }) {
  const { name, role, company, bio, social } = profile;

  return (
    <div className="glass rounded-2xl p-6 hover:-translate-y-2 transition-all duration-300 group">
      {/* Avatar */}
      <div className="relative w-24 h-24 mx-auto mb-4">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full blur-md opacity-50 group-hover:opacity-100 transition-opacity" />
        <div className="relative w-full h-full rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center border-2 border-white/20">
          <User size={40} className="text-white" strokeWidth={1.5} />
        </div>
      </div>

      {/* Info */}
      <div className="text-center mb-4">
        <h3 className="font-['Space_Grotesk'] font-bold text-xl mb-1">{name}</h3>
        <p className="text-purple-400 font-medium text-sm mb-1">{role}</p>
        <p className="text-zinc-500 text-sm">{company}</p>
      </div>

      {/* Bio */}
      {bio && (
        <p className="text-zinc-400 text-sm leading-relaxed mb-4 text-center">
          {bio}
        </p>
      )}

      {/* Social Links */}
      {social && (
        <div className="flex justify-center gap-3">
          {social.linkedin && (
            <a
              href={social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 bg-white/5 hover:bg-purple-500/20 rounded-lg flex items-center justify-center text-zinc-400 hover:text-purple-400 transition-all"
            >
              <Linkedin size={16} />
            </a>
          )}
          {social.twitter && (
            <a
              href={social.twitter}
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 bg-white/5 hover:bg-blue-500/20 rounded-lg flex items-center justify-center text-zinc-400 hover:text-blue-400 transition-all"
            >
              <Twitter size={16} />
            </a>
          )}
          {social.github && (
            <a
              href={social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 bg-white/5 hover:bg-pink-500/20 rounded-lg flex items-center justify-center text-zinc-400 hover:text-pink-400 transition-all"
            >
              <Github size={16} />
            </a>
          )}
        </div>
      )}
    </div>
  );
}

export default ProfileCard;
