"use client";

import { useState } from 'react';
import type { GameState } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Lightbulb, CheckCircle, Dices } from 'lucide-react';
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area"

interface NumberSelectionProps {
  gameStates: GameState[];
}

export function NumberSelection({ gameStates }: NumberSelectionProps) {
  const [selectedNumbers, setSelectedNumbers] = useState<Record<string, number | null>>({});
  const [submitted, setSubmitted] =useState<Record<string, number | null>>({});
  const [hint, setHint] = useState<number | null>(null);

  const handleNumberClick = (stateId: string, num: number) => {
    setSelectedNumbers(prev => ({ ...prev, [stateId]: prev[stateId] === num ? null : num }));
  };

  const handleSubmit = (stateId: string) => {
    const selectedNumber = selectedNumbers[stateId];
    if (selectedNumber !== null && selectedNumber !== undefined) {
      setSubmitted(prev => ({ ...prev, [stateId]: selectedNumber }));
    }
  };

  const generateHint = () => {
    setHint(Math.floor(Math.random() * 100) + 1);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Place Your Bet</CardTitle>
        <CardDescription>Select a number from 1 to 100 for today's game. Good luck!</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-4 p-3 border rounded-lg bg-secondary/30">
            <Button onClick={generateHint} variant="outline" className="shrink-0">
              <Dices className="mr-2 h-4 w-4" />
              Get a Hint
            </Button>
            {hint !== null && (
              <div className="flex items-center gap-2 text-primary animate-in fade-in duration-500">
                <Lightbulb className="h-5 w-5"/>
                <span className="font-bold text-lg">Suggestion: {hint}</span>
              </div>
            )}
          </div>
          <Tabs defaultValue={gameStates[0]?.id || ''} className="w-full">
            <ScrollArea className="w-full whitespace-nowrap rounded-md">
              <TabsList>
                {gameStates.map(state => (
                  <TabsTrigger key={state.id} value={state.id}>{state.name}</TabsTrigger>
                ))}
              </TabsList>
              <ScrollBar orientation="horizontal" />
            </ScrollArea>
            {gameStates.map(state => (
              <TabsContent key={state.id} value={state.id}>
                {submitted[state.id] ? (
                  <div className="text-center py-10 flex flex-col items-center justify-center bg-green-900/20 rounded-lg min-h-[300px]">
                    <CheckCircle className="h-16 w-16 text-green-500 mb-4" />
                    <p className="text-lg">You've placed your bet on</p>
                    <p className="text-4xl font-bold text-primary">{submitted[state.id]?.toString().padStart(2, '0')}</p>
                    <p className="text-sm text-muted-foreground mt-2">for {state.name}</p>
                  </div>
                ) : (
                  <>
                    <div className="grid grid-cols-10 gap-2 p-1">
                      {Array.from({ length: 100 }, (_, i) => i + 1).map(num => (
                        <Button
                          key={num}
                          variant={selectedNumbers[state.id] === num ? 'default' : 'outline'}
                          size="icon"
                          className={`h-9 w-9 text-xs transition-all duration-200 rounded-full ${selectedNumbers[state.id] === num ? 'bg-primary text-primary-foreground scale-110 shadow-lg shadow-primary/50' : 'bg-background/50 hover:bg-accent/50'}`}
                          onClick={() => handleNumberClick(state.id, num)}
                        >
                          {num}
                        </Button>
                      ))}
                    </div>
                    <Button onClick={() => handleSubmit(state.id)} disabled={selectedNumbers[state.id] === null || selectedNumbers[state.id] === undefined} className="w-full mt-4 bg-accent text-accent-foreground hover:bg-accent/80">
                      Submit for {selectedNumbers[state.id] ?? '...'}
                    </Button>
                  </>
                )}
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </CardContent>
    </Card>
  );
}
