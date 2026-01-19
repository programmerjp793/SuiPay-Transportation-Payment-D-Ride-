import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { RideForm } from "@/components/ride-form";
import { Layers, Network, Fuel } from "lucide-react";

export default function DashboardPage() {
  return (
    <div className="grid gap-8 lg:grid-cols-3">
      <div className="lg:col-span-2">
        <RideForm />
      </div>
      <div className="space-y-8">
        <InfoCard
          icon={<Layers className="h-6 w-6 text-primary" />}
          title="Programmable Transaction Blocks"
          description="Fares are calculated and payments are processed using SUI's Programmable Transaction Blocks, allowing for complex, atomic transactions."
        />
        <InfoCard
          icon={<Network className="h-6 w-6 text-primary" />}
          title="Delegated Proof-of-Stake"
          description="The SUI network is secured by a Delegated Proof-of-Stake consensus, ensuring high throughput and low-latency for all transactions."
        />
        <InfoCard
          icon={<Fuel className="h-6 w-6 text-primary" />}
          title="SUI Gas Fees"
          description="Every transaction on SUI requires a 'gas' fee, paid in SUI. Fees are predictable and low, making micropayments for rides viable."
        />
      </div>
    </div>
  );
}

function InfoCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center gap-4 space-y-0">
        <div className="bg-primary/10 p-3 rounded-lg">{icon}</div>
        <div className="flex-1">
          <CardTitle className="font-headline text-lg">{title}</CardTitle>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
  );
}
