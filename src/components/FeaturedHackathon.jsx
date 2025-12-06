import Badge from './Badge';
import Button from './Button';
import { Link } from 'react-router-dom';

function FeaturedHackathon({ hackathon }) {
  const { id, title, description, image, theme, status, prize } = hackathon;

  return (
    <div className="relative glass rounded-3xl overflow-hidden group hover:border-purple-500/50 transition-all duration-300">
      <div className="grid md:grid-cols-2 gap-6 p-8">
        {/* Image/Graphic */}
        <div className="relative">
          {image ? (
            <img src={image} alt={title} className="w-full h-full object-cover rounded-2xl" />
          ) : (
            <div className="w-full h-64 md:h-full bg-gradient-to-br from-purple-600 via-pink-500 to-orange-500 rounded-2xl flex items-center justify-center relative overflow-hidden">
              <div className="absolute inset-0 opacity-20">
                <div className="absolute top-10 left-10 w-32 h-32 bg-white rounded-full blur-3xl"></div>
                <div className="absolute bottom-10 right-10 w-40 h-40 bg-yellow-300 rounded-full blur-3xl"></div>
              </div>
              <div className="relative z-10 text-center">
                <h3 className="font-['Space_Grotesk'] font-black text-4xl md:text-5xl text-white mb-2">{title.split(' ')[0]}</h3>
                {prize && <p className="text-2xl font-bold text-white/90">{prize}</p>}
              </div>
            </div>
          )}
          <Badge variant="featured" className="absolute top-4 left-4">
            FEATURED
          </Badge>
        </div>

        {/* Content */}
        <div className="flex flex-col justify-center gap-4">
          <div>
            <Link to={`/hackathons/${id}`} className="font-['Space_Grotesk'] font-bold text-3xl md:text-4xl text-white hover:text-purple-400 transition-colors">
              {title}
            </Link>
            {theme && <Badge variant="theme" className="mt-3">{theme}</Badge>}
          </div>

          <p className="text-zinc-300 leading-relaxed">
            {description || 'Join this exciting hackathon and showcase your skills. Collaborate with talented developers, designers, and innovators from around the world.'}
          </p>

          <div className="flex flex-wrap gap-2 items-center">
            <Badge variant={status?.toLowerCase() || 'online'}>
              {status || 'ONLINE'}
            </Badge>
            <Badge variant="ended">ENDED</Badge>
          </div>

          <Button variant="primary" size="lg" className="w-full md:w-auto">
            See Projects
          </Button>
        </div>
      </div>
    </div>
  );
}

export default FeaturedHackathon;
