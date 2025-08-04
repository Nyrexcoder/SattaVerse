"use client";

import type { Wallet, Transaction, BankAccount } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter, DialogClose } from '@/components/ui/dialog';
import { ArrowUpRight, PlusCircle, ArrowDownLeft, Landmark, Wallet as WalletIcon } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { useToast } from "@/hooks/use-toast";

interface WalletDashboardProps {
  wallet: Wallet;
  transactions: Transaction[];
  bankAccounts: BankAccount[];
}

export function WalletDashboard({ wallet, transactions, bankAccounts }: WalletDashboardProps) {
  const [addAmount, setAddAmount] = useState('');
  const [withdrawAmount, setWithdrawAmount] = useState('');
  const [selectedBank, setSelectedBank] = useState<string | undefined>(bankAccounts.find(b => b.isPrimary)?.id);
  const { toast } = useToast();

  const handleAddMoney = () => {
    if (parseFloat(addAmount) < 10) {
      toast({
        variant: "destructive",
        title: "Invalid Amount",
        description: "Minimum amount to add is ₹10.",
      });
      return;
    }
    toast({
      title: "Success",
      description: `₹${addAmount} has been added to your wallet.`,
    });
    setAddAmount('');
  };

  const handleWithdraw = () => {
     if (!withdrawAmount || parseFloat(withdrawAmount) <= 0) {
      toast({
        variant: "destructive",
        title: "Invalid Amount",
        description: "Please enter a valid withdrawal amount.",
      });
      return;
    }
    if (parseFloat(withdrawAmount) > wallet.balance) {
      toast({
        variant: "destructive",
        title: "Insufficient Balance",
        description: "You cannot withdraw more than your available balance.",
      });
      return;
    }
    toast({
      title: "Withdrawal Initiated",
      description: `Withdrawal of ₹${withdrawAmount} to your bank account is being processed.`,
    });
    setWithdrawAmount('');
  };


  const recentTransactions = transactions.slice(0, 3);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2 space-y-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>My Wallet</CardTitle>
              <CardDescription>Your current balance and actions.</CardDescription>
            </div>
            <WalletIcon className="h-8 w-8 text-primary" />
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="text-center bg-primary/10 p-6 rounded-lg">
              <p className="text-sm text-muted-foreground">Available Balance</p>
              <p className="text-5xl font-bold text-primary">
                {new Intl.NumberFormat('en-IN', { style: 'currency', currency: wallet.currency }).format(wallet.balance)}
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
               <Dialog>
                <DialogTrigger asChild>
                  <Button size="lg" className="w-full bg-green-600 hover:bg-green-700 text-white">
                    <PlusCircle className="mr-2" /> Add Money
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Add Money to Wallet</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4 py-4">
                    <div className="space-y-2">
                      <Label htmlFor="add-amount">Amount (Min. ₹10)</Label>
                      <Input 
                        id="add-amount" 
                        type="number" 
                        placeholder="Enter amount" 
                        value={addAmount}
                        onChange={(e) => setAddAmount(e.target.value)}
                        min="10"
                      />
                    </div>
                  </div>
                  <DialogFooter>
                    <DialogClose asChild>
                      <Button variant="outline">Cancel</Button>
                    </DialogClose>
                    <DialogClose asChild>
                      <Button onClick={handleAddMoney}>Confirm Add</Button>
                    </DialogClose>
                  </DialogFooter>
                </DialogContent>
              </Dialog>

              <Dialog>
                <DialogTrigger asChild>
                  <Button size="lg" variant="outline" className="w-full">
                    <ArrowDownLeft className="mr-2" /> Withdraw
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Withdraw to Bank</DialogTitle>
                  </DialogHeader>
                   <div className="space-y-4 py-4">
                    <div className="space-y-2">
                      <Label htmlFor="withdraw-amount">Amount</Label>
                      <Input 
                        id="withdraw-amount" 
                        type="number" 
                        placeholder="Enter amount"
                        value={withdrawAmount}
                        onChange={(e) => setWithdrawAmount(e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="bank-account">Select Bank Account</Label>
                        <Select value={selectedBank} onValueChange={setSelectedBank}>
                          <SelectTrigger id="bank-account">
                            <SelectValue placeholder="Select a bank" />
                          </SelectTrigger>
                          <SelectContent>
                            {bankAccounts.map(bank => (
                              <SelectItem key={bank.id} value={bank.id}>
                                {bank.bankName} - {bank.accountNumber}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                  </div>
                  <DialogFooter>
                    <DialogClose asChild>
                      <Button variant="outline">Cancel</Button>
                    </DialogClose>
                     <DialogClose asChild>
                        <Button onClick={handleWithdraw}>Request Withdrawal</Button>
                     </DialogClose>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>Your last few transactions.</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-4">
              {recentTransactions.map(tx => (
                <li key={tx.id} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    {tx.type === 'credit' ? (
                      <div className="p-2 bg-green-500/10 rounded-full">
                        <ArrowUpRight className="h-5 w-5 text-green-500" />
                      </div>
                    ) : (
                      <div className="p-2 bg-red-500/10 rounded-full">
                        <ArrowDownLeft className="h-5 w-5 text-red-500" />
                      </div>
                    )}
                    <div>
                      <p className="font-medium">{tx.description}</p>
                      <p className="text-sm text-muted-foreground">{new Date(tx.date).toLocaleString()}</p>
                    </div>
                  </div>
                  <p className={`font-bold ${tx.type === 'credit' ? 'text-green-500' : 'text-red-500'}`}>
                    {tx.type === 'credit' ? '+' : '-'} {new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(tx.amount)}
                  </p>
                </li>
              ))}
            </ul>
             <Button asChild variant="link" className="w-full mt-4">
                <Link href="/wallet/transactions">View All Transactions</Link>
             </Button>
          </CardContent>
        </Card>
      </div>

      <div className="lg:col-span-1 space-y-8">
        <Card>
          <CardHeader>
            <CardTitle>Bank Accounts</CardTitle>
            <CardDescription>Your linked accounts for withdrawals.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {bankAccounts.map(bank => (
              <div key={bank.id} className="flex items-start gap-4 p-3 border rounded-lg">
                <Landmark className="h-6 w-6 text-muted-foreground mt-1" />
                <div>
                  <p className="font-semibold">{bank.bankName} {bank.isPrimary && <span className="text-xs text-primary font-medium ml-2">(Primary)</span>}</p>
                  <p className="text-sm text-muted-foreground">{bank.accountNumber}</p>
                  <p className="text-xs text-muted-foreground">IFSC: {bank.ifsc}</p>
                </div>
              </div>
            ))}
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="outline" className="w-full">
                  <PlusCircle className="mr-2" /> Add New Account
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Add New Bank Account</DialogTitle>
                </DialogHeader>
                 <div className="space-y-4 py-4">
                    <div className="space-y-2">
                      <Label htmlFor="bank-name">Bank Name</Label>
                      <Input id="bank-name" placeholder="e.g. State Bank of India" />
                    </div>
                     <div className="space-y-2">
                      <Label htmlFor="account-number">Account Number</Label>
                      <Input id="account-number" placeholder="Enter your account number" />
                    </div>
                     <div className="space-y-2">
                      <Label htmlFor="ifsc-code">IFSC Code</Label>
                      <Input id="ifsc-code" placeholder="Enter the IFSC code" />
                    </div>
                  </div>
                <DialogFooter>
                   <DialogClose asChild>
                      <Button variant="outline">Cancel</Button>
                    </DialogClose>
                  <Button onClick={() => toast({ title: "Success", description: "Bank account added successfully."})}>Add Account</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
