import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { TransactionList } from "@/components/transaction-list";

export default function TransactionsPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline text-2xl">
          Transaction History
        </CardTitle>
        <CardDescription>
          A transparent and immutable record of all rides and payments on the
          distributed ledger.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <TransactionList />
      </CardContent>
    </Card>
  );
}
