
"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { ScatterChart, Scatter, XAxis, YAxis, ZAxis, CartesianGrid, ResponsiveContainer, Cell, ReferenceArea, Legend } from "recharts";

const data = [
  { name: "JLR", margin: 80, growth: 70, revenue: 290, color: "hsl(var(--primary))" },
  { name: "Domestic EV", margin: 30, growth: 95, revenue: 73, color: "hsl(var(--accent))" },
  { name: "Commercial Vehicles", margin: 60, growth: 40, revenue: 150, color: "#94a3b8" },
];

export function PortfolioRisk() {
  return (
    <Card className="shadow-md h-full">
      <CardHeader>
        <CardTitle className="text-lg">Portfolio Risk Visualization</CardTitle>
        <CardDescription>Margin Stability vs Growth Potential (Bubble size = Revenue)</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={{
          jlr: { label: "JLR", color: "hsl(var(--primary))" },
          ev: { label: "Domestic EV", color: "hsl(var(--accent))" },
          cv: { label: "Commercial Vehicles", color: "#94a3b8" }
        }} className="h-[350px] w-full">
          <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
            <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
            <XAxis type="number" dataKey="margin" name="Margin Stability" domain={[0, 100]} label={{ value: 'Margin Stability', position: 'insideBottom', offset: -10 }} />
            <YAxis type="number" dataKey="growth" name="Growth Potential" domain={[0, 100]} label={{ value: 'Growth Potential', angle: -90, position: 'insideLeft' }} />
            <ZAxis type="number" dataKey="revenue" range={[100, 1500]} name="Revenue" />
            <ChartTooltip content={<ChartTooltipContent />} cursor={{ strokeDasharray: '3 3' }} />
            <ReferenceArea x1={70} x2={100} y1={60} y2={100} fill="hsl(var(--primary))" fillOpacity={0.05} />
            <Scatter name="Segments" data={data}>
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Scatter>
            {/* Annotation for Asymmetric Volatility Zone */}
            <text x="75%" y="20%" textAnchor="middle" fill="hsl(var(--primary))" fontSize="12" fontWeight="bold">
              Asymmetric Volatility Zone
            </text>
          </ScatterChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
