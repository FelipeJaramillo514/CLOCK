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
  const hourNumbers = Array.from({ length: 12 }, (_, i) => i + 1);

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
              tick % 15 === 0 ? 'w-0.5 h-6 rounded-full' : 
              tick % 5 === 0 ? 'w-0.5 h-4 rounded-full' : 'w-px h-2 rounded-full opacity-50'
            )} />
          </div>
        ))}
      </div>
      
      {/* Numeros del reloj */}
      <div className="absolute inset-0">
        {hourNumbers.map((hour) => {
            const angle = (hour * 30) - 90; // -90 para empezar desde la parte superior
            const x = 50 + 40 * Math.cos(angle * Math.PI / 180);
            const y = 50 + 40 * Math.sin(angle * Math.PI / 180);
          return (
            <div
              key={`hour-${hour}`}
              className="absolute text-primary font-headline text-xl"
              style={{ 
                  top: `${y}%`, 
                  left: `${x}%`,
                  transform: 'translate(-50%, -50%)',
                  textShadow: '0 0 5px hsl(var(--primary)/0.7)'
              }}
            >
              {hour}
            </div>
          )
        })}
      </div>
      
      {/* Manecillas */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full">
        {/* Horas */}
        <div className="absolute inset-0 flex justify-center items-center z-10" style={{ transform: `rotate(${hourHandRotation}deg)` }}>
          <div className="w-1 h-1/2">
            <div className="w-full h-[60%] bg-foreground rounded-t-full shadow-[0_0_10px_hsl(var(--foreground)/0.7)]" style={{ transform: 'translateY(-100%)' }} />
          </div>
        </div>

        {/* Minutos */}
        <div className="absolute inset-0 flex justify-center items-center z-10" style={{ transform: `rotate(${minuteHandRotation}deg)` }}>
          <div className="w-0.5 h-1/2">
            <div className="w-full h-[85%] bg-foreground rounded-t-full shadow-[0_0_8px_hsl(var(--foreground)/0.5)]" style={{ transform: 'translateY(-100%)' }} />
          </div>
        </div>
        
        {/* Segundos */}
        <div className="absolute inset-0 flex justify-center items-center z-[11]" style={{ transform: `rotate(${secondHandRotation}deg)` }}>
          <div className="w-0.5 h-1/2 origin-bottom">
              <div className="w-full h-full bg-accent rounded-t-full shadow-[0_0_10px_hsl(var(--accent))]" style={{ transform: 'translateY(-100%)' }} />
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-accent"></div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 w-2 h-10 bg-accent rounded-b-full blur-sm opacity-50" style={{ transform: 'translateY(-20%)' }}></div>
          </div>
        </div>
      </div>

      {/* Centro del reloj */}
      <div className="absolute top-1/2 left-1/2 w-5 h-5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-background z-20 border-2 border-primary shadow-md"></div>
      <div className="absolute top-1/2 left-1/2 w-2 h-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent z-20 shadow-[0_0_8px_hsl(var(--accent))]"></div>
    </div>
  );
};

export default AnalogClock;
