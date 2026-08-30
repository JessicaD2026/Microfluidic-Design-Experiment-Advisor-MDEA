import React from "react";
import { 
  FlaskConical, 
  Layers, 
  Sliders, 
  Activity, 
  Dna, 
  Gauge, 
  ClipboardCheck, 
  BookOpen, 
  Bot, 
  Download, 
  RotateCcw,
  Sparkles
} from "lucide-react";
import { AppTab, ExperimentState } from "../types";
import { DEVICE_ARCHITECTURES } from "../data/architectures";

interface NavigationHeaderProps {
  activeTab: AppTab;
  onSelectTab: (tab: AppTab) => void;
  experiment: ExperimentState;
  onResetExperiment: () => void;
  onExportReport: () => void;
}

export const NavigationHeader: React.FC<NavigationHeaderProps> = ({
  activeTab,
  onSelectTab,
  experiment,
  onResetExperiment,
  onExportReport,
}) => {
  const currentArch =
    DEVICE_ARCHITECTURES.find((a) => a.id === experiment.selectedArchitectureId) ||
    DEVICE_ARCHITECTURES[4];

  const navItems: { id: AppTab; label: string; icon: React.ReactNode; badge?: string }[] = [
    { id: "builder", label: "1. Experiment Builder", icon: <FlaskConical className="w-4 h-4" /> },
    { id: "finder", label: "2. Device Finder", icon: <Layers className="w-4 h-4" /> },
    { id: "designer", label: "3. Device Designer", icon: <Sliders className="w-4 h-4" /> },
    { id: "fluidics", label: "4. Flow & Perfusion", icon: <Activity className="w-4 h-4" /> },
    { id: "models", label: "5. Biological Models", icon: <Dna className="w-4 h-4" /> },
    { id: "pumps", label: "6. Pump & Tubings", icon: <Gauge className="w-4 h-4" /> },
    { id: "protocol", label: "7. Protocol Builder", icon: <ClipboardCheck className="w-4 h-4" /> },
    { id: "evidence", label: "8. Literature & Evidence", icon: <BookOpen className="w-4 h-4" /> },
    { id: "copilot", label: "AI Copilot", icon: <Bot className="w-4 h-4 text-teal-400" />, badge: "AI" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-slate-950/90 backdrop-blur-md border-b border-slate-800/80 transition-all">
      {/* Top Branding Strip */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2.5 flex items-center justify-between border-b border-slate-900">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-teal-500 to-cyan-400 flex items-center justify-center text-slate-950 font-black shadow-lg shadow-teal-500/20">
            <span className="text-base tracking-tighter">μD</span>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-sm sm:text-base text-white tracking-tight">MDEA</span>
              <span className="text-[11px] px-2 py-0.2 rounded bg-teal-500/10 text-teal-300 font-mono border border-teal-500/20">
                v2.4 Pro
              </span>
            </div>
            <p className="text-[11px] text-slate-400 font-medium hidden sm:block">
              Microfluidic Design & Experiment Advisor — <span className="text-teal-400/90 italic">“Do objetivo biológico à arquitetura microfluídica”</span>
            </p>
          </div>
        </div>

        {/* Top Right Quick Metrics & Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-xs">
            <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse" />
            <span className="text-slate-400">Chip Ativo:</span>
            <span className="font-mono text-teal-300 font-bold">{currentArch.code}</span>
            <span className="text-slate-600">|</span>
            <span className="font-mono text-slate-300">{experiment.flowRateUlMin} µL/min</span>
          </div>

          <button
            onClick={onExportReport}
            className="px-3 py-1.5 rounded-lg bg-teal-500 hover:bg-teal-400 text-slate-950 text-xs font-bold shadow-md transition-all flex items-center gap-1.5"
            title="Exportar Relatório Completo"
          >
            <Download className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Exportar Relatório</span>
          </button>

          <button
            onClick={onResetExperiment}
            className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-slate-200 border border-slate-800 transition-colors"
            title="Novo Experimento (Limpar)"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Navigation Tabs Scrollbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <nav className="flex items-center gap-1 overflow-x-auto py-1.5 scrollbar-thin">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onSelectTab(item.id)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-medium whitespace-nowrap transition-all ${
                  isActive
                    ? "bg-slate-800 text-teal-300 font-bold border border-teal-500/40 shadow-sm"
                    : "text-slate-400 hover:text-slate-200 hover:bg-slate-900/60"
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
                {item.badge && (
                  <span className="text-[9px] px-1.5 py-0.2 rounded-full bg-teal-500/20 text-teal-300 font-mono font-bold">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
};
