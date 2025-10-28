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
      <div className="relative w-full h-full max-w-xs max-h-xs aspect-square">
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

  const clockTicks = Array.from({ length: 60 }, (_, i) => i);

  return (
    <div className="relative w-full h-full max-w-xs max-h-xs aspect-square" aria-label={`Hora actual: ${time.toLocaleTimeString()}`}>
      {/* Base del reloj y bisel */}
      <div className="w-full h-full rounded-full bg-secondary/20 border-2 border-primary/10 shadow-[inset_0_0_30px_hsl(var(--background)),_0_0_20px_hsl(var(--primary)/0.2)]">
        {/* Reflejo de cristal */}
        <div className="absolute top-0 left-0 w-full h-full rounded-full overflow-hidden">
          <div className="absolute top-[-50%] left-[-10%] w-[120%] h-[120%] bg-gradient-to-br from-white/5 via-transparent to-transparent -rotate-45"></div>
        </div>
      </div>

      {/* Ticks del reloj */}
      <div className="absolute inset-0">
        {clockTicks.map((tick) => (
          <div
            key={`tick-${tick}`}
            className="absolute w-full h-full"
            style={{ transform: `rotate(${tick * 6}deg)` }}
          >
            <div className={cn(
              "absolute top-[3px] left-1/2 -translate-x-1/2 bg-primary/70",
              tick % 15 === 0 ? 'w-[3px] h-6 rounded-full' : 
              tick % 5 === 0 ? 'w-1 h-4 rounded-full' : 'w-0.5 h-2 rounded-full opacity-50'
            )} />
          </div>
        ))}
      </div>

      {/* Centro del reloj */}
      <div className="absolute top-1/2 left-1/2 w-5 h-5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-background z-20 border-2 border-primary shadow-md"></div>
      <div className="absolute top-1/2 left-1/2 w-2 h-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent z-20 shadow-[0_0_8px_hsl(var(--accent))]"></div>

      {/* Manecillas */}
      {/* Horas */}
      <div className="absolute top-0 left-0 w-full h-full flex justify-center items-center z-10">
        <div className="w-1 h-1/2 origin-bottom" style={{ transform: `rotate(${hourHandRotation}deg)`}}>
          <div className="w-full h-[60%] bg-foreground rounded-t-full shadow-[0_0_10px_hsl(var(--foreground)/0.7)]" />
        </div>
      </div>

      {/* Minutos */}
      <div className="absolute top-0 left-0 w-full h-full flex justify-center items-center z-10">
        <div className="w-0.5 h-1/2 origin-bottom" style={{ transform: `rotate(${minuteHandRotation}deg)` }}>
          <div className="w-full h-[85%] bg-foreground rounded-t-full shadow-[0_0_8px_hsl(var(--foreground)/0.5)]" />
        </div>
      </div>
      
      {/* Segundos */}
      <div className="absolute top-0 left-0 w-full h-full flex justify-center items-center z-[11]">
        <div className="w-0.5 h-1/2 origin-bottom" style={{ transform: `rotate(${secondHandRotation}deg)` }}>
            <div className="absolute bottom-[90%] left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-accent"></div>
            <div className="w-full h-full bg-accent rounded-t-full shadow-[0_0_10px_hsl(var(--accent))]"></div>
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2 h-10 bg-accent rounded-b-full blur-sm opacity-50"></div>
        </div>
      </div>
    </div>
  );
};

export default AnalogClock;
