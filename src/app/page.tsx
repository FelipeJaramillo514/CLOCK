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
    <main className="flex flex-col items-center justify-center min-h-screen bg-background p-4 sm:p-6 md:p-8">
      <header className="mb-8 text-center">
        <h1 className="font-headline text-5xl sm:text-6xl md:text-7xl font-bold text-primary tracking-tight">
          Tempus Fugit
        </h1>
        <p className="mt-2 text-lg text-muted-foreground font-body">Elegance in Timekeeping</p>
      </header>

      <Tabs defaultValue="clock" className="w-full max-w-md">
        <TabsList className="grid w-full grid-cols-3 bg-primary/5 rounded-lg h-12">
          <TabsTrigger value="clock" className="font-body text-sm h-full rounded-[0.3rem]">
            <Clock className="w-4 h-4 mr-2" />
            Clock
          </TabsTrigger>
          <TabsTrigger value="stopwatch" className="font-body text-sm h-full rounded-[0.3rem]">
            <Timer className="w-4 h-4 mr-2" />
            Stopwatch
          </TabsTrigger>
          <TabsTrigger value="alarms" className="font-body text-sm h-full rounded-[0.3rem]">
            <AlarmClock className="w-4 h-4 mr-2" />
            Alarms
          </TabsTrigger>
        </TabsList>

        <Card className="mt-6 border-2 border-primary/5 bg-card shadow-2xl shadow-primary/5 rounded-xl">
          <TabsContent value="clock" className="m-0 focus-visible:ring-0">
            <CardContent className="p-6 sm:p-8 flex items-center justify-center">
              <AnalogClock />
            </CardContent>
          </TabsContent>
          <TabsContent value="stopwatch" className="m-0 focus-visible:ring-0">
            <Stopwatch />
          </TabsContent>
          <TabsContent value="alarms" className="m-0 focus-visible:ring-0">
            <Alarms />
          </TabsContent>
        </Card>
      </Tabs>

      <footer className="mt-8 text-center text-sm text-muted-foreground font-body">
        {footerYear !== null && <p>&copy; {footerYear} Tempus Fugit. All rights reserved.</p>}
      </footer>
    </main>
  );
}
