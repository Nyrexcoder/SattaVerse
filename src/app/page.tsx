import { SiteHeader } from '@/components/site-header';
import { NumberSelection } from '@/components/number-selection';
import { ResultsDisplay } from '@/components/results-display';
import { HistoricalResults } from '@/components/historical-results';
import { gameStates, results } from '@/lib/data';
import { subDays, format } from 'date-fns';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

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
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              <ResultsDisplay 
                title="Today's Results"
                description={`Results for ${format(new Date(), 'dd MMMM yyyy')}`}
                results={todaysResults}
                gameStates={gameStates}
              />
              <ResultsDisplay 
                title="Yesterday's Winners"
                description={`Results from ${format(subDays(new Date(), 1), 'dd MMMM yyyy')}`}
                results={yesterdaysResults}
                gameStates={gameStates}
              />
            </div>
            <div className="lg:col-span-1 space-y-8">
              <NumberSelection gameStates={gameStates} />
              <HistoricalResults results={historicalResultsData} gameStates={gameStates} />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
