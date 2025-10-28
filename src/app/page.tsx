"use client";

import { AlarmClock, Clock, Timer } from "lucide-react";
import React from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import AnalogClock from "@/components/features/analog-clock";
import Stopwatch from "@/components/features/stopwatch";
import Alarms from "@/components/features/alarm";


export default function Home() {
  const [footerYear, setFooterYear] = React.useState<number | null>(null);

  React.useEffect(() => {
    setFooterYear(new Date().getFullYear());
  }, []);

  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-background p-4 sm:p-6 md:p-8 overflow-hidden">
      <div className="absolute inset-0 w-full h-full bg-gradient-to-br from-background via-indigo-950/40 to-background z-0"></div>
      
      <div className="relative z-10 flex flex-col items-center w-full">
        <header className="mb-8 text-center">
          <h1 className="font-headline text-5xl sm:text-6xl md:text-7xl font-bold text-primary tracking-wider uppercase animate-pulse" style={{textShadow: '0 0 10px hsl(var(--primary)), 0 0 20px hsl(var(--primary))'}}>
            Tempus Fugit
          </h1>
          <p className="mt-2 text-md sm:text-lg text-primary/70 font-body">Elegancia en la Medición del Tiempo</p>
        </header>

        <Tabs defaultValue="clock" className="w-full max-w-md sm:max-w-lg">
          <TabsList className="grid w-full grid-cols-3 bg-secondary/30 backdrop-blur-sm rounded-xl h-14 border border-border">
            <TabsTrigger value="clock" className="font-body text-base h-full rounded-lg data-[state=active]:bg-primary/20 data-[state=active]:text-primary data-[state=active]:shadow-[0_0_15px_hsl(var(--primary)/0.5)]">
              <Clock className="w-5 h-5 mr-2" />
              Reloj
            </TabsTrigger>
            <TabsTrigger value="stopwatch" className="font-body text-base h-full rounded-lg data-[state=active]:bg-primary/20 data-[state=active]:text-primary data-[state=active]:shadow-[0_0_15px_hsl(var(--primary)/0.5)]">
              <Timer className="w-5 h-5 mr-2" />
              Cronómetro
            </TabsTrigger>
            <TabsTrigger value="alarms" className="font-body text-base h-full rounded-lg data-[state=active]:bg-primary/20 data-[state=active]:text-primary data-[state=active]:shadow-[0_0_15px_hsl(var(--primary)/0.5)]">
              <AlarmClock className="w-5 h-5 mr-2" />
              Alarmas
            </TabsTrigger>
          </TabsList>

          <Card className="mt-6 border-2 border-border bg-card/50 backdrop-blur-sm shadow-2xl shadow-primary/10 rounded-2xl overflow-hidden">
            <TabsContent value="clock" className="m-0 focus-visible:ring-0">
              <CardContent className="p-6 sm:p-8 flex items-center justify-center h-[380px] sm:h-[420px]">
                <AnalogClock />
              </CardContent>
            </TabsContent>
            <TabsContent value="stopwatch" className="m-0 focus-visible:ring-0">
               <div className="h-[380px] sm:h-[420px] flex flex-col">
                <Stopwatch />
              </div>
            </TabsContent>
            <TabsContent value="alarms" className="m-0 focus-visible:ring-0">
              <div className="h-[380px] sm:h-[420px] flex flex-col">
                <Alarms />
              </div>
            </TabsContent>
          </Card>
        </Tabs>

        <footer className="mt-8 text-center text-sm text-primary/50 font-body">
          {footerYear !== null && <p>&copy; {footerYear} Tempus Fugit. Todos los derechos reservados.</p>}
        </footer>
      </div>
    </main>
  );
}
