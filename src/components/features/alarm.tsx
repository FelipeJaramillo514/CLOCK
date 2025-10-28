"use client";

import { useState, useEffect, useRef, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { CardContent, CardFooter } from '@/components/ui/card';
import { Plus, Trash2, AlarmClockCheck } from 'lucide-react';
import { Switch } from '@/components/ui/switch';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import useLocalStorage from '@/lib/hooks/use-local-storage';
import { AlertDialog, AlertDialogAction, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '@/components/ui/alert-dialog';
import { ScrollArea } from '@/components/ui/scroll-area';

interface Alarm {
  id: string;
  time: string; // "HH:mm"
  label: string;
  enabled: boolean;
}

const Alarms = () => {
  const [alarms, setAlarms] = useLocalStorage<Alarm[]>('tempus-fugit-alarms', []);
  const [newTime, setNewTime] = useState('07:00');
  const [newLabel, setNewLabel] = useState('');
  const [isAddDialogOpen, setAddDialogOpen] = useState(false);
  const [triggeredAlarm, setTriggeredAlarm] = useState<Alarm | null>(null);
  
  const alarmsRef = useRef(alarms);
  alarmsRef.current = alarms;

  const setAlarmsCallback = useCallback((newAlarms: Alarm[] | ((alarms: Alarm[]) => Alarm[])) => {
    setAlarms(newAlarms);
  }, [setAlarms]);

  useEffect(() => {
    let lastTriggeredMinute: string | null = null;
    const intervalId = setInterval(() => {
        const now = new Date();
        const currentTime = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

        if (currentTime === lastTriggeredMinute) return;

        const currentAlarms = alarmsRef.current;
        const activeAlarm = currentAlarms.find(alarm => alarm.enabled && alarm.time === currentTime);
        
        if (activeAlarm) {
            setTriggeredAlarm(activeAlarm);
            setAlarmsCallback(prev => prev.map(a => a.id === activeAlarm.id ? {...a, enabled: false} : a));
            lastTriggeredMinute = currentTime;
        }
    }, 5000); 
    return () => clearInterval(intervalId);
  }, [setAlarmsCallback]);

  const handleAddAlarm = () => {
    if (!newTime) return;
    const newAlarm: Alarm = {
      id: new Date().toISOString(),
      time: newTime,
      label: newLabel || 'Alarma',
      enabled: true,
    };
    setAlarms([...alarms, newAlarm]);
    setNewTime('07:00');
    setNewLabel('');
    setAddDialogOpen(false);
  };

  const handleDeleteAlarm = (id: string) => {
    setAlarms(alarms.filter(alarm => alarm.id !== id));
  };
  
  const toggleAlarm = (id: string, enabled: boolean) => {
    setAlarms(prevAlarms =>
      prevAlarms.map(alarm =>
        alarm.id === id ? { ...alarm, enabled } : alarm
      )
    );
  };

  return (
    <>
      <CardContent className="p-0 flex-grow">
        <ScrollArea className="h-full">
          <div className="p-6 space-y-4">
          {alarms.length === 0 ? (
            <div className="text-center text-muted-foreground pt-20 font-body">No hay alarmas configuradas.</div>
          ) : (
            alarms.sort((a, b) => a.time.localeCompare(b.time)).map(alarm => (
              <div key={alarm.id} className="flex items-center justify-between bg-secondary/30 p-4 rounded-lg border border-border">
                <div>
                  <p className="text-3xl font-mono text-primary">{alarm.time}</p>
                  <p className="text-sm text-muted-foreground font-body">{alarm.label}</p>
                </div>
                <div className="flex items-center gap-2">
                  <Switch
                    checked={alarm.enabled}
                    onCheckedChange={(checked) => toggleAlarm(alarm.id, checked)}
                    aria-label={`Activar o desactivar alarma para ${alarm.label}`}
                  />
                  <Button variant="ghost" size="icon" onClick={() => handleDeleteAlarm(alarm.id)} aria-label={`Eliminar alarma para ${alarm.label}`}>
                    <Trash2 className="w-5 h-5 text-destructive/70 hover:text-destructive" />
                  </Button>
                </div>
              </div>
            ))
          )}
          </div>
        </ScrollArea>
      </CardContent>
      <CardFooter className="flex justify-center p-4 bg-secondary/30 border-t shrink-0">
        <Dialog open={isAddDialogOpen} onOpenChange={setAddDialogOpen}>
          <DialogTrigger asChild>
            <Button size="lg" className="w-full font-body">
              <Plus className="mr-2" />
              Añadir Alarma
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle className="font-headline">Añadir Nueva Alarma</DialogTitle>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="time" className="text-right font-body">Hora</Label>
                <Input id="time" type="time" value={newTime} onChange={(e) => setNewTime(e.target.value)} className="col-span-3 font-mono" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="label" className="text-right font-body">Etiqueta</Label>
                <Input id="label" value={newLabel} onChange={(e) => setNewLabel(e.target.value)} placeholder="Ej. Despertar" className="col-span-3 font-body" />
              </div>
            </div>
            <DialogFooter>
                <Button type="submit" onClick={handleAddAlarm}>Guardar Alarma</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </CardFooter>
      
      <AlertDialog open={!!triggeredAlarm}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="font-headline text-2xl flex items-center gap-2">
              <AlarmClockCheck className="text-primary animate-bounce"/>
              ¡Alarma!
            </AlertDialogTitle>
            <AlertDialogDescription className="pt-4 text-lg font-body">
              Es la hora de: <span className="font-bold text-foreground">{triggeredAlarm?.label}</span> a las <span className="font-mono font-bold text-foreground">{triggeredAlarm?.time}</span>.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogAction onClick={() => setTriggeredAlarm(null)}>Descartar</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
};

export default Alarms;
