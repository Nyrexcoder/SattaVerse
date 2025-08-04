import type { GameState, Result } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { MapPin, Trophy, Hourglass } from 'lucide-react';

interface ResultsDisplayProps {
  title: string;
  description: string;
  results: Result[];
  gameStates: GameState[];
}

export function ResultsDisplay({ title, description, results, gameStates }: ResultsDisplayProps) {
  const getStateName = (stateId: string) => gameStates.find(s => s.id === stateId)?.name || stateId;

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {results.map((result) => (
            <div key={result.stateId} className="bg-card p-4 rounded-lg border shadow-md transition-all duration-300 hover:shadow-primary/20 hover:scale-105">
              <div className="flex items-center text-muted-foreground mb-2">
                <MapPin className="w-4 h-4 mr-2" />
                <h3 className="font-semibold">{getStateName(result.stateId)}</h3>
              </div>
              <div className="flex items-center justify-center p-6 bg-background rounded-md min-h-[120px]">
                {result.winningNumber !== null ? (
                  <div className="flex items-center gap-3">
                    <Trophy className="w-8 h-8 text-primary" />
                    <span className="text-5xl font-bold text-primary animate-glow">{result.winningNumber.toString().padStart(2, '0')}</span>
                  </div>
                ) : (
                  <div className="flex flex-col items-center gap-2 text-muted-foreground">
                    <Hourglass className="w-8 h-8" />
                    <span className="text-sm">Awaited</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
