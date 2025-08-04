'use client';

import { SiteHeader } from '@/components/site-header';
import { TransactionHistory } from '@/components/transaction-history';
import { transactionsData } from '@/lib/data';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function TransactionsPage() {
  return (
    <div className="relative flex min-h-screen flex-col bg-background">
      <SiteHeader />
      <main className="flex-1">
        <div className="container py-8">
          <div className="mb-4">
            <Button asChild variant="outline">
              <Link href="/wallet">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Wallet
              </Link>
            </Button>
          </div>
          <TransactionHistory transactions={transactionsData} />
        </div>
      </main>
    </div>
  );
}
