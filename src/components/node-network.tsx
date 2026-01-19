"use client";

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, XCircle, Server } from "lucide-react";

// Mock data
const nodes = Array.from({ length: 24 }, (_, i) => ({
  id: `node-${i + 1}`,
  isValidator: Math.random() > 0.5,
  status: Math.random() > 0.1 ? 'Online' : 'Offline',
  uptime: `${(Math.random() * (99.99 - 95) + 95).toFixed(2)}%`,
  blocksValidated: Math.floor(Math.random() * 5000) + 1000,
}));

export function NodeNetwork() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {nodes.map(node => (
        <Card key={node.id} className="flex flex-col">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium font-headline flex items-center gap-2">
              <Server className="h-4 w-4 text-muted-foreground" />
              {node.id}
            </CardTitle>
            {node.status === 'Online' ? (
              <CheckCircle className="h-5 w-5 text-success" />
            ) : (
              <XCircle className="h-5 w-5 text-destructive" />
            )}
          </CardHeader>
          <CardContent className="flex-1 flex flex-col justify-between">
            <div>
                <div className="text-2xl font-bold">{node.uptime}</div>
                <p className="text-xs text-muted-foreground">Uptime</p>
            </div>
            <div className="mt-4 flex items-center justify-between text-sm">
                {node.isValidator ? (
                    <Badge>Validator</Badge>
                ) : (
                    <Badge variant="secondary">Node</Badge>
                )}
                {node.isValidator && <p className="text-muted-foreground">{node.blocksValidated} blocks</p>}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
