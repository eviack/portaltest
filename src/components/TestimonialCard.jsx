import { Star, User } from 'lucide-react';

function TestimonialCard({ testimonial }) {
  const { name, role, company, quote, rating } = testimonial;

  return (
    <div className="glass rounded-2xl p-6 h-full flex flex-col">
      {/* Quote */}
      <div className="flex-1 mb-6">
        <div className="text-6xl text-purple-500/20 leading-none mb-2">"</div>
        <p className="text-zinc-300 leading-relaxed italic">
          {quote}
        </p>
      </div>

      {/* Rating */}
      {rating && (
        <div className="flex gap-1 mb-4">
          {[...Array(rating)].map((_, i) => (
            <Star key={i} size={16} className="fill-yellow-500 text-yellow-500" />
          ))}
        </div>
      )}

      {/* Author */}
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center border-2 border-white/20 flex-shrink-0">
          <User size={24} className="text-white" strokeWidth={1.5} />
        </div>
        <div>
          <h4 className="font-semibold text-white">{name}</h4>
          <p className="text-sm text-zinc-400">{role}</p>
          {company && <p className="text-xs text-zinc-500">{company}</p>}
        </div>
      </div>
    </div>
  );
}

export default TestimonialCard;
