import { Check } from 'lucide-react';

function PrizeCard({ prize, featured = false }) {
  const { rank, title, amount, icon, color, perks } = prize;

  return (
    <div className={`
      glass rounded-3xl p-8 hover:-translate-y-2 transition-all duration-300
      ${featured ? 'border-2 border-purple-500/50 scale-105' : ''}
    `}>
      {/* Icon/Rank */}
      <div className="text-center mb-6">
        <div className={`
          inline-flex items-center justify-center w-20 h-20 rounded-full
          bg-gradient-to-br ${color} mb-4
        `}>
          <span className="text-4xl">{icon}</span>
        </div>
        <h3 className="font-['Space_Grotesk'] font-bold text-2xl mb-2">{title}</h3>
        <div className={`
          text-4xl font-black bg-gradient-to-r ${color} bg-clip-text text-transparent
        `}>
          {amount}
        </div>
      </div>

      {/* Perks */}
      {perks && perks.length > 0 && (
        <div className="space-y-3">
          {perks.map((perk, index) => (
            <div key={index} className="flex items-start gap-3">
              <div className="w-5 h-5 bg-green-500/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                <Check size={12} className="text-green-500" />
              </div>
              <p className="text-zinc-300 text-sm leading-relaxed">{perk}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default PrizeCard;
