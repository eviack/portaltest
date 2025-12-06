import TestimonialCard from '../TestimonialCard';
import { testimonials } from '../../data/testimonials';
import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const testimonialsPerPage = 3;

  const nextSlide = () => {
    setCurrentIndex((prev) => 
      prev + testimonialsPerPage >= testimonials.length ? 0 : prev + testimonialsPerPage
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => 
      prev === 0 ? Math.max(0, testimonials.length - testimonialsPerPage) : prev - testimonialsPerPage
    );
  };

  const visibleTestimonials = testimonials.slice(currentIndex, currentIndex + testimonialsPerPage);

  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="font-['Space_Grotesk'] font-bold text-4xl md:text-5xl mb-6">
              Success <span className="bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">Stories</span>
            </h2>
            <p className="text-xl text-zinc-400 max-w-3xl mx-auto">
              Hear from winners, participants, and partners who've experienced CodeCatalyst
            </p>
          </div>

          {/* Testimonials Carousel */}
          <div className="relative">
            <div className="grid md:grid-cols-3 gap-8 mb-8">
              {visibleTestimonials.map((testimonial) => (
                <TestimonialCard key={testimonial.id} testimonial={testimonial} />
              ))}
            </div>

            {/* Navigation Arrows */}
            {testimonials.length > testimonialsPerPage && (
              <div className="flex justify-center gap-4">
                <button
                  onClick={prevSlide}
                  className="w-12 h-12 glass rounded-full flex items-center justify-center hover:bg-purple-500/20 transition-all"
                  aria-label="Previous testimonials"
                >
                  <ChevronLeft size={24} />
                </button>
                <button
                  onClick={nextSlide}
                  className="w-12 h-12 glass rounded-full flex items-center justify-center hover:bg-purple-500/20 transition-all"
                  aria-label="Next testimonials"
                >
                  <ChevronRight size={24} />
                </button>
              </div>
            )}

            {/* Dots Indicator */}
            <div className="flex justify-center gap-2 mt-6">
              {Array.from({ length: Math.ceil(testimonials.length / testimonialsPerPage) }).map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index * testimonialsPerPage)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    Math.floor(currentIndex / testimonialsPerPage) === index
                      ? 'w-8 bg-purple-500'
                      : 'bg-white/20 hover:bg-white/40'
                  }`}
                  aria-label={`Go to testimonial set ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
