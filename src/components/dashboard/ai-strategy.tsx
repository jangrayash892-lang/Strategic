
"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { explainAiUseCase, AIUseCaseExplainerOutput } from "@/ai/flows/ai-use-case-explainer";
import { Loader2, BrainCircuit, BarChart3, TrendingUp, AlertCircle, Info, Zap } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

const useCases = [
  { name: "Digital Twin for JLR Supply Chain", desc: "Predicting part shortages before they happen", impact: "£500M Risk Mitigation" },
  { name: "Dynamic Inventory Allocation", desc: "Optimizing EV stock across 500+ dealers", impact: "15% Inventory Efficiency" },
  { name: "Sentiment Analysis of Investor Calls", desc: "Real-time volatility risk tracking", impact: "50% Forecasting Accuracy" },
  { name: "EV Charging Gap Heatmap", desc: "AI-led infrastructure planning for charging networks", impact: "2x ROI on Capex" },
];

export function AIStrategyDashboard() {
  const [selectedCase, setSelectedCase] = useState<string | null>(null);
  const [explanation, setExplanation] = useState<AIUseCaseExplainerOutput | null>(null);
  const [loading, setLoading] = useState(false);

  const handleExplore = async (useCase: string) => {
    setSelectedCase(useCase);
    setLoading(true);
    try {
      const result = await explainAiUseCase({ useCaseName: useCase });
      setExplanation(result);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Card className="shadow-md">
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <BrainCircuit className="h-5 w-5 text-primary" />
            AI Use Cases & Strategy
          </CardTitle>
          <CardDescription>Strategic intelligence projects for FY25</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {useCases.map((uc, i) => (
              <div key={i} className="group p-3 border rounded-lg hover:border-primary transition-all bg-white shadow-sm flex items-center justify-between gap-4">
                <div className="flex-1">
                  <p className="text-sm font-bold text-slate-900">{uc.name}</p>
                  <p className="text-[11px] text-muted-foreground">{uc.desc}</p>
                  <Badge variant="secondary" className="mt-2 text-[10px] bg-slate-100 text-slate-800 border-none uppercase font-bold tracking-tight">
                    {uc.impact}
                  </Badge>
                </div>
                <Button 
                  size="sm" 
                  variant="outline" 
                  onClick={() => handleExplore(uc.name)}
                  className="shrink-0 text-xs border-primary text-primary hover:bg-primary hover:text-white"
                >
                  Explore AI
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card className="shadow-md bg-primary text-white border-none overflow-hidden relative">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl" />
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            Impact Estimation (Projected)
          </CardTitle>
          <CardDescription className="text-white/70">Potential AI value realization for board review</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 gap-4">
            <div className="p-4 bg-white/10 border border-white/20 rounded-xl">
              <div className="flex justify-between items-center mb-1">
                <p className="text-xs uppercase font-bold text-white/70">Predictive Maintenance Savings</p>
                <Zap className="h-4 w-4 text-amber-400" />
              </div>
              <p className="text-2xl font-bold">£300M</p>
              <div className="w-full bg-white/20 h-1 mt-2 rounded-full overflow-hidden">
                <div className="bg-amber-400 h-full w-[65%]" />
              </div>
            </div>
            
            <div className="p-4 bg-white/10 border border-white/20 rounded-xl">
              <div className="flex justify-between items-center mb-1">
                <p className="text-xs uppercase font-bold text-white/70">Range Rover Stoppage Risk (Weekly)</p>
                <AlertCircle className="h-4 w-4 text-rose-300" />
              </div>
              <p className="text-2xl font-bold">£500M</p>
              <p className="text-[10px] text-rose-200 mt-1 italic">Potential loss mitigated by Digital Twin pilot</p>
            </div>

            <div className="p-4 bg-white/10 border border-white/20 rounded-xl">
              <div className="flex justify-between items-center mb-1">
                <p className="text-xs uppercase font-bold text-white/70">Forecast Error Reduction</p>
                <BarChart3 className="h-4 w-4 text-emerald-300" />
              </div>
              <p className="text-2xl font-bold">50%</p>
              <p className="text-[10px] text-emerald-200 mt-1 uppercase font-bold tracking-tighter">Inventory Optimization KPI</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Dialog open={!!selectedCase} onOpenChange={() => { setSelectedCase(null); setExplanation(null); }}>
        <DialogContent className="sm:max-w-[600px] max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <BrainCircuit className="h-5 w-5 text-primary" />
              AI Implementation Brief: {selectedCase}
            </DialogTitle>
          </DialogHeader>
          {loading ? (
            <div className="py-20 flex flex-col items-center justify-center gap-4">
              <Loader2 className="h-10 w-10 animate-spin text-primary" />
              <p className="text-sm text-muted-foreground font-medium">Strategic Advisor generating implementation plan...</p>
            </div>
          ) : explanation ? (
            <div className="space-y-6">
              <div className="p-4 bg-slate-50 border rounded-lg">
                <p className="text-xs font-bold text-primary uppercase mb-2 tracking-widest">Technology Explanation</p>
                <p className="text-sm leading-relaxed text-slate-800">{explanation.technologyExplanation}</p>
              </div>
              <div className="p-4 bg-emerald-50 border border-emerald-100 rounded-lg">
                <p className="text-xs font-bold text-emerald-800 uppercase mb-2 tracking-widest">Strategic Benefits for Tata Motors</p>
                <p className="text-sm leading-relaxed text-emerald-950">{explanation.strategicBenefits}</p>
              </div>
              <div className="p-4 bg-amber-50 border border-amber-100 rounded-lg">
                <p className="text-xs font-bold text-amber-800 uppercase mb-2 tracking-widest">Implementation Considerations</p>
                <p className="text-sm leading-relaxed text-amber-950">{explanation.implementationConsiderations}</p>
              </div>
              <div className="flex items-center gap-2 text-[10px] text-muted-foreground bg-slate-50 p-3 rounded italic">
                <Info className="h-4 w-4 shrink-0" />
                <p>Confidential: Strategic briefing for Tata Motors Executive Board use only.</p>
              </div>
            </div>
          ) : null}
        </DialogContent>
      </Dialog>
    </div>
  );
}
