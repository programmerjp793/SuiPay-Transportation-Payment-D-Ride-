import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { NodeNetwork } from "@/components/node-network";

export default function NodesPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold font-headline">Node Network</h1>
        <p className="text-muted-foreground">
          A distributed network of nodes and validators that secure the SuiPay
          payment system.
        </p>
      </div>
      <NodeNetwork />
    </div>
  );
}
