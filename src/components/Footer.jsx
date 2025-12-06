import { Link } from 'react-router-dom';
import { Github, Twitter, Linkedin, Mail } from 'lucide-react';

function Footer() {
  return (
    <footer className="bg-[#12121a] border-t border-white/10 pt-16 pb-8 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2 font-['Space_Grotesk'] font-bold text-xl mb-2">
              <div className="w-9 h-9 bg-gradient-to-br from-purple-500 to-blue-500 rounded-lg flex items-center justify-center font-extrabold text-lg">
                C
              </div>
              <span className="bg-gradient-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent">
                CodeCatalyst
              </span>
            </div>
            <p className="text-zinc-500 text-sm leading-relaxed">
              Empowering innovators through hackathons.
              Build, compete, and win together.
            </p>
            <p className="text-xs text-zinc-500 mt-1">
              Powered by <span className="text-purple-400 font-semibold">Zidio technologies</span>
            </p>
            <div className="flex gap-2 mt-2">
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 flex items-center justify-center bg-[#1a1a26] border border-white/10 rounded-lg text-zinc-400 transition-all hover:bg-[#1f1f2e] hover:border-purple-500 hover:text-purple-500 hover:-translate-y-0.5">
                <Github size={20} />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 flex items-center justify-center bg-[#1a1a26] border border-white/10 rounded-lg text-zinc-400 transition-all hover:bg-[#1f1f2e] hover:border-purple-500 hover:text-purple-500 hover:-translate-y-0.5">
                <Twitter size={20} />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 flex items-center justify-center bg-[#1a1a26] border border-white/10 rounded-lg text-zinc-400 transition-all hover:bg-[#1f1f2e] hover:border-purple-500 hover:text-purple-500 hover:-translate-y-0.5">
                <Linkedin size={20} />
              </a>
              <a href="mailto:hello@hackportal.dev" className="w-10 h-10 flex items-center justify-center bg-[#1a1a26] border border-white/10 rounded-lg text-zinc-400 transition-all hover:bg-[#1f1f2e] hover:border-purple-500 hover:text-purple-500 hover:-translate-y-0.5">
                <Mail size={20} />
              </a>
            </div>
          </div>

          {/* Platform Links */}
          <div className="flex flex-col gap-4">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-1">Platform</h4>
            <ul className="flex flex-col gap-2">
              <li><Link to="/hackathons" className="text-zinc-500 text-sm transition-colors hover:text-purple-500">Browse Hackathons</Link></li>
              <li><Link to="/about" className="text-zinc-500 text-sm transition-colors hover:text-purple-500">How It Works</Link></li>
              <li><Link to="/dashboard" className="text-zinc-500 text-sm transition-colors hover:text-purple-500">Dashboard</Link></li>
              <li><Link to="/leaderboard" className="text-zinc-500 text-sm transition-colors hover:text-purple-500">Leaderboard</Link></li>
            </ul>
          </div>

          {/* Resources */}
          <div className="flex flex-col gap-4">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-1">Resources</h4>
            <ul className="flex flex-col gap-2">
              <li><Link to="/docs" className="text-zinc-500 text-sm transition-colors hover:text-purple-500">Documentation</Link></li>
              <li><Link to="/blog" className="text-zinc-500 text-sm transition-colors hover:text-purple-500">Blog</Link></li>
              <li><Link to="/faq" className="text-zinc-500 text-sm transition-colors hover:text-purple-500">FAQ</Link></li>
              <li><Link to="/support" className="text-zinc-500 text-sm transition-colors hover:text-purple-500">Support</Link></li>
            </ul>
          </div>

          {/* Legal */}
          <div className="flex flex-col gap-4">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-1">Legal</h4>
            <ul className="flex flex-col gap-2">
              <li><Link to="/terms" className="text-zinc-500 text-sm transition-colors hover:text-purple-500">Terms of Service</Link></li>
              <li><Link to="/privacy" className="text-zinc-500 text-sm transition-colors hover:text-purple-500">Privacy Policy</Link></li>
              <li><Link to="/code-of-conduct" className="text-zinc-500 text-sm transition-colors hover:text-purple-500">Code of Conduct</Link></li>
              <li><Link to="/guidelines" className="text-zinc-500 text-sm transition-colors hover:text-purple-500">Guidelines</Link></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-2 text-zinc-500 text-sm">
          <p>&copy; {new Date().getFullYear()} CodeCatalyst by Zidio technologies. All rights reserved.</p>
          <p className="flex items-center gap-1">Made with 💜 for innovators worldwide</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
