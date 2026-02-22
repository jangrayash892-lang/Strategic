
"use client";

import { KPIOverview } from "@/components/dashboard/kpi-overview";
import { FinancialCharts } from "@/components/dashboard/financial-charts";
import { EVIntelligence } from "@/components/dashboard/ev-intelligence";
import { RiskHeatmap } from "@/components/dashboard/risk-heatmap";
import { SWOTSnapshot } from "@/components/dashboard/swot-snapshot";
import { AIStrategyDashboard } from "@/components/dashboard/ai-strategy";
import { PortfolioRisk } from "@/components/dashboard/portfolio-risk";
import { RoadmapTimeline } from "@/components/dashboard/roadmap-timeline";
import { ControlPanel } from "@/components/dashboard/control-panel";
import { LayoutDashboard, FileText, Settings, Users, Bell, Search, Menu, Download, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen bg-background">
      {/* Sidebar - Desktop */}
      <aside className="hidden lg:flex w-64 flex-col border-r bg-white sticky top-0 h-screen">
        <div className="p-6 border-b">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <LayoutDashboard className="h-5 w-5 text-white" />
            </div>
            <span className="font-bold text-xl tracking-tight text-primary">TATA Motors</span>
          </div>
          <p className="text-[10px] uppercase font-bold tracking-[0.2em] text-muted-foreground mt-1">Vision 2025</p>
        </div>
        
        <nav className="flex-1 overflow-y-auto p-4 space-y-2">
          <div className="text-[10px] uppercase font-bold text-muted-foreground px-4 py-2">Menu</div>
          <Button variant="secondary" className="w-full justify-start gap-3 text-primary font-bold">
            <LayoutDashboard className="h-4 w-4" /> Strategic Dashboard
          </Button>
          <Button variant="ghost" className="w-full justify-start gap-3 text-muted-foreground hover:text-primary">
            <FileText className="h-4 w-4" /> Financial Reports
          </Button>
          <Button variant="ghost" className="w-full justify-start gap-3 text-muted-foreground hover:text-primary">
            <Users className="h-4 w-4" /> EV Business Units
          </Button>
          
          <div className="text-[10px] uppercase font-bold text-muted-foreground px-4 py-2 mt-6">Settings</div>
          <Button variant="ghost" className="w-full justify-start gap-3 text-muted-foreground hover:text-primary">
            <Settings className="h-4 w-4" /> Configuration
          </Button>
          <Button variant="ghost" className="w-full justify-start gap-3 text-muted-foreground hover:text-primary">
            <Bell className="h-4 w-4" /> Alerts
          </Button>
        </nav>

        <div className="p-4 border-t">
          <div className="bg-slate-50 p-3 rounded-lg border flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
              <img src="https://picsum.photos/seed/ceo/100/100" className="rounded-full" alt="Executive" />
            </div>
            <div className="overflow-hidden">
              <p className="text-xs font-bold truncate">Executive Board</p>
              <p className="text-[10px] text-muted-foreground truncate">CFO Office</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="h-16 bg-white border-b flex items-center justify-between px-6 sticky top-0 z-50">
          <div className="flex items-center gap-4 flex-1">
            <Button variant="ghost" size="icon" className="lg:hidden">
              <Menu className="h-5 w-5" />
            </Button>
            <div className="relative w-full max-w-md hidden md:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search strategic reports..." className="pl-10 h-9 bg-slate-50 border-none shadow-none" />
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <Button variant="outline" size="sm" className="hidden sm:flex gap-2">
              <Share2 className="h-4 w-4" /> Share
            </Button>
            <Button variant="outline" size="sm" className="hidden sm:flex gap-2">
              <Download className="h-4 w-4" /> Export PDF
            </Button>
            <div className="h-6 w-px bg-slate-200 mx-2 hidden sm:block" />
            <Button size="sm" className="bg-primary hover:bg-primary/90">
              Board Summary
            </Button>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="p-6 space-y-8 overflow-y-auto">
          {/* Dashboard Title & Summary */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h1 className="text-3xl font-extrabold font-headline text-slate-900 tracking-tight">
                Tata Motors FY2025 Strategic Intelligence Dashboard
              </h1>
              <p className="text-muted-foreground mt-2 flex items-center gap-2">
                Managing Asymmetric Volatility & Accelerated EV Growth Trajectory
                <Badge variant="secondary" className="bg-amber-100 text-amber-800 border-amber-200 text-[10px] font-bold">LIVE UPDATE</Badge>
              </p>
            </div>
            <div className="flex items-center gap-2 bg-white p-2 rounded-lg border shadow-sm">
              <div className="text-right px-4">
                <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-wider">Report Date</p>
                <p className="text-sm font-bold">Q4 FY2024 Final</p>
              </div>
              <div className="h-8 w-px bg-slate-200" />
              <div className="text-right px-4">
                <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-wider">Board Status</p>
                <p className="text-sm font-bold text-emerald-600">Decision Ready</p>
              </div>
            </div>
          </div>

          {/* Section 1: Executive KPI Overview */}
          <section className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-1 h-6 bg-primary rounded-full" />
              <h2 className="text-xl font-bold text-slate-800">1. Executive Summary & KPIs</h2>
            </div>
            <KPIOverview />
          </section>

          {/* Section 2: Financial & Risk Analysis */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            <div className="xl:col-span-2 space-y-6">
              <div className="flex items-center gap-2">
                <div className="w-1 h-6 bg-primary rounded-full" />
                <h2 className="text-xl font-bold text-slate-800">2. Financial Performance & EV S-Curve</h2>
              </div>
              <FinancialCharts />
              <EVIntelligence />
              <AIStrategyDashboard />
            </div>
            
            <div className="xl:col-span-1 space-y-6">
              <div className="flex items-center gap-2">
                <div className="w-1 h-6 bg-primary rounded-full" />
                <h2 className="text-xl font-bold text-slate-800">3. Strategic Risk Heatmap</h2>
              </div>
              <RiskHeatmap />
              <ControlPanel />
            </div>
          </div>

          {/* Section 3: Portfolio & SWOT */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-6">
              <div className="flex items-center gap-2">
                <div className="w-1 h-6 bg-primary rounded-full" />
                <h2 className="text-xl font-bold text-slate-800">4. Portfolio Growth Dynamics</h2>
              </div>
              <PortfolioRisk />
            </div>
            <div className="space-y-6">
              <div className="flex items-center gap-2">
                <div className="w-1 h-6 bg-primary rounded-full" />
                <h2 className="text-xl font-bold text-slate-800">5. SWOT Strategic Snapshot</h2>
              </div>
              <SWOTSnapshot />
            </div>
          </div>

          {/* Section 4: Implementation Roadmap */}
          <section className="space-y-4 pb-12">
            <div className="flex items-center gap-2">
              <div className="w-1 h-6 bg-primary rounded-full" />
              <h2 className="text-xl font-bold text-slate-800">6. FY25-FY27 Implementation Roadmap</h2>
            </div>
            <RoadmapTimeline />
          </section>
        </div>
      </main>
    </div>
  );
}
