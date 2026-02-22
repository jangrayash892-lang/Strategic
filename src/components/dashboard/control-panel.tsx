
"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

const indicators = [
  { name: "EV Market Share %", value: "70.2%", target: "75%", status: "amber" },
  { name: "JLR Order Backlog", value: "148,000", target: "160,000", status: "green" },
  { name: "Inventory Days", value: "62", target: "45", status: "red" },
  { name: "Net Debt Position", value: "₹16,000 Cr", target: "Debt Free", status: "amber" },
  { name: "Battery Cost per kWh", value: "$135", target: "$110", status: "red" },
  { name: "Charging Density / 10k EVs", value: "4.2", target: "12", status: "red" },
];

export function ControlPanel() {
  return (
    <Card className="shadow-md h-full">
      <CardHeader>
        <CardTitle className="text-lg">Strategic Decision Control Panel</CardTitle>
        <CardDescription>Real-time executive monitoring KPIs</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead className="text-[10px] uppercase font-bold text-muted-foreground">Metric</TableHead>
              <TableHead className="text-[10px] uppercase font-bold text-muted-foreground text-right">Current</TableHead>
              <TableHead className="text-[10px] uppercase font-bold text-muted-foreground text-right">Target</TableHead>
              <TableHead className="text-[10px] uppercase font-bold text-muted-foreground text-center">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {indicators.map((ind, i) => (
              <TableRow key={i} className="group transition-colors">
                <TableCell className="text-xs font-semibold py-3 group-hover:text-primary transition-colors">{ind.name}</TableCell>
                <TableCell className="text-xs text-right font-mono">{ind.value}</TableCell>
                <TableCell className="text-xs text-right text-muted-foreground font-mono">{ind.target}</TableCell>
                <TableCell className="flex justify-center py-3">
                  <div className={`w-3 h-3 rounded-full shadow-sm animate-pulse ${
                    ind.status === 'green' ? 'bg-emerald-500 shadow-emerald-200' :
                    ind.status === 'amber' ? 'bg-amber-500 shadow-amber-200' :
                    'bg-rose-500 shadow-rose-200'
                  }`} />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <div className="mt-6 flex flex-col gap-2 p-4 bg-slate-50 rounded-lg border border-slate-100">
          <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest text-center">Executive Summary Action</p>
          <p className="text-xs text-slate-800 leading-relaxed text-center italic">
            "Inventory days and battery cost volatility are primary headwinds. Board approval recommended for Tier-2 dynamic pricing pilot."
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
