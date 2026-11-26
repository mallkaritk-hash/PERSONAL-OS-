import React, { useEffect, useState } from 'react';

export const AmbientBackground: React.FC = () => {
  const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 });
  const [smoothPos, setSmoothPos] = useState({ x: 0.5, y: 0.5 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({
        x: e.clientX / window.innerWidth,
        y: e.clientY / window.innerHeight,
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Smooth interpolation for cursor light
  useEffect(() => {
    let animId: number;
    const loop = () => {
      setSmoothPos((prev) => ({
        x: prev.x + (mousePos.x - prev.x) * 0.05,
        y: prev.y + (mousePos.y - prev.y) * 0.05,
      }));
      animId = requestAnimationFrame(loop);
    };
    animId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animId);
  }, [mousePos]);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0 bg-[#F8FAFC]">
      {/* Morphing ambient gradient orbs */}
      <div 
        className="absolute -top-[15%] -left-[10%] w-[550px] h-[550px] rounded-full blur-[90px] opacity-45 animate-morph"
        style={{
          background: 'radial-gradient(circle, rgba(238, 242, 255, 0.95) 0%, rgba(199, 210, 254, 0.6) 50%, rgba(248, 250, 252, 0) 100%)',
        }}
      />
      <div 
        className="absolute top-[35%] -right-[15%] w-[600px] h-[600px] rounded-full blur-[100px] opacity-40 animate-morph"
        style={{
          animationDelay: '-6s',
          background: 'radial-gradient(circle, rgba(243, 232, 255, 0.8) 0%, rgba(254, 226, 226, 0.5) 50%, rgba(248, 250, 252, 0) 100%)',
        }}
      />
      <div 
        className="absolute -bottom-[20%] left-[20%] w-[650px] h-[650px] rounded-full blur-[110px] opacity-35 animate-morph"
        style={{
          animationDelay: '-12s',
          background: 'radial-gradient(circle, rgba(224, 242, 254, 0.85) 0%, rgba(209, 250, 229, 0.5) 50%, rgba(248, 250, 252, 0) 100%)',
        }}
      />

      {/* Dynamic cursor lighting */}
      <div 
        className="absolute w-[450px] h-[450px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[80px] opacity-30 transition-opacity duration-700"
        style={{
          left: `${smoothPos.x * 100}%`,
          top: `${smoothPos.y * 100}%`,
          background: 'radial-gradient(circle, rgba(165, 180, 252, 0.5) 0%, rgba(255, 255, 255, 0) 70%)',
        }}
      />

      {/* Floating subtle particles representing time passing */}
      <div className="absolute inset-0 opacity-40">
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-indigo-300/40 blur-[1px] animate-float"
            style={{
              width: `${(i % 3) + 2}px`,
              height: `${(i % 3) + 2}px`,
              left: `${(i * 19) % 96}%`,
              top: `${(i * 27) % 94}%`,
              animationDelay: `${i * 0.7}s`,
              animationDuration: `${6 + (i % 5)}s`,
            }}
          />
        ))}
      </div>
    </div>
  );
};
