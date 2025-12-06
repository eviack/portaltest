import { Lightbulb, TrendingUp, Users, Trophy } from 'lucide-react';

function WhyJoin() {
  const benefits = [
    {
      icon: <Lightbulb size={28} />,
      title: 'Innovation',
      description: 'Build cutting-edge projects and push the boundaries of technology with access to latest tools and mentorship.',
      color: 'from-purple-500 to-blue-500'
    },
    {
      icon: <TrendingUp size={28} />,
      title: 'Growth',
      description: 'Level up your skills through hands-on experience, workshops, and feedback from industry experts.',
      color: 'from-pink-500 to-orange-500'
    },
    {
      icon: <Users size={28} />,
      title: 'Network',
      description: 'Connect with talented developers, designers, and innovators from around the world. Build lasting relationships.',
      color: 'from-cyan-500 to-green-500'
    },
    {
      icon: <Trophy size={28} />,
      title: 'Prizes',
      description: 'Compete for substantial cash prizes, job opportunities, and recognition from top tech companies.',
      color: 'from-yellow-500 to-red-500'
    }
  ];

  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="font-['Space_Grotesk'] font-bold text-4xl md:text-5xl mb-6">
              Why Join <span className="bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">CodeCatalyst</span>
            </h2>
            <p className="text-xl text-zinc-400 max-w-3xl mx-auto">
              Join thousands of innovators building the future through hackathons
            </p>
          </div>

          {/* Benefits Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="glass rounded-2xl p-8 hover:-translate-y-2 transition-all duration-300 group"
              >
                <div className={`
                  w-14 h-14 bg-gradient-to-br ${benefit.color} rounded-xl
                  flex items-center justify-center mb-6
                  group-hover:scale-110 transition-transform
                `}>
                  <div className="text-white">
                    {benefit.icon}
                  </div>
                </div>
                <h3 className="font-['Space_Grotesk'] font-bold text-2xl mb-4">
                  {benefit.title}
                </h3>
                <p className="text-zinc-400 leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default WhyJoin;
