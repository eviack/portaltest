import PrizeCard from '../PrizeCard';
import { prizes, specialPrizes, totalPrizePool } from '../../data/prizes';

function Prizes() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-yellow-500/10 border border-yellow-500/20 rounded-full text-yellow-400 text-sm font-medium mb-6">
              <span>💰</span>
              <span>Total Prize Pool: {totalPrizePool}</span>
            </div>
            <h2 className="font-['Space_Grotesk'] font-bold text-4xl md:text-5xl mb-6">
              Prizes & <span className="bg-gradient-to-r from-yellow-500 to-orange-500 bg-clip-text text-transparent">Recognition</span>
            </h2>
            <p className="text-xl text-zinc-400 max-w-3xl mx-auto">
              Compete for substantial rewards and recognition from top tech companies
            </p>
          </div>

          {/* Main Prizes */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {prizes.map((prize) => (
              <PrizeCard 
                key={prize.id} 
                prize={prize} 
                featured={prize.rank === 1}
              />
            ))}
          </div>

          {/* Special Prizes */}
          <div>
            <h3 className="font-['Space_Grotesk'] font-bold text-3xl text-center mb-8">
              Special Category Prizes
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {specialPrizes.map((prize) => (
                <div
                  key={prize.id}
                  className="glass rounded-2xl p-6 text-center hover:-translate-y-2 transition-all duration-300"
                >
                  <div className="text-4xl mb-3">{prize.icon}</div>
                  <h4 className="font-bold text-lg mb-2">{prize.title}</h4>
                  <div className="text-2xl font-black bg-gradient-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent mb-2">
                    {prize.amount}
                  </div>
                  <p className="text-sm text-zinc-500">Sponsored by {prize.sponsor}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Prizes;
