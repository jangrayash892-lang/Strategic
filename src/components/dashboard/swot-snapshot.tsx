
"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { TrendingUp, TrendingDown, Lightbulb, ShieldAlert, Zap, Globe, Package, Factory, Users, ExternalLink } from "lucide-react";

export function SWOTSnapshot() {
  const swot = {
    strengths: [
      { text: "EV First Mover Advantage", icon: Zap },
      { text: "Range Rover dominance (80% share)", icon: Package },
      { text: "Tata Ecosystem Synergies", icon: Factory },
    ],
    weaknesses: [
      { text: "High ICE dependence for CF", icon: TrendingDown },
      { text: "JLR reliability perception", icon: ShieldAlert },
      { text: "Legacy platform weight", icon: Factory },
    ],
    opportunities: [
      { text: "Data monetization (Connected vehicles)", icon: Users },
      { text: "Battery vertical integration (Agratas)", icon: Lightbulb },
      { text: "Tier-2 EV expansion", icon: Globe },
    ],
    threats: [
      { text: "BYD / Tesla Entry", icon: Globe },
      { text: "Lithium price volatility", icon: TrendingUp },
      { text: "Geopolitical supply shocks", icon: ShieldAlert },
    ],
  };

  return (
    <Card className="shadow-md h-full">
      <CardHeader>
        <CardTitle className="text-lg">SWOT Snapshot Panel</CardTitle>
        <CardDescription>Internal Strengths & Weaknesses vs External Opportunities & Threats</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 grid-rows-2 gap-4 h-[400px]">
          <div className="p-4 bg-emerald-50 rounded-lg border border-emerald-100 shadow-sm flex flex-col gap-3 group hover:shadow-md transition-shadow">
            <div className="flex items-center gap-2 text-emerald-700 font-bold uppercase tracking-wider text-xs">
              <TrendingUp className="h-4 w-4" /> Strengths
            </div>
            <div className="space-y-2">
              {swot.strengths.map((s, i) => (
                <div key={i} className="flex items-center gap-2 text-[11px] font-medium text-emerald-900 bg-white/50 p-2 rounded">
                  <s.icon className="h-3 w-3 shrink-0" /> {s.text}
                </div>
              ))}
            </div>
          </div>

          <div className="p-4 bg-rose-50 rounded-lg border border-rose-100 shadow-sm flex flex-col gap-3 group hover:shadow-md transition-shadow">
            <div className="flex items-center gap-2 text-rose-700 font-bold uppercase tracking-wider text-xs">
              <TrendingDown className="h-4 w-4" /> Weaknesses
            </div>
            <div className="space-y-2">
              {swot.weaknesses.map((w, i) => (
                <div key={i} className="flex items-center gap-2 text-[11px] font-medium text-rose-900 bg-white/50 p-2 rounded">
                  <w.icon className="h-3 w-3 shrink-0" /> {w.text}
                </div>
              ))}
            </div>
          </div>

          <div className="p-4 bg-blue-50 rounded-lg border border-blue-100 shadow-sm flex flex-col gap-3 group hover:shadow-md transition-shadow">
            <div className="flex items-center gap-2 text-blue-700 font-bold uppercase tracking-wider text-xs">
              <Lightbulb className="h-4 w-4" /> Opportunities
            </div>
            <div className="space-y-2">
              {swot.opportunities.map((o, i) => (
                <div key={i} className="flex items-center gap-2 text-[11px] font-medium text-blue-900 bg-white/50 p-2 rounded">
                  <o.icon className="h-3 w-3 shrink-0" /> {o.text}
                </div>
              ))}
            </div>
          </div>

          <div className="p-4 bg-amber-50 rounded-lg border border-amber-100 shadow-sm flex flex-col gap-3 group hover:shadow-md transition-shadow">
            <div className="flex items-center gap-2 text-amber-700 font-bold uppercase tracking-wider text-xs">
              <ShieldAlert className="h-4 w-4" /> Threats
            </div>
            <div className="space-y-2">
              {swot.threats.map((t, i) => (
                <div key={i} className="flex items-center gap-2 text-[11px] font-medium text-amber-900 bg-white/50 p-2 rounded">
                  <t.icon className="h-3 w-3 shrink-0" /> {t.text}
                </div>
              ))}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
