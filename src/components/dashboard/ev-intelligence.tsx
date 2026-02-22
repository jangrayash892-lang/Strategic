
"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { Line, LineChart, CartesianGrid, XAxis, YAxis, ResponsiveContainer, Area, AreaChart, BarChart, Bar, Legend } from "recharts";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";
import { Info, AlertCircle } from "lucide-react";

const evSalesData = [
  { month: "Jan-23", sales: 4000 },
  { month: "Apr-23", sales: 5200 },
  { month: "Jul-23", sales: 6500 },
  { month: "Oct-23", sales: 7100 },
  { month: "Jan-24", sales: 7500 },
  { month: "Apr-24", sales: 7800 },
  { month: "Jul-24", sales: 7950 },
  { month: "Oct-24", sales: 8000 },
];

const competitorData = [
  { name: "Tata Motors", share: 70 },
  { name: "Mahindra", share: 12 },
  { name: "MG", share: 10 },
  { name: "Hyundai", share: 5 },
  { name: "BYD", share: 3 },
];

export function EVIntelligence() {
  const [batteryCostIncrease, setBatteryCostIncrease] = useState(0);

  const marginImpact = (batteryCostIncrease * 0.25).toFixed(1);
  const marketShareProjection = (70 - (batteryCostIncrease * 1.5)).toFixed(0);

  return (
    <div className="grid gap-4 lg:grid-cols-3">
      <Card className="lg:col-span-1 shadow-md">
        <CardHeader>
          <CardTitle className="text-lg">EV Sales Growth (S-Curve)</CardTitle>
          <CardDescription>Growth flattening indicator</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer config={{ sales: { label: "Sales Units", color: "hsl(var(--primary))" } }} className="h-[200px] w-full">
            <AreaChart data={evSalesData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} opacity={0.1} />
              <XAxis dataKey="month" hide />
              <YAxis hide />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Area type="monotone" dataKey="sales" stroke="var(--color-sales)" fill="var(--color-sales)" fillOpacity={0.1} strokeWidth={3} />
            </AreaChart>
          </ChartContainer>
          <div className="mt-4 flex items-center gap-2 p-3 bg-amber-50 rounded-lg border border-amber-100">
            <AlertCircle className="h-4 w-4 text-amber-600" />
            <p className="text-xs text-amber-800">Warning: Early adopter saturation detected. Growth rate decelerating.</p>
          </div>
        </CardContent>
      </Card>

      <Card className="lg:col-span-1 shadow-md bg-slate-50 border-slate-200">
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            Scenario Simulation
            <Badge variant="outline" className="bg-white">Interactive</Badge>
          </CardTitle>
          <CardDescription>Impact of supply chain shocks on margins</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-3">
            <div className="flex justify-between text-sm font-medium">
              <span>Battery Cost Increase</span>
              <span className="text-primary">+{batteryCostIncrease}%</span>
            </div>
            <Slider 
              value={[batteryCostIncrease]} 
              onValueChange={(v) => setBatteryCostIncrease(v[0])} 
              max={20} 
              step={1} 
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="p-3 bg-white rounded-lg border shadow-sm">
              <p className="text-[10px] text-muted-foreground uppercase font-bold">Margin Drop</p>
              <p className="text-xl font-bold text-rose-600">-{marginImpact}%</p>
            </div>
            <div className="p-3 bg-white rounded-lg border shadow-sm">
              <p className="text-[10px] text-muted-foreground uppercase font-bold">Share FY27</p>
              <p className="text-xl font-bold text-amber-600">{marketShareProjection}%</p>
            </div>
          </div>
          <div className="flex items-start gap-2 text-[10px] text-muted-foreground italic border-t pt-4">
            <Info className="h-4 w-4 shrink-0" />
            <p>Projection: Competitive share will erode further if BYD enters the segment with a 20% price advantage.</p>
          </div>
        </CardContent>
      </Card>

      <Card className="lg:col-span-1 shadow-md">
        <CardHeader>
          <CardTitle className="text-lg">Competitive Landscape</CardTitle>
          <CardDescription>EV Market Share % (Domestic)</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer config={{ share: { label: "Market Share (%)", color: "hsl(var(--primary))" } }} className="h-[200px] w-full">
            <BarChart data={competitorData} layout="vertical" margin={{ top: 0, right: 30, left: 60, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" horizontal={false} opacity={0.1} />
              <XAxis type="number" hide />
              <YAxis dataKey="name" type="category" />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Bar dataKey="share" fill="var(--color-share)" radius={[0, 4, 4, 0]} barSize={20} />
            </BarChart>
          </ChartContainer>
          <p className="text-[10px] text-muted-foreground mt-4 italic text-center">
            *BYD is a potential entrant with high disruptive capacity.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
