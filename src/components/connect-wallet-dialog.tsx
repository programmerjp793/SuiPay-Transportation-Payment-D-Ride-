"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useWallet } from "@/app/providers";
import { useState } from "react";

const wallets = [
  { name: 'MetaMask', address: '0x1234AbCdEfGhIjKlMnOpQrStUvWxYz1234567890' },
  { name: 'Coinbase Wallet', address: '0xABCDefghIJKLmnOPqrstUVwxYz9876543210' },
  { name: 'WalletConnect', address: '0x9876vWXuVtsRqPoNmlkJiHgFeDcBa54321098' },
];

export function ConnectWalletDialog() {
  const { connectWallet } = useWallet();
  const [open, setOpen] = useState(false);

  const handleConnect = (address: string) => {
    // Generate a slightly different address each time for realism
    const randomHex = [...Array(10)].map(() => Math.floor(Math.random() * 16).toString(16)).join('');
    const newAddress = `0x${randomHex}...${address.slice(-10)}`;
    connectWallet(newAddress);
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>Connect Wallet</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="font-headline">Connect a Wallet</DialogTitle>
          <DialogDescription>
            Choose your preferred wallet to connect to D-Ride.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          {wallets.map((wallet) => (
            <Button
              key={wallet.name}
              variant="outline"
              className="flex h-16 items-center justify-start gap-4 px-4 text-left"
              onClick={() => handleConnect(wallet.address)}
            >
              {wallet.name === 'MetaMask' && <MetaMaskIcon />}
              {wallet.name === 'Coinbase Wallet' && <CoinbaseIcon />}
              {wallet.name === 'WalletConnect' && <WalletConnectIcon />}
              <span className="text-base font-medium">{wallet.name}</span>
            </Button>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}

const MetaMaskIcon = () => (
  <svg width="40" height="40" viewBox="0 0 256 256" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid">
    <path d="M88.636 128.257l42.27-24.99 42.14 24.99-42.14 25.021-42.27-25.021z" fill="#E2761B"></path>
    <path d="M173.046 103.267l-42.14-24.99-27.11 16.142 42.14 25.021 27.11-16.173z" fill="#E4761B"></path>
    <path d="M88.636 128.257l-26.981-16.08 26.981-15.992-12.727-7.58L24 113.625l51.909 30.912z" fill="#E4761B"></path>
    <path d="M130.906 78.277L158.016 62.135 130.906 46 103.796 62.135z" fill="#D7C1B3"></path>
    <path d="M103.796 62.135L130.906 46 118.18 38.42 76.8 63.445z" fill="#233447"></path>
    <path d="M158.016 62.135l26.981 16.08V62.135l-14.253-8.49L130.906 46z" fill="#CD6116"></path>
    <path d="M184.997 78.215l-26.981-16.08-14.253 8.49 26.981 16.08z" fill="#E4751F"></path>
    <path d="M103.796 62.135v16.08l-26.981 16.08v-16.08z" fill="#F6851B"></path>
    <path d="M103.796 78.215l27.11-16.142v32.221l-27.11-16.08z" fill="#C0AD9E"></path>
    <path d="M76.815 94.273l26.981-16.08L76.815 62.135 51.909 76.32z" fill="#161616"></path>
    <path d="M173.046 103.267l14.068-8.384-28.136-16.668-27.11 16.142 14.068 8.384 13.042-7.776zM88.636 128.257l42.27 25.021 28.136-16.729-43.28-25.545-27.126 16.08z" fill="#47311A"></path>
    <path d="M130.906 153.278l-42.27-25.021-14.808 8.817 57.078 33.991 57.207-33.991-14.808-8.817-42.4-25.14z" fill="#E4761B"></path>
    <path d="M130.906 153.278v33.991l42.4 25.14-28.136-16.729-14.264 8.49z" fill="#CD6116"></path>
    <path d="M88.636 128.257v16.142l-29.282-17.436v-16.08z" fill="#F6851B"></path>
    <path d="M232 113.625l-51.909 30.912L232 175.449z" fill="#E4761B"></path>
    <path d="M130.906 187.269l-42.27-25.021-29.282 17.436L130.906 214l71.625-42.66-29.282-17.436z" fill="#D7C1B3"></path>
    <path d="M130.906 214l-14.137-8.42-43.28-25.545 14.137-8.42z" fill="#233447"></path>
    <path d="M130.906 187.269v-33.991l-29.282 17.436v32.221z" fill="#C0AD9E"></path>
    <path d="M173.046 162.248l-42.14 25.021v-33.991l42.14-25.021z" fill="#A99282"></path>
    <path d="M202.531 179.684l-29.47-17.436L202.531 144.812l29.47 17.436z" fill="#161616"></path>
  </svg>
);

const CoinbaseIcon = () => (
    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="10" fill="#0052FF"/>
        <rect x="7" y="7" width="10" height="10" rx="2" fill="white"/>
    </svg>
);

const WalletConnectIcon = () => (
    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M4.25 7.25C4.25 5.29492 5.82812 3.75 7.75 3.75H16.25C18.1719 3.75 19.75 5.29492 19.75 7.25V16.75C19.75 18.7051 18.1719 20.25 16.25 20.25H7.75C5.82812 20.25 4.25 18.7051 4.25 16.75V7.25Z" stroke="#3B99FC" strokeWidth="1.5"/>
      <path d="M17 7.5L12 12.5L7 7.5" stroke="#3B99FC" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
);
