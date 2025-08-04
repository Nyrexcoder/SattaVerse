"use client";

import { useState, useMemo } from 'react';
import type { GameState, Result } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { ArrowUpDown } from 'lucide-react';
import { format } from 'date-fns';

interface HistoricalResultsProps {
  results: Result[];
  gameStates: GameState[];
}

type SortKey = 'date' | 'stateName' | 'winningNumber';

export function HistoricalResults({ results: initialResults, gameStates }: HistoricalResultsProps) {
  const [sortConfig, setSortConfig] = useState<{ key: SortKey; direction: 'ascending' | 'descending' }>({ key: 'date', direction: 'descending' });

  const getStateName = (stateId: string) => gameStates.find(s => s.id === stateId)?.name || stateId;

  const sortedResults = useMemo(() => {
    let sortableItems = [...initialResults].map(result => ({
      ...result,
      stateName: getStateName(result.stateId),
    }));
    
    sortableItems.sort((a, b) => {
      const aValue = a[sortConfig.key];
      const bValue = b[sortConfig.key];
      
      if (aValue === null) return 1;
      if (bValue === null) return -1;
      
      if (aValue < bValue) {
        return sortConfig.direction === 'ascending' ? -1 : 1;
      }
      if (aValue > bValue) {
        return sortConfig.direction === 'ascending' ? 1 : -1;
      }
      return 0;
    });
    
    return sortableItems;
  }, [initialResults, sortConfig, gameStates]);

  const requestSort = (key: SortKey) => {
    let direction: 'ascending' | 'descending' = 'ascending';
    if (sortConfig.key === key && sortConfig.direction === 'ascending') {
      direction = 'descending';
    }
    setSortConfig({ key, direction });
  };
  
  const getSortIndicator = (key: SortKey) => {
    if (sortConfig.key !== key) {
      return <ArrowUpDown className="ml-2 h-4 w-4 opacity-30" />;
    }
    return sortConfig.direction === 'ascending' ? 
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="ml-2 h-4 w-4 text-primary"><path d="m18 15-6-6-6 6"/></svg> :
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="ml-2 h-4 w-4 text-primary"><path d="m6 9 6 6 6-6"/></svg>;
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Historical Results</CardTitle>
        <CardDescription>Browse past winning numbers.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>
                  <Button variant="ghost" onClick={() => requestSort('date')} className="px-2">
                    Date {getSortIndicator('date')}
                  </Button>
                </TableHead>
                <TableHead>
                  <Button variant="ghost" onClick={() => requestSort('stateName')} className="px-2">
                    State {getSortIndicator('stateName')}
                  </Button>
                </TableHead>
                <TableHead className="text-right">
                  <Button variant="ghost" onClick={() => requestSort('winningNumber')} className="px-2">
                    Number {getSortIndicator('winningNumber')}
                  </Button>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sortedResults.slice(0, 10).map((result) => (
                <TableRow key={`${result.date}-${result.stateId}`}>
                  <TableCell className="font-medium text-xs whitespace-nowrap">{format(new Date(result.date), 'dd MMM yyyy')}</TableCell>
                  <TableCell className="text-xs">{result.stateName}</TableCell>
                  <TableCell className="text-right font-bold text-primary">{result.winningNumber}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}
