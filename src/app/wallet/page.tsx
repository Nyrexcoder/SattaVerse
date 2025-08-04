import { SiteHeader } from '@/components/site-header';
import { WalletDashboard } from '@/components/wallet-dashboard';
import { walletData, transactionsData, bankAccountsData } from '@/lib/data';

export default function WalletPage() {
  return (
    <div className="relative flex min-h-screen flex-col bg-background">
      <SiteHeader />
      <main className="flex-1">
        <div className="container py-8">
          <WalletDashboard 
            wallet={walletData}
            transactions={transactionsData}
            bankAccounts={bankAccountsData}
          />
        </div>
      </main>
    </div>
  );
}
