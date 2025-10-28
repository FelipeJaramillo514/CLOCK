"use client";

import { useState, useRef, useEffect, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { CardContent, CardFooter } from '@/components/ui/card';
import { Play, Square, RotateCcw } from 'lucide-react';

const formatTime = (time: number) => {
  const milliseconds = Math.floor((time % 1000) / 10);
  const seconds = Math.floor((time / 1000) % 60);
  const minutes = Math.floor((time / (1000 * 60)) % 60);

  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}.${String(milliseconds).padStart(2, '0')}`;
};

const Stopwatch = () => {
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const startTimeRef = useRef(0);

  useEffect(() => {
    if (isRunning) {
      startTimeRef.current = Date.now() - time;
      intervalRef.current = setInterval(() => {
        setTime(Date.now() - startTimeRef.current);
      }, 10);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    }
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isRunning, time]);

  const handleStartStop = useCallback(() => {
    setIsRunning(!isRunning);
  }, [isRunning]);

  const handleReset = useCallback(() => {
    setIsRunning(false);
    setTime(0);
  }, []);

  return (
    <>
      <CardContent className="p-8 flex items-center justify-center min-h-[256px]">
        <div className="font-mono text-6xl sm:text-7xl font-bold text-center text-primary tracking-tighter" aria-live="polite" aria-atomic="true">
          {formatTime(time)}
        </div>
      </CardContent>
      <CardFooter className="flex justify-center gap-4 p-6 bg-primary/5 border-t">
        <Button size="lg" onClick={handleStartStop} className="w-32 font-body">
          {isRunning ? <Square className="mr-2" /> : <Play className="mr-2" />}
          {isRunning ? 'Stop' : 'Start'}
        </Button>
        <Button variant="outline" size="lg" onClick={handleReset} className="w-32 font-body" disabled={isRunning || time === 0}>
          <RotateCcw className="mr-2" />
          Reset
        </Button>
      </CardFooter>
    </>
  );
};

export default Stopwatch;
