import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { ExternalLink } from "lucide-react";

// Mock data
const transactions = [
  { id: '0xabc...123', block: 18345678, from: '0x123...abc', to: 'SuiPay Contract', amount: 0.0045, gas: 0.0012, status: 'Success' },
  { id: '0xdef...456', block: 18345670, from: '0x456...def', to: 'SuiPay Contract', amount: 0.0081, gas: 0.0015, status: 'Success' },
  { id: '0xghi...789', block: 18345655, from: '0x789...ghi', to: 'SuiPay Contract', amount: 0.0023, gas: 0.0009, status: 'Success' },
  { id: '0xjkl...012', block: 18345642, from: '0x012...jkl', to: 'SuiPay Contract', amount: 0.0112, gas: 0.0021, status: 'Pending' },
  { id: '0xmno...345', block: 18345630, from: '0x345...mno', to: 'SuiPay Contract', amount: 0.0067, gas: 0.0014, status: 'Failed' },
  { id: '0xpqr...678', block: 18345618, from: '0x678...pqr', to: 'SuiPay Contract', amount: 0.0050, gas: 0.0011, status: 'Success' },
  { id: '0xstu...901', block: 18345601, from: '0x901...stu', to: 'SuiPay Contract', amount: 0.0033, gas: 0.0010, status: 'Success' },
];

export function TransactionList() {
  return (
    <div className="rounded-lg border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Txn Hash</TableHead>
            <TableHead>Block</TableHead>
            <TableHead>From</TableHead>
            <TableHead>To</TableHead>
            <TableHead className="text-right">Amount (SUI)</TableHead>
            <TableHead className="text-right">Gas Fee (SUI)</TableHead>
            <TableHead className="text-center">Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {transactions.map((tx) => (
            <TableRow key={tx.id}>
              <TableCell className="font-medium">
                <a href="#" className="flex items-center gap-1 text-primary hover:underline">
                  {tx.id} <ExternalLink className="h-3 w-3" />
                </a>
              </TableCell>
              <TableCell>{tx.block}</TableCell>
              <TableCell>{tx.from}</TableCell>
              <TableCell>{tx.to}</TableCell>
              <TableCell className="text-right">{tx.amount.toFixed(4)}</TableCell>
              <TableCell className="text-right">{tx.gas.toFixed(4)}</TableCell>
              <TableCell className="text-center">
                <Badge variant={tx.status === 'Success' ? 'success' : tx.status === 'Pending' ? 'default' : 'destructive'}>
                  {tx.status}
                </Badge>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
