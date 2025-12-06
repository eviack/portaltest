import { useState } from 'react';
import FeaturedHackathon from './FeaturedHackathon';
import { ChevronLeft, ChevronRight } from 'lucide-react';

function HackathonCarousel({ hackathons }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const goToPrevious = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? hackathons.length - 1 : prevIndex - 1
    );
  };

  const goToNext = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === hackathons.length - 1 ? 0 : prevIndex + 1
    );
  };

  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

  if (!hackathons || hackathons.length === 0) return null;

  return (
    <div className="relative">
      {/* Carousel Content */}
      <div className="relative overflow-hidden">
        <div 
          className="flex transition-transform duration-500 ease-out"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          {hackathons.map((hackathon, index) => (
            <div key={index} className="min-w-full">
              <FeaturedHackathon hackathon={hackathon} />
            </div>
          ))}
        </div>
      </div>

      {/* Navigation Arrows */}
      {hackathons.length > 1 && (
        <>
          <button
            onClick={goToPrevious}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center bg-[#0a0a0f]/80 backdrop-blur-xl border border-white/10 rounded-full text-white hover:border-purple-500 hover:text-purple-500 transition-all z-10"
          >
            <ChevronLeft size={24} />
          </button>
          <button
            onClick={goToNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center bg-[#0a0a0f]/80 backdrop-blur-xl border border-white/10 rounded-full text-white hover:border-purple-500 hover:text-purple-500 transition-all z-10"
          >
            <ChevronRight size={24} />
          </button>
        </>
      )}

      {/* Dots Indicator */}
      {hackathons.length > 1 && (
        <div className="flex justify-center gap-2 mt-6">
          {hackathons.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === currentIndex 
                  ? 'w-8 bg-purple-500' 
                  : 'w-2 bg-zinc-600 hover:bg-zinc-500'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default HackathonCarousel;
