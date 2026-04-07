import React from 'react';

export default function HeroBackground() {
  return (
    <div className="fixed inset-0 w-full h-full z-0 pointer-events-none">
      <div 
        className="absolute inset-0 w-full h-full"
        style={{
          backgroundImage: 'url(/gradiente_home.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      />
    </div>
  );
}
