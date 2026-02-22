
"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { Line, LineChart, CartesianGrid, XAxis, YAxis, ResponsiveContainer, Legend, ReferenceArea } from "recharts";

const performanceData = [
  { year: "FY21", revenue: 2.50, ebitda: 11.2 },
  { year: "FY22", revenue: 2.78, ebitda: 9.8 },
  { year: "FY23", revenue: 3.45, ebitda: 12.5 },
  { year: "FY24", revenue: 4.38, ebitda: 14.3 },
];

const jlrData = [
  { year: "FY21", margin: 2.6 },
  { year: "FY22", margin: -1.4 },
  { year: "FY23", margin: 2.4 },
  { year: "FY24", margin: 8.5 },
];

export function FinancialCharts() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <Card className="shadow-md">
        <CardHeader>
          <CardTitle className="text-lg">Revenue & EBITDA Margin Trend</CardTitle>
          <CardDescription>Consolidated performance FY21–FY24 (Revenue in Lakh Cr)</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer config={{
            revenue: { label: "Revenue (₹ Lakh Cr)", color: "hsl(var(--primary))" },
            ebitda: { label: "EBITDA (%)", color: "hsl(var(--accent))" }
          }} className="h-[300px] w-full">
            <LineChart data={performanceData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} opacity={0.2} />
              <XAxis dataKey="year" />
              <YAxis yAxisId="left" />
              <YAxis yAxisId="right" orientation="right" domain={[0, 20]} />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Legend verticalAlign="top" height={36}/>
              <Line yAxisId="left" type="monotone" dataKey="revenue" stroke="var(--color-revenue)" strokeWidth={3} dot={{ r: 6 }} activeDot={{ r: 8 }} />
              <Line yAxisId="right" type="monotone" dataKey="ebitda" stroke="var(--color-ebitda)" strokeWidth={3} dot={{ r: 6 }} activeDot={{ r: 8 }} />
            </LineChart>
          </ChartContainer>
        </CardContent>
      </Card>

      <Card className="shadow-md relative overflow-hidden">
        <CardHeader>
          <CardTitle className="text-lg">JLR EBIT Margin Volatility</CardTitle>
          <CardDescription>Performance recovery and supply chain sensitivity</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer config={{
            margin: { label: "EBIT Margin (%)", color: "hsl(var(--primary))" }
          }} className="h-[300px] w-full">
            <LineChart data={jlrData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} opacity={0.2} />
              <XAxis dataKey="year" />
              <YAxis domain={[-5, 12]} />
              <ChartTooltip content={<ChartTooltipContent />} />
              <ReferenceArea x1="FY22" x2="FY22" fill="hsl(var(--destructive))" fillOpacity={0.05} />
              <Line type="monotone" dataKey="margin" stroke="var(--color-margin)" strokeWidth={3} dot={{ r: 6 }} activeDot={{ r: 8 }} />
            </LineChart>
          </ChartContainer>
          <div className="absolute bottom-4 right-4 bg-amber-50 border border-amber-200 p-2 rounded text-[10px] text-amber-800 max-w-[200px] shadow-sm">
            <strong>Annotation:</strong> High sensitivity to supply chain disruptions observed in FY22.
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
