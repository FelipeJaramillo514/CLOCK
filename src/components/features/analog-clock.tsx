"use client";

import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { Skeleton } from '@/components/ui/skeleton';

const AnalogClock = () => {
  const [time, setTime] = useState<Date | null>(null);

  useEffect(() => {
    const updateClock = () => setTime(new Date());
    updateClock(); // Initial set
    const timerId = setInterval(updateClock, 1000);
    return () => clearInterval(timerId);
  }, []);

  if (!time) {
    return (
      <div className="relative w-72 h-72">
        <Skeleton className="w-full h-full rounded-full" />
      </div>
    );
  }

  const seconds = time.getSeconds();
  const minutes = time.getMinutes();
  const hours = time.getHours();

  const secondHandRotation = seconds * 6;
  const minuteHandRotation = minutes * 6 + seconds * 0.1;
  const hourHandRotation = (hours % 12) * 30 + minutes * 0.5;

  const clockTicks = Array.from({ length: 12 }, (_, i) => i + 1);

  return (
    <div className="relative w-72 h-72 rounded-full bg-secondary/20 border-4 border-primary/20 shadow-lg shadow-primary/20" aria-label={`Hora actual: ${time.toLocaleTimeString()}`}>
      <div className="absolute top-0 left-0 w-full h-full rounded-full shadow-[inset_0_0_20px_hsl(var(--primary)/0.4)]"></div>
      <div className="absolute top-1/2 left-1/2 w-4 h-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary z-20 shadow-md border-2 border-background" />

      {clockTicks.map((tick) => (
        <div
          key={tick}
          className="absolute w-full h-full"
          style={{ transform: `rotate(${tick * 30}deg)` }}
        >
          <div className={cn(
            "absolute top-[6px] left-1/2 -translate-x-1/2",
            tick % 3 === 0 ? 'w-1 h-5 rounded-full bg-primary' : 'w-0.5 h-3 rounded-full bg-primary/50'
          )} />
        </div>
      ))}

      {/* Hour Hand */}
      <div className="absolute top-1/2 left-1/2 origin-center z-10" style={{ transform: `rotate(${hourHandRotation - 90}deg)`}}>
        <div className="w-16 h-1 bg-foreground rounded-l-full" style={{ boxShadow: '0 0 5px hsl(var(--foreground))' }} />
      </div>

      {/* Minute Hand */}
      <div className="absolute top-1/2 left-1/2 origin-center z-10" style={{ transform: `rotate(${minuteHandRotation - 90}deg)` }}>
        <div className="w-24 h-0.5 bg-foreground rounded-l-full" />
      </div>
      
      {/* Second Hand */}
      <div className="absolute top-1/2 left-1/2 origin-center z-10" style={{ transform: `rotate(${secondHandRotation - 90}deg)` }}>
        <div className="w-28 h-0.5 bg-accent rounded-l-full" style={{ boxShadow: '0 0 8px hsl(var(--accent))' }} />
      </div>
    </div>
  );
};

export default AnalogClock;
