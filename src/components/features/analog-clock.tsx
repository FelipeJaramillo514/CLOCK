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
      <div className="relative w-64 h-64">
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
    <div className="relative w-64 h-64 rounded-full bg-card border-8 border-primary/5 shadow-inner" aria-label={`Current time: ${time.toLocaleTimeString()}`}>
      <div className="absolute top-1/2 left-1/2 w-3 h-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent z-20 shadow-md border-2 border-card" />

      {clockTicks.map((tick) => (
        <div
          key={tick}
          className="absolute w-full h-full"
          style={{ transform: `rotate(${tick * 30}deg)` }}
        >
          <div className={cn(
            "absolute top-[6px] left-1/2 -translate-x-1/2 bg-muted-foreground/80",
            tick % 3 === 0 ? 'w-0.5 h-4 rounded-full' : 'w-px h-2 rounded-full'
          )} />
        </div>
      ))}

      <div
        className="absolute bottom-1/2 left-1/2 origin-bottom rounded-t-full bg-primary z-10"
        style={{ width: '4px', height: '28%', transform: `translateX(-50%) rotate(${hourHandRotation}deg)`, transition: 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)' }}
        aria-hidden="true"
      />
      <div
        className="absolute bottom-1/2 left-1/2 origin-bottom rounded-t-full bg-primary z-10"
        style={{ width: '3px', height: '40%', transform: `translateX(-50%) rotate(${minuteHandRotation}deg)`, transition: 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)' }}
        aria-hidden="true"
      />
      <div
        className="absolute bottom-1/2 left-1/2 w-0.5 origin-bottom rounded-t-full bg-accent z-10"
        style={{ height: '45%', transform: `translateX(-50%) rotate(${secondHandRotation}deg)` }}
        aria-hidden="true"
      />
    </div>
  );
};

export default AnalogClock;
