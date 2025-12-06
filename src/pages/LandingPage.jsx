import { Link } from 'react-router-dom';
import { ArrowRight, Users, Trophy, Zap, Globe, Star, Code } from 'lucide-react';
import Button from '../components/Button';
import AnimatedLogo from '../components/AnimatedLogo';
import HackathonCard from '../components/HackathonCard';
import WhyJoin from '../components/sections/WhyJoin';
import MentorsSpeakers from '../components/sections/MentorsSpeakers';
import Prizes from '../components/sections/Prizes';
import FAQ from '../components/sections/FAQ';
import Testimonials from '../components/sections/Testimonials';
import Contact from '../components/sections/Contact';
import { useState, useEffect } from 'react';
import { activeHackathons, stats } from '../data/mockData';

function LandingPage() {
  const [counter1, setCounter1] = useState(0);
  const [counter2, setCounter2] = useState(0);
  const [counter3, setCounter3] = useState(0);

  // Animated counters
  useEffect(() => {
    const duration = 2000;
    const steps = 60;
    const stepTime = duration / steps;

    const animate = (target, setter) => {
      let current = 0;
      const increment = target / steps;
      const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          setter(target);
          clearInterval(timer);
        } else {
          setter(Math.floor(current));
        }
      }, stepTime);
    };

    setTimeout(() => {
      animate(stats.totalHackathons, setCounter1);
      animate(25000, setCounter2);
      animate(5000000, setCounter3);
    }, 500);
  }, []);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section id="home" className="container mx-auto px-4 pt-24 pb-12 md:pt-32 md:pb-24">
        <div className="max-w-7xl mx-auto relative lg:grid lg:grid-cols-2 lg:gap-16 lg:items-center">
          
          {/* Animated Design - Background on Mobile, Right Side on Desktop */}
          <div className="absolute inset-0 -z-10 flex items-center justify-center translate-y-[-10%] opacity-40 lg:opacity-100 lg:relative lg:inset-auto lg:z-auto lg:translate-y-0 lg:order-2 pointer-events-none lg:pointer-events-auto overflow-hidden">
             {/* Background Gradient Effects */}
             <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-64 h-64 sm:w-96 sm:h-96 lg:w-[32rem] lg:h-[32rem] bg-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-56 h-56 sm:w-80 sm:h-80 lg:w-[28rem] lg:h-[28rem] bg-blue-500/20 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
              </div>
              
            <div className="w-[120%] max-w-none transform scale-110 sm:scale-100 lg:w-full lg:max-w-2xl">
              <AnimatedLogo 
                className="w-full h-auto"
                style={{ width: '100%', height: 'auto' }}
              />
            </div>
          </div>

          {/* Text Content - Foreground on Mobile, Left Side on Desktop */}
          <div className="relative z-10 space-y-6 md:space-y-8 text-center lg:text-left lg:order-1 pt-4 lg:pt-0">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-500/10 border border-purple-500/20 rounded-full text-purple-400 text-sm font-medium backdrop-blur-sm">
              <Zap size={16} className="animate-pulse" />
              <span className="text-xs sm:text-sm font-semibold">Welcome to the future of hackathons</span>
            </div>

            <h1 className="font-['Space_Grotesk'] font-black text-5xl sm:text-6xl md:text-7xl lg:text-7xl leading-[1.1] tracking-tight drop-shadow-2xl lg:drop-shadow-none">
              Build. Compete.{' '}
              <span className="bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 bg-clip-text text-transparent">
                Win.
              </span>
            </h1>

            <p className="text-xl sm:text-2xl text-zinc-200 lg:text-zinc-300 leading-relaxed max-w-2xl mx-auto lg:mx-0 drop-shadow-md lg:drop-shadow-none font-medium lg:font-normal">
              Join the world's most innovative hackathon platform. Collaborate with
              talented developers, build groundbreaking projects, and compete for
              amazing prizes.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
              <Link to="/hackathons">
                <Button variant="primary" size="lg" icon={<ArrowRight size={20} />} iconPosition="right" className="w-full sm:w-auto shadow-lg shadow-purple-500/20">
                  Explore Hackathons
                </Button>
              </Link>
              <a href="#contact">
                <Button variant="secondary" size="lg" className="w-full sm:w-auto backdrop-blur-md bg-white/5 border-white/20 hover:bg-white/10">
                  Contact Us
                </Button>
              </a>
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-3 gap-4 md:gap-6 pt-8 md:pt-10 border-t border-white/10 mt-8 backdrop-blur-sm lg:backdrop-blur-none bg-black/20 lg:bg-transparent rounded-2xl p-4 lg:p-0">
              <div className="text-center lg:text-left">
                <div className="font-['Space_Grotesk'] font-bold text-2xl sm:text-3xl md:text-4xl bg-gradient-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent">
                  {counter1}+
                </div>
                <div className="text-xs sm:text-sm text-zinc-400 mt-1 font-medium">Hackathons</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="font-['Space_Grotesk'] font-bold text-2xl sm:text-3xl md:text-4xl bg-gradient-to-r from-pink-500 to-orange-500 bg-clip-text text-transparent">
                  {(counter2 / 1000).toFixed(0)}K+
                </div>
                <div className="text-xs sm:text-sm text-zinc-400 mt-1 font-medium">Participants</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="font-['Space_Grotesk'] font-bold text-2xl sm:text-3xl md:text-4xl bg-gradient-to-r from-cyan-500 to-green-500 bg-clip-text text-transparent">
                  ${(counter3 / 1000000).toFixed(0)}M+
                </div>
                <div className="text-xs sm:text-sm text-zinc-400 mt-1 font-medium">In Prizes</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Global Reach Banner */}
      <section className="bg-gradient-to-r from-purple-500/10 via-pink-500/10 to-orange-500/10 border-y border-white/10 py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16 text-center">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full flex items-center justify-center">
                <Globe size={24} className="text-white" />
              </div>
              <div className="text-left">
                <div className="font-['Space_Grotesk'] font-bold text-2xl text-white">50+</div>
                <div className="text-sm text-zinc-400">Countries</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-orange-500 rounded-full flex items-center justify-center">
                <Users size={24} className="text-white" />
              </div>
              <div className="text-left">
                <div className="font-['Space_Grotesk'] font-bold text-2xl text-white">Global</div>
                <div className="text-sm text-zinc-400">Community</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-green-500 rounded-full flex items-center justify-center">
                <Star size={24} className="text-white" />
              </div>
              <div className="text-left">
                <div className="font-['Space_Grotesk'] font-bold text-2xl text-white">24/7</div>
                <div className="text-sm text-zinc-400">Support</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Join Section */}
      <WhyJoin />

      {/* Previous Hackathons Showcase */}
      <section id="hackathons" className="container mx-auto px-4 py-20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-['Space_Grotesk'] font-bold text-4xl md:text-5xl mb-6">
              Featured <span className="bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">Hackathons</span>
            </h2>
            <p className="text-xl text-zinc-400 max-w-3xl mx-auto">
              Join thousands of innovators who've built amazing projects through our platform
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {activeHackathons.slice(0, 4).map((hackathon) => (
              <HackathonCard key={hackathon.id} hackathon={hackathon} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/hackathons">
              <Button variant="outline" size="lg" icon={<ArrowRight size={20} />} iconPosition="right">
                View All Hackathons
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Mentors & Speakers Section */}
      <MentorsSpeakers />

      {/* Prizes Section */}
      <Prizes />

      {/* Testimonials Section */}
      <Testimonials />

      {/* FAQ Section */}
      <FAQ />

      {/* Contact Section */}
      <Contact />

      {/* Company/Zidio Banner */}
      <section className="container mx-auto px-4 py-16">
        <div className="max-w-5xl mx-auto glass rounded-3xl p-12 text-center">
          <div className="mb-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-500/10 border border-purple-500/20 rounded-full text-purple-400 text-sm font-medium mb-8">
              <Star size={16} />
              <span>Powered by Innovation</span>
            </div>
          </div>
          <h2 className="font-['Space_Grotesk'] font-bold text-4xl md:text-5xl mb-6">
            Built by{' '}
            <span className="bg-gradient-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent">
              Zidio technologies
            </span>
          </h2>
          <p className="text-xl text-zinc-300 mb-8 max-w-3xl mx-auto leading-relaxed">
            A global technology company dedicated to empowering developers and fostering innovation
            through cutting-edge platforms and tools.
          </p>
          <div className="flex items-center justify-center gap-4 text-sm text-zinc-500">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span>Trusted by 50+ countries</span>
            </div>
            <div className="w-1 h-1 bg-zinc-600 rounded-full"></div>
            <div>25,000+ users worldwide</div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto glass rounded-3xl p-12 md:p-16 text-center bg-gradient-to-br from-purple-500/10 to-blue-500/10 border-purple-500/20">
          <h2 className="font-['Space_Grotesk'] font-bold text-4xl md:text-5xl mb-6">
            Ready to Start Building?
          </h2>
          <p className="text-xl text-zinc-300 mb-8 max-w-2xl mx-auto">
            Join thousands of innovators. Your next breakthrough project starts here.
          </p>
          <Link to="/hackathons">
            <Button variant="primary" size="lg" icon={<ArrowRight size={20} />} iconPosition="right" className="text-lg">
              Explore Hackathons Now
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}

export default LandingPage;
