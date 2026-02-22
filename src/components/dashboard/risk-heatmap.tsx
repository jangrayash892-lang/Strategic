
"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { analyzeStrategicRisk, StrategicRiskAnalysisOutput } from "@/ai/flows/strategic-risk-analysis-assistant";
import { Loader2, AlertTriangle, ShieldAlert, Zap, Globe, Battery } from "lucide-react";

type RiskItem = {
  name: string;
  impact: number; // 0-100
  probability: number; // 0-100
  color: string;
  icon: any;
};

const risks: RiskItem[] = [
  { name: "JLR Supply Chain Disruption", impact: 85, probability: 60, color: "bg-rose-500", icon: Globe },
  { name: "Battery Price Shock", impact: 90, probability: 70, color: "bg-rose-600", icon: Battery },
  { name: "Tesla Entry", impact: 70, probability: 85, color: "bg-amber-500", icon: Zap },
  { name: "ICE Jaguar Exit Risk", impact: 65, probability: 40, color: "bg-amber-400", icon: AlertTriangle },
  { name: "Subsidy Withdrawal", impact: 40, probability: 75, color: "bg-blue-500", icon: ShieldAlert },
];

export function RiskHeatmap() {
  const [selectedRisk, setSelectedRisk] = useState<RiskItem | null>(null);
  const [analysis, setAnalysis] = useState<StrategicRiskAnalysisOutput | null>(null);
  const [loading, setLoading] = useState(false);

  const handleRiskClick = async (risk: RiskItem) => {
    setSelectedRisk(risk);
    setLoading(true);
    try {
      const result = await analyzeStrategicRisk({ riskName: risk.name });
      setAnalysis(result);
    } catch (error) {
      console.error("Analysis failed", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Card className="shadow-md h-full">
        <CardHeader>
          <CardTitle className="text-lg">Strategic Risk Heatmap</CardTitle>
          <CardDescription>Impact vs Probability Matrix (Click to analyze)</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="relative w-full h-[400px] border-l-2 border-b-2 border-muted-foreground/30 flex items-center justify-center overflow-hidden bg-slate-50/50 rounded-lg">
            {/* Axis Labels */}
            <div className="absolute left-[-45px] top-1/2 -rotate-90 text-[10px] uppercase font-bold text-muted-foreground tracking-widest">Probability (High →)</div>
            <div className="absolute bottom-[-30px] left-1/2 -translate-x-1/2 text-[10px] uppercase font-bold text-muted-foreground tracking-widest">Impact (High →)</div>

            {/* Matrix Zones */}
            <div className="absolute inset-0 grid grid-cols-2 grid-rows-2">
              <div className="bg-emerald-50 border border-slate-200" />
              <div className="bg-amber-50 border border-slate-200" />
              <div className="bg-blue-50 border border-slate-200" />
              <div className="bg-rose-50 border border-slate-200" />
            </div>

            {/* Plotting Risks */}
            {risks.map((risk, idx) => (
              <button
                key={idx}
                onClick={() => handleRiskClick(risk)}
                className={`absolute w-10 h-10 rounded-full ${risk.color} text-white flex items-center justify-center shadow-lg hover:scale-110 transition-transform cursor-pointer group`}
                style={{
                  left: `${risk.impact}%`,
                  bottom: `${risk.probability}%`,
                  transform: 'translate(-50%, 50%)'
                }}
              >
                <risk.icon className="h-5 w-5" />
                <span className="absolute top-10 left-1/2 -translate-x-1/2 bg-white text-slate-900 text-[10px] px-2 py-1 rounded shadow-md opacity-0 group-hover:opacity-100 whitespace-nowrap z-20 pointer-events-none transition-opacity">
                  {risk.name}
                </span>
              </button>
            ))}
          </div>
          <div className="mt-8 flex gap-4 justify-center">
            <div className="flex items-center gap-1 text-[10px] uppercase font-bold">
              <span className="w-3 h-3 bg-rose-100 border border-rose-300 rounded" /> High Risk
            </div>
            <div className="flex items-center gap-1 text-[10px] uppercase font-bold">
              <span className="w-3 h-3 bg-amber-100 border border-amber-300 rounded" /> Medium Risk
            </div>
            <div className="flex items-center gap-1 text-[10px] uppercase font-bold">
              <span className="w-3 h-3 bg-blue-100 border border-blue-300 rounded" /> Moderate Risk
            </div>
          </div>
        </CardContent>
      </Card>

      <Dialog open={!!selectedRisk} onOpenChange={() => { setSelectedRisk(null); setAnalysis(null); }}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              {selectedRisk?.icon && <selectedRisk.icon className="h-5 w-5" />}
              AI Strategic Analysis: {selectedRisk?.name}
            </DialogTitle>
          </DialogHeader>
          {loading ? (
            <div className="py-10 flex flex-col items-center justify-center gap-4">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
              <p className="text-sm text-muted-foreground font-medium">GenAI generating impact summary...</p>
            </div>
          ) : analysis ? (
            <div className="space-y-6">
              <div className="p-4 bg-slate-50 rounded-lg border">
                <p className="text-xs font-bold text-primary uppercase mb-2">Impact Summary</p>
                <p className="text-sm leading-relaxed">{analysis.impactSummary}</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-3 border rounded-lg">
                  <p className="text-[10px] font-bold text-muted-foreground uppercase">GenAI Likelihood</p>
                  <p className="text-sm font-semibold">{analysis.likelihood}</p>
                </div>
                <div className="p-3 border rounded-lg bg-emerald-50 border-emerald-100">
                  <p className="text-[10px] font-bold text-emerald-800 uppercase">Risk Level</p>
                  <p className="text-sm font-semibold text-emerald-900">Assessed by AI</p>
                </div>
              </div>
              <div>
                <p className="text-xs font-bold text-primary uppercase mb-2">Mitigation Suggestions</p>
                <p className="text-sm leading-relaxed text-muted-foreground">{analysis.mitigationSuggestions}</p>
              </div>
            </div>
          ) : null}
        </DialogContent>
      </Dialog>
    </>
  );
}
