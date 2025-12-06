import { Lightbulb, Users, Trophy, ArrowRight } from 'lucide-react';
import Button from '../components/Button';
import { Link } from 'react-router-dom';

function AboutPage() {
  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto">
        {/* Hero */}
        <div className="text-center mb-20">
          <h1 className="font-['Space_Grotesk'] font-black text-5xl md:text-6xl mb-6">
            About <span className="bg-gradient-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent">CodeCatalyst</span>
          </h1>
          <p className="text-xl text-zinc-400 max-w-3xl mx-auto leading-relaxed">
            We're on a mission to democratize innovation by connecting talented developers, 
            designers, and creators through world-class hackathons.
          </p>
        </div>

        {/* How It Works */}
        <div className="mb-20">
          <h2 className="font-['Space_Grotesk'] font-bold text-4xl text-center mb-12">
            How It Works
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="glass rounded-2xl p-8 text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-blue-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <span className="font-['Space_Grotesk'] font-black text-3xl text-white">1</span>
              </div>
              <h3 className="font-['Space_Grotesk'] font-bold text-2xl mb-4">Browse & Register</h3>
              <p className="text-zinc-400 leading-relaxed">
                Explore hundreds of hackathons across different themes and skill levels. 
                Find the perfect match for your interests and register with just a few clicks.
              </p>
            </div>

            <div className="glass rounded-2xl p-8 text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-pink-500 to-orange-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <span className="font-['Space_Grotesk'] font-black text-3xl text-white">2</span>
              </div>
              <h3 className="font-['Space_Grotesk'] font-bold text-2xl mb-4">Build & Collaborate</h3>
              <p className="text-zinc-400 leading-relaxed">
                Form teams, brainstorm ideas, and bring your vision to life. 
                Access mentors, resources, and support throughout the event.
              </p>
            </div>

            <div className="glass rounded-2xl p-8 text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-green-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <span className="font-['Space_Grotesk'] font-black text-3xl text-white">3</span>
              </div>
              <h3 className="font-['Space_Grotesk'] font-bold text-2xl mb-4">Submit & Win</h3>
              <p className="text-zinc-400 leading-relaxed">
                Submit your project, present to judges, and compete for amazing prizes. 
                Gain recognition and opportunities regardless of the outcome.
              </p>
            </div>
          </div>
        </div>

        {/* Mission */}
        <div className="glass rounded-3xl p-12 md:p-16 mb-20">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-['Space_Grotesk'] font-bold text-4xl mb-6">Our Mission</h2>
              <p className="text-zinc-300 leading-relaxed mb-4">
                We believe that everyone should have the opportunity to turn their ideas into reality. 
                CodeCatalyst provides a platform where innovation thrives and creativity knows no bounds.
              </p>
              <p className="text-zinc-300 leading-relaxed mb-4">
                Whether you're a student learning to code or an experienced developer looking for a challenge, 
                our hackathons are designed to help you grow, learn, and succeed.
              </p>
              <p className="text-zinc-300 leading-relaxed">
                Join our community of 25,000+ innovators and be part of the future of technology.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="glass rounded-xl p-6 text-center">
                <div className="font-['Space_Grotesk'] font-bold text-4xl text-purple-500 mb-2">150+</div>
                <div className="text-sm text-zinc-400">Hackathons Hosted</div>
              </div>
              <div className="glass rounded-xl p-6 text-center">
                <div className="font-['Space_Grotesk'] font-bold text-4xl text-blue-500 mb-2">25K+</div>
                <div className="text-sm text-zinc-400">Participants</div>
              </div>
              <div className="glass rounded-xl p-6 text-center">
                <div className="font-['Space_Grotesk'] font-bold text-4xl text-pink-500 mb-2">$5M+</div>
                <div className="text-sm text-zinc-400">In Prizes</div>
              </div>
              <div className="glass rounded-xl p-6 text-center">
                <div className="font-['Space_Grotesk'] font-bold text-4xl text-orange-500 mb-2">50+</div>
                <div className="text-sm text-zinc-400">Countries</div>
              </div>
            </div>
          </div>
        </div>

        {/* Why Choose Us */}
        <div className="mb-20">
          <h2 className="font-['Space_Grotesk'] font-bold text-4xl text-center mb-12">
            Why Choose CodeCatalyst
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="flex gap-4">
              <div className="w-12 h-12 bg-purple-500/20 rounded-lg flex items-center justify-center text-purple-500 flex-shrink-0">
                <Lightbulb size={24} />
              </div>
              <div>
                <h3 className="font-bold text-xl mb-2">Innovation First</h3>
                <p className="text-zinc-400 leading-relaxed">
                  We prioritize creativity and out-of-the-box thinking. Every idea is valued and encouraged.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center text-blue-500 flex-shrink-0">
                <Users size={24} />
              </div>
              <div>
                <h3 className="font-bold text-xl mb-2">Community Driven</h3>
                <p className="text-zinc-400 leading-relaxed">
                  Connect with like-minded individuals and build lasting relationships with fellow innovators.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-12 h-12 bg-pink-500/20 rounded-lg flex items-center justify-center text-pink-500 flex-shrink-0">
                <Trophy size={24} />
              </div>
              <div>
                <h3 className="font-bold text-xl mb-2">Real Rewards</h3>
                <p className="text-zinc-400 leading-relaxed">
                  Compete for substantial prizes, mentorship opportunities, and career-defining connections.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center glass rounded-3xl p-12">
          <h2 className="font-['Space_Grotesk'] font-bold text-4xl mb-6">
            Ready to Start Your Journey?
          </h2>
          <p className="text-zinc-400 text-lg mb-8 max-w-2xl mx-auto">
            Join thousands of innovators building the future. Your next big idea starts here.
          </p>
          <Link to="/hackathons">
            <Button variant="primary" size="lg" icon={<ArrowRight size={20} />} iconPosition="right">
              Explore Hackathons
            </Button>
          </Link>
        </div>
        </div>
      </div>
    </div>
  );
}

export default AboutPage;
