"use client";

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Bot, MapPin } from "lucide-react";
import { useWallet } from '@/app/providers';
import { useToast } from '@/hooks/use-toast';

interface FareDetails {
  distance: number;
  duration: number;
  usd: number;
  eth: number;
  gasFee: number;
}

export function RideForm() {
  const [pickup, setPickup] = useState('');
  const [destination, setDestination] = useState('');
  const [fare, setFare] = useState<FareDetails | null>(null);
  const { isConnected } = useWallet();
  const { toast } = useToast();

  const handleCalculateFare = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pickup || !destination) {
      toast({
        variant: "destructive",
        title: "Missing Information",
        description: "Please enter both pickup and destination.",
      });
      return;
    }

    // Simulate fare calculation
    const distance = Math.random() * 20 + 2; // 2-22 km
    const duration = distance * (Math.random() * 2 + 3); // 3-5 min/km
    const usd = distance * 1.5 + duration * 0.25; // Simple fare logic
    const ethPrice = 3500; // Mock ETH price
    const eth = usd / ethPrice;
    const gasFee = (Math.random() * 0.005) + 0.001; // Mock gas fee in ETH

    setFare({
      distance: parseFloat(distance.toFixed(1)),
      duration: Math.round(duration),
      usd: parseFloat(usd.toFixed(2)),
      eth: parseFloat(eth.toFixed(6)),
      gasFee: parseFloat(gasFee.toFixed(6)),
    });
  };

  const handleRequestRide = () => {
    if (!isConnected) {
      toast({
        variant: "destructive",
        title: "Wallet Not Connected",
        description: "Please connect your wallet to request a ride.",
      });
      return;
    }
    toast({
      title: "Transaction Submitted",
      description: "Your ride request has been sent to the network. Please confirm in your wallet.",
    });
    setFare(null);
    setPickup('');
    setDestination('');
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Request a Ride</CardTitle>
        <CardDescription>Enter your trip details to calculate the fare.</CardDescription>
      </CardHeader>
      <form onSubmit={handleCalculateFare}>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="pickup">Pickup Location</Label>
            <div className="relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input id="pickup" placeholder="e.g., 123 Main St, Anytown" value={pickup} onChange={(e) => setPickup(e.target.value)} className="pl-9" />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="destination">Destination</Label>
            <div className="relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input id="destination" placeholder="e.g., 456 Central Ave, Anytown" value={destination} onChange={(e) => setDestination(e.target.value)} className="pl-9" />
            </div>
          </div>
        </CardContent>
        <CardFooter>
          <Button type="submit" className="w-full">Calculate Fare</Button>
        </CardFooter>
      </form>

      {fare && (
        <>
          <Separator className="my-6" />
          <CardContent>
            <Alert>
              <Bot className="h-4 w-4" />
              <AlertTitle className="font-headline">Fare Estimate</AlertTitle>
              <AlertDescription className="mt-2 space-y-2">
                <div className="flex justify-between"><span>Trip Distance:</span> <span>{fare.distance} km</span></div>
                <div className="flex justify-between"><span>Est. Duration:</span> <span>{fare.duration} min</span></div>
                <Separator className="my-2" />
                <div className="flex justify-between font-semibold"><span>Fare (USD):</span> <span>${fare.usd}</span></div>
                <div className="flex justify-between font-semibold"><span>Fare (ETH):</span> <span>{fare.eth} ETH</span></div>
                <div className="flex justify-between text-muted-foreground text-sm"><span>Est. Gas Fee:</span> <span>{fare.gasFee} ETH</span></div>
                <div className="flex justify-between font-bold text-lg mt-2 pt-2 border-t"><span>Total (ETH):</span> <span>{(fare.eth + fare.gasFee).toFixed(6)} ETH</span></div>
              </AlertDescription>
            </Alert>
          </CardContent>
          <CardFooter>
            <Button className="w-full" onClick={handleRequestRide}>
              Request Ride & Pay with Crypto
            </Button>
          </CardFooter>
        </>
      )}
    </Card>
  );
}
