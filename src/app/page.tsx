import { SiteHeader } from '@/components/site-header';
import { NumberSelection } from '@/components/number-selection';
import { ResultsDisplay } from '@/components/results-display';
import { HistoricalResults } from '@/components/historical-results';
import { gameStates, results } from '@/lib/data';
import { subDays, format } from 'date-fns';

export default function Home() {
  const todayStr = format(new Date(), 'yyyy-MM-dd');
  const yesterdayStr = format(subDays(new Date(), 1), 'yyyy-MM-dd');

  const todaysResults = results.filter(r => r.date === todayStr);
  const yesterdaysResults = results.filter(r => r.date === yesterdayStr);
  const historicalResultsData = results.filter(r => r.date < yesterdayStr && r.winningNumber !== null);

  return (
    <div className="relative flex min-h-screen flex-col bg-background">
      <SiteHeader />
      <main className="flex-1">
        <div className="container py-8">
            <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
                <h1 className="text-4xl md:text-5xl font-bold tracking-tighter text-glow">Welcome to SattaVerse</h1>
                <p className="max-w-2xl text-muted-foreground md:text-xl">
                    Your trusted platform for the fastest Satta results, analysis, and gameplay.
                    Check today's winning numbers or try your luck!
                </p>
            </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="md:col-span-2 lg:col-span-3">
               <ResultsDisplay 
                title="Today's Results"
                description={`Live updates for ${format(new Date(), 'dd MMMM yyyy')}`}
                results={todaysResults}
                gameStates={gameStates}
              />
            </div>

            <div className="lg:col-span-2 space-y-8">
              <NumberSelection gameStates={gameStates} />
            </div>
            
            <div className="lg:col-span-1 space-y-8">
                <ResultsDisplay 
                    title="Yesterday's Winners"
                    description={`Results from ${format(subDays(new Date(), 1), 'dd MMMM yyyy')}`}
                    results={yesterdaysResults}
                    gameStates={gameStates}
                />
            </div>
            
             <div className="md:col-span-2 lg:col-span-3">
              <HistoricalResults results={historicalResultsData} gameStates={gameStates} />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
