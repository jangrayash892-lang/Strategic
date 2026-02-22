
"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, TrendingDown, AlertTriangle, IndianRupee, PoundSterling, Zap, Target } from "lucide-react";
import { cn } from "@/lib/utils";

const kpis = [
  {
    title: "Consolidated Revenue (FY24)",
    value: "₹4.38 Lakh Cr",
    trend: "+26.6% YoY",
    isPositive: true,
    icon: IndianRupee,
  },
  {
    title: "EBITDA Margin",
    value: "14.3%",
    trend: "+210 bps YoY",
    isPositive: true,
    icon: Target,
  },
  {
    title: "JLR Revenue",
    value: "£29.0B",
    trend: "+27% YoY",
    isPositive: true,
    icon: PoundSterling,
  },
  {
    title: "JLR EBIT Margin",
    value: "8.5%",
    trend: "+610 bps YoY",
    isPositive: true,
    icon: Target,
  },
  {
    title: "EV Sales",
    value: "73,800 units",
    trend: "+48% YoY",
    isPositive: true,
    icon: Zap,
  },
  {
    title: "EV Market Share",
    value: "~70%",
    trend: "Declining trend warning",
    isPositive: false,
    icon: AlertTriangle,
  },
];

export function KPIOverview() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
      {kpis.map((kpi, idx) => (
        <Card key={idx} className="relative overflow-hidden border-none shadow-md">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              {kpi.title}
            </CardTitle>
            <kpi.icon className="h-4 w-4 text-muted-foreground opacity-70" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-headline">{kpi.value}</div>
            <div className="flex items-center mt-1">
              {kpi.isPositive ? (
                <TrendingUp className="mr-1 h-3 w-3 text-emerald-500" />
              ) : (
                <TrendingDown className="mr-1 h-3 w-3 text-rose-500" />
              )}
              <span className={cn("text-xs font-medium", kpi.isPositive ? "text-emerald-500" : "text-rose-500")}>
                {kpi.trend}
              </span>
            </div>
            {kpi.title === "EV Market Share" && (
              <Badge variant="destructive" className="mt-2 text-[10px] uppercase font-bold tracking-tighter animate-pulse">
                Asymmetric Volatility
              </Badge>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
