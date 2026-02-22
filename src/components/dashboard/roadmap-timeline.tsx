
"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { CheckCircle2, Clock, Calendar, ArrowRight } from "lucide-react";

const phases = [
  {
    title: "Phase 1: Foundation",
    period: "0–6 Months",
    color: "border-primary",
    bgColor: "bg-primary/5",
    items: [
      "AI supply chain forecasting pilot (JLR Focus)",
      "Global strategic supply chain audit",
      "Tier-1 risk reporting automation rollout",
    ],
  },
  {
    title: "Phase 2: Scale",
    period: "6–18 Months",
    color: "border-accent",
    bgColor: "bg-accent/5",
    items: [
      "Global dynamic inventory allocation rollout",
      "Tier-2 hyperlocal EV marketing campaigns",
      "Sentiment analysis of investor sentiment loops",
    ],
  },
  {
    title: "Phase 3: Integration",
    period: "18–36 Months",
    color: "border-slate-300",
    bgColor: "bg-slate-50",
    items: [
      "Agratas battery gigafactory digital twin integration",
      "Launch of Battery-as-a-Service (BaaS) for fleet",
      "Global circular economy supply chain transition",
    ],
  },
];

export function RoadmapTimeline() {
  return (
    <Card className="shadow-md h-full">
      <CardHeader>
        <CardTitle className="text-lg">Implementation Roadmap</CardTitle>
        <CardDescription>Board-approved strategic timeline FY25–FY27</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="relative space-y-6">
          <div className="absolute left-6 top-0 bottom-0 w-px bg-slate-200 hidden md:block" />
          
          {phases.map((phase, idx) => (
            <div key={idx} className="relative flex flex-col md:flex-row gap-6 md:pl-12 group">
              <div className="absolute left-[-26px] top-4 hidden md:flex items-center justify-center w-12 h-12 rounded-full bg-white border-2 border-slate-200 shadow-sm group-hover:border-primary transition-colors z-10">
                <Calendar className="h-5 w-5 text-muted-foreground group-hover:text-primary" />
              </div>
              
              <div className={`flex-1 p-5 rounded-xl border-l-4 ${phase.color} ${phase.bgColor} shadow-sm group-hover:shadow-md transition-all`}>
                <div className="flex justify-between items-start mb-3">
                  <h4 className="font-bold text-slate-900">{phase.title}</h4>
                  <Badge variant="outline" className="text-[10px] uppercase font-bold bg-white">{phase.period}</Badge>
                </div>
                <ul className="space-y-2">
                  {phase.items.map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-slate-700 leading-tight">
                      <CheckCircle2 className="h-3 w-3 shrink-0 mt-0.5 text-emerald-500" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              {idx < phases.length - 1 && (
                <div className="flex justify-center md:hidden">
                  <ArrowRight className="h-6 w-6 text-slate-300 rotate-90" />
                </div>
              )}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

function Badge({ children, variant = "default", className = "" }: { children: React.ReactNode, variant?: "default" | "outline", className?: string }) {
  const styles = variant === "outline" ? "border border-slate-200" : "bg-slate-100";
  return <span className={`px-2 py-0.5 rounded-full text-[10px] ${styles} ${className}`}>{children}</span>;
}
