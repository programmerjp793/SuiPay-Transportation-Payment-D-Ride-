import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Wallet, BarChart, Layers, ShieldCheck } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="container mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-8 w-8 text-primary"
          >
            <path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z" />
          </svg>
          <h1 className="text-2xl font-bold font-headline text-foreground">
            SuiPay
          </h1>
        </div>
        <nav>
          <Link href="/dashboard">
            <Button>Launch App</Button>
          </Link>
        </nav>
      </header>

      <main className="flex-grow">
        <section className="relative py-20 md:py-32">
          <div className="absolute inset-0 bg-primary/10 -skew-y-3"></div>
          <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl md:text-6xl font-bold font-headline text-foreground tracking-tight">
              The Future of Transportation Payments
            </h2>
            <p className="mt-6 max-w-2xl mx-auto text-lg text-muted-foreground">
              Experience seamless, secure, and transparent transportation
              payments powered by the SUI blockchain.
            </p>
            <div className="mt-10">
              <Link href="/dashboard">
                <Button size="lg">Get Started</Button>
              </Link>
            </div>
          </div>
        </section>

        <section className="py-20 md:py-24 bg-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h3 className="text-3xl md:text-4xl font-bold font-headline text-foreground">
                Why SuiPay?
              </h3>
              <p className="mt-4 text-lg text-muted-foreground">
                Leveraging the SUI blockchain for a faster, more efficient payment system.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <FeatureCard
                icon={<Wallet className="h-8 w-8 text-primary" />}
                title="SUI Native Payments"
                description="Pay directly with SUI from your own wallet. No intermediaries, no hidden fees."
              />
              <FeatureCard
                icon={<BarChart className="h-8 w-8 text-primary" />}
                title="Transparent SUI Ledger"
                description="Every transaction is recorded on the SUI ledger, ensuring full transparency and auditability."
              />
              <FeatureCard
                icon={<Layers className="h-8 w-8 text-primary" />}
                title="Programmable Transactions"
                description="Fares are handled by SUI's powerful Programmable Transaction Blocks for complex operations."
              />
              <FeatureCard
                icon={<ShieldCheck className="h-8 w-8 text-primary" />}
                title="Secured by SUI"
                description="Built on SUI, your funds and data are protected by a robust, secure, and scalable network."
              />
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-muted py-8">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} SuiPay. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <Card className="text-center">
      <CardHeader>
        <div className="mx-auto bg-primary/10 p-4 rounded-full w-fit">
          {icon}
        </div>
        <CardTitle className="font-headline mt-4">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
  );
}
