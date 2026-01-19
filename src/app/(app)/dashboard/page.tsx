import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { RideForm } from "@/components/ride-form";
import { GitBranch, Cpu, FileText } from "lucide-react";

export default function DashboardPage() {
  return (
    <div className="grid gap-8 lg:grid-cols-3">
      <div className="lg:col-span-2">
        <RideForm />
      </div>
      <div className="space-y-8">
        <InfoCard
          icon={<GitBranch className="h-6 w-6 text-primary" />}
          title="Smart Contracts"
          description="Fares are calculated and payments are processed automatically by smart contracts on the Ethereum network, ensuring fairness and removing intermediaries."
        />
        <InfoCard
          icon={<Cpu className="h-6 w-6 text-primary" />}
          title="Consensus Mechanism"
          description="The network is secured by a Proof-of-Stake consensus mechanism, where validators stake ETH to approve transactions, ensuring network integrity."
        />
        <InfoCard
          icon={<FileText className="h-6 w-6 text-primary" />}
          title="Gas Fees"
          description="Every transaction on Ethereum requires a 'gas' fee, paid in ETH. This fee compensates validators for the computational energy required to process and validate transactions."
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
