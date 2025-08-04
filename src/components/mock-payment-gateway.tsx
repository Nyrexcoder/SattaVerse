"use client";

import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogClose } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { QrCodeDisplay } from './qr-code-display';
import { Loader2, CheckCircle } from 'lucide-react';

interface MockPaymentGatewayProps {
  isOpen: boolean;
  onClose: () => void;
  onPaymentSuccess: () => void;
  amount: number;
}

export function MockPaymentGateway({ isOpen, onClose, onPaymentSuccess, amount }: MockPaymentGatewayProps) {
  const [processing, setProcessing] = useState(false);
  const [paymentComplete, setPaymentComplete] = useState(false);

  const handleSimulatePayment = () => {
    setProcessing(true);
    setTimeout(() => {
      setProcessing(false);
      setPaymentComplete(true);
      setTimeout(() => {
        onPaymentSuccess();
        // Reset state for next time
        setPaymentComplete(false);
      }, 1500); // Show success message for 1.5s
    }, 3000); // Simulate 3s payment processing
  };
  
  const upiId = "sattaverse@fakeupi";
  const qrValue = `upi://pay?pa=${upiId}&pn=SattaVerse&am=${amount.toFixed(2)}&cu=INR`;


  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Complete Your Payment</DialogTitle>
        </DialogHeader>
        <div className="py-4">
          {processing ? (
            <div className="flex flex-col items-center justify-center h-48">
              <Loader2 className="h-16 w-16 animate-spin text-primary" />
              <p className="mt-4 text-muted-foreground">Processing payment...</p>
            </div>
          ) : paymentComplete ? (
            <div className="flex flex-col items-center justify-center h-48">
              <CheckCircle className="h-16 w-16 text-green-500" />
              <p className="mt-4 text-lg font-medium">Payment Successful!</p>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="text-center">
                  <p className="text-sm text-muted-foreground">Total Amount</p>
                  <p className="text-3xl font-bold">₹{amount.toFixed(2)}</p>
              </div>
              <Tabs defaultValue="upi" className="w-full">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="upi">Scan QR</TabsTrigger>
                  <TabsTrigger value="card">Card</TabsTrigger>
                </TabsList>
                <TabsContent value="upi">
                   <div className="flex flex-col items-center space-y-2">
                    <QrCodeDisplay value={qrValue} />
                    <p className="text-sm font-medium">Scan and Pay</p>
                    <p className="text-xs text-muted-foreground">or pay to UPI ID:</p>
                    <p className="text-sm font-semibold text-primary">{upiId}</p>
                  </div>
                </TabsContent>
                <TabsContent value="card">
                  <div className="text-center p-8 text-muted-foreground">
                    Card payments are currently disabled for this test environment.
                  </div>
                </TabsContent>
              </Tabs>
            </div>
          )}
        </div>
        <DialogFooter className="sm:justify-between">
           <DialogClose asChild>
             <Button variant="outline" disabled={processing || paymentComplete}>Cancel</Button>
           </DialogClose>
          <Button onClick={handleSimulatePayment} disabled={processing || paymentComplete}>
            Simulate Successful Payment
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
