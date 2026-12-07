'use client';

import { useState, useEffect } from 'react';
import { useIsMobile } from '@/hooks/use-mobile';
import { cn } from '@/lib/utils';

export function MouseGradientGlow() {
  const [position, setPosition] = useState({ x: -200, y: -200 });
  const isMobile = useIsMobile();

  useEffect(() => {
    if (isMobile) {
      setPosition({ x: -200, y: -200 }); // Hide it off-screen on mobile
      return;
    };

    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [isMobile]);

  return (
    <div
      className={cn(
        "pointer-events-none fixed inset-0 z-30 transition duration-300",
        isMobile ? "opacity-0" : "opacity-100",
        "mouse-glow"
        )}
      style={{
        '--x': `${position.x}px`,
        '--y': `${position.y}px`,
      } as React.CSSProperties}
    />
  );
}
