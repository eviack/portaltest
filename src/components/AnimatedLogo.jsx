import { useEffect, useRef } from 'react';

function AnimatedLogo() {
  const pathRef = useRef(null);

  useEffect(() => {
    if (pathRef.current) {
      const length = pathRef.current.getTotalLength();
      pathRef.current.style.strokeDasharray = length;
      pathRef.current.style.strokeDashoffset = length;
    }
  }, []);

  return (
    <svg 
      viewBox="0 0 400 400" 
      className="w-full h-full"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Animated Circles */}
      <circle 
        cx="300" 
        cy="300" 
        r="225" 
        fill="none" 
        stroke="url(#gradient1)" 
        strokeWidth="3" 
        opacity="0.3"
        className="animate-pulse"
      />
      <circle 
        cx="300" 
        cy="300" 
        r="180" 
        fill="none" 
        stroke="url(#gradient2)" 
        strokeWidth="3" 
        opacity="0.4"
        style={{ animation: 'pulse 3s ease-in-out infinite 0.5s' }}
      />
      <circle 
        cx="300" 
        cy="300" 
        r="135" 
        fill="none" 
        stroke="url(#gradient3)" 
        strokeWidth="3" 
        opacity="0.5"
        style={{ animation: 'pulse 3s ease-in-out infinite 1s' }}
      />

      {/* Animated Path - Sketched Look */}
      <path
        ref={pathRef}
        d="M 150 375 Q 225 150 300 225 T 450 375 Q 420 450 300 420 T 150 375"
        fill="none"
        stroke="url(#gradient4)"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="animate-draw"
        style={{ 
          animation: 'draw 3s ease forwards',
          filter: 'drop-shadow(0 0 10px rgba(139, 92, 246, 0.5))'
        }}
      />

      {/* Floating Dots */}
      <circle cx="225" cy="225" r="12" fill="#8b5cf6" className="animate-float" />
      <circle cx="375" cy="225" r="9" fill="#3b82f6" style={{ animation: 'float 4s ease-in-out infinite 1s' }} />
      <circle cx="300" cy="375" r="15" fill="#ec4899" style={{ animation: 'float 3.5s ease-in-out infinite 0.5s' }} />
      <circle cx="180" cy="330" r="10" fill="#06b6d4" style={{ animation: 'float 4.5s ease-in-out infinite 1.5s' }} />
      <circle cx="420" cy="330" r="13" fill="#f97316" style={{ animation: 'float 3.8s ease-in-out infinite 0.8s' }} />

      {/* Gradients */}
      <defs>
        <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#8b5cf6" />
          <stop offset="100%" stopColor="#3b82f6" />
        </linearGradient>
        <linearGradient id="gradient2" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ec4899" />
          <stop offset="100%" stopColor="#f97316" />
        </linearGradient>
        <linearGradient id="gradient3" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#06b6d4" />
          <stop offset="100%" stopColor="#10b981" />
        </linearGradient>
        <linearGradient id="gradient4" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#8b5cf6" />
          <stop offset="50%" stopColor="#ec4899" />
          <stop offset="100%" stopColor="#f97316" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export default AnimatedLogo;
