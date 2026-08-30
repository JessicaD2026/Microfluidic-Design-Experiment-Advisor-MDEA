import React, { useState } from "react";
import { Gauge, Check, ArrowRight, ShieldAlert, Sparkles, Filter, Droplet, Layers } from "lucide-react";
import { PUMP_SYSTEMS, recommendPumpingSetup, PumpSystemInfo } from "../data/pumps";
import { ExperimentState, AppTab, PumpType } from "../types";

interface PumpAdvisorProps {
  experiment: ExperimentState;
  onUpdateExperiment: (updates: Partial<ExperimentState>) => void;
  onNavigateTab: (tab: AppTab) => void;
}

export const PumpAdvisor: React.FC<PumpAdvisorProps> = ({
  experiment,
  onUpdateExperiment,
  onNavigateTab,
}) => {
  const [recirculation, setRecirculation] = useState(experiment.perfusionRegime === "recirculating");
  const [precisionCritical, setPrecisionCritical] = useState(experiment.purpose === "formação de gradiente" || experiment.treatmentType === "nanossistemas");
  const [tubelessPreferred, setTubelessPreferred] = useState(false);
  const [selectedPump, setSelectedPump] = useState<PumpSystemInfo>(
    PUMP_SYSTEMS.find(p => p.id === experiment.pumpType) || PUMP_SYSTEMS[1]
  );

  const recommendation = recommendPumpingSetup({
    continuous: true,
    recirculation,
    durationHours: experiment.durationHours,
    multipleChannels: experiment.numChambers > 1,
    precisionCritical,
    tubelessPreferred,
  });

  const handleSelectPump = (pump: PumpSystemInfo) => {
    setSelectedPump(pump);
    onUpdateExperiment({
      pumpType: pump.id as PumpType,
    });
  };

  return (
    <div className="space-y-8 max-w-6xl mx-auto pb-12">
      {/* Header Banner */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1.5 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-teal-500/10 text-teal-400 text-xs font-semibold border border-teal-500/20">
            MÓDULO: PUMP & TUBING ADVISOR
          </div>
          <h1 className="text-2xl font-bold text-white">Sistemas de Bombeamento, Tubulações & Bubble Traps</h1>
          <p className="text-xs sm:text-sm text-slate-300">
            Recomenda o tipo de bomba ideal (Seringa, Peristáltica, Pressão ou Rocker), especificações de tubulação biocompatível, conectores e armadilhas de bolha para ensaios de longa duração.
          </p>
        </div>
      </div>

      {/* Decision Filters & Interactive Diagnostics */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 space-y-4">
        <h2 className="text-sm font-bold text-white flex items-center gap-2">
          <Filter className="w-4 h-4 text-teal-400" />
          Critérios de Perfusão para Recomendação Automatizada
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <button
            onClick={() => setRecirculation(!recirculation)}
            className={`p-3.5 rounded-xl border text-left transition-all ${
              recirculation
                ? "bg-teal-500/20 border-teal-500 text-teal-200 ring-1 ring-teal-500/30 font-semibold"
                : "bg-slate-950/60 border-slate-800 text-slate-400 hover:border-slate-700"
            }`}
          >
            <div className="flex items-center justify-between mb-1">
              <span className="font-bold text-slate-200">Recirculação Contínua</span>
              <span className="text-[10px] font-mono">{recirculation ? "ATIVADO" : "NÃO"}</span>
            </div>
            <p className="text-[11px] text-slate-400 font-normal">Reutilizar meio em circuito fechado preservando fatores secretados.</p>
          </button>

          <button
            onClick={() => setPrecisionCritical(!precisionCritical)}
            className={`p-3.5 rounded-xl border text-left transition-all ${
              precisionCritical
                ? "bg-teal-500/20 border-teal-500 text-teal-200 ring-1 ring-teal-500/30 font-semibold"
                : "bg-slate-950/60 border-slate-800 text-slate-400 hover:border-slate-700"
            }`}
          >
            <div className="flex items-center justify-between mb-1">
              <span className="font-bold text-slate-200">Alta Estabilidade (Pulseless)</span>
              <span className="text-[10px] font-mono">{precisionCritical ? "CRÍTICO" : "NORMAL"}</span>
            </div>
            <p className="text-[11px] text-slate-400 font-normal">Fluxo sem pulsação mecânica para gradientes e nanomedicinas.</p>
          </button>

          <button
            onClick={() => setTubelessPreferred(!tubelessPreferred)}
            className={`p-3.5 rounded-xl border text-left transition-all ${
              tubelessPreferred
                ? "bg-teal-500/20 border-teal-500 text-teal-200 ring-1 ring-teal-500/30 font-semibold"
                : "bg-slate-950/60 border-slate-800 text-slate-400 hover:border-slate-700"
            }`}
          >
            <div className="flex items-center justify-between mb-1">
              <span className="font-bold text-slate-200">Sem Tubulações (Tubeless)</span>
              <span className="text-[10px] font-mono">{tubelessPreferred ? "PREFERIDO" : "TUBOS OK"}</span>
            </div>
            <p className="text-[11px] text-slate-400 font-normal">Operação sem tubos externos via balancim basculante (Rocker).</p>
          </button>
        </div>

        {/* AI System Recommendation Box */}
        <div className="p-4 rounded-xl bg-gradient-to-r from-teal-950/60 via-slate-900 to-slate-950 border border-teal-500/40 text-xs text-slate-300 space-y-1.5">
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded bg-teal-500 text-slate-950 font-bold font-mono text-[10px]">
              RECOMENDAÇÃO TÉCNICA
            </span>
            <span className="font-bold text-white text-sm">
              {recommendation.primary.name}
            </span>
          </div>
          <p className="text-slate-300 leading-relaxed text-xs">{recommendation.rationale}</p>
        </div>
      </div>

      {/* Catalog of Pumps Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {PUMP_SYSTEMS.map((pump) => {
          const isSelected = selectedPump.id === pump.id;
          const isRecommended = recommendation.primary.id === pump.id;

          return (
            <div
              key={pump.id}
              onClick={() => handleSelectPump(pump)}
              className={`rounded-2xl p-5 border transition-all cursor-pointer space-y-4 ${
                isSelected
                  ? "bg-teal-950/30 border-teal-500 shadow-xl ring-1 ring-teal-500/40"
                  : "bg-slate-900/80 border-slate-800 hover:border-slate-700"
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                    {pump.category}
                  </span>
                  <h3 className="text-base font-bold text-white mt-1">{pump.name}</h3>
                </div>
                {isRecommended && (
                  <span className="px-2 py-0.5 rounded-full bg-emerald-500 text-slate-950 text-[10px] font-bold shrink-0">
                    Sugerida
                  </span>
                )}
              </div>

              <p className="text-xs text-slate-300 leading-relaxed">{pump.bestApplication}</p>

              {/* Specs Pill List */}
              <div className="space-y-1.5 text-[11px] pt-1">
                <div className="flex justify-between py-1 border-b border-slate-800">
                  <span className="text-slate-500">Faixa de Vazão:</span>
                  <span className="font-mono text-teal-300 font-medium">
                    {pump.flowRangeMinUlMin} a {pump.flowRangeMaxUlMin} µL/min
                  </span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-800">
                  <span className="text-slate-500">Pulsação Hidráulica:</span>
                  <span className="font-mono text-slate-200 capitalize">
                    {pump.pulsatility.replace("_", " ")}
                  </span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-800">
                  <span className="text-slate-500">Suporte a Recirculação:</span>
                  <span className="font-mono text-slate-200">
                    {pump.recirculationSupport ? "Sim (Circuito Fechado)" : "Não (Perfusão Aberta)"}
                  </span>
                </div>
              </div>

              {/* Hardware Tubing & Bubble Trap Recommendations */}
              <div className="space-y-2 pt-2 text-[11px]">
                <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
                  <span className="font-bold text-teal-400 block mb-0.5">Tubulação Biocompatível:</span>
                  <span className="text-slate-300">{pump.recommendedTubing}</span>
                </div>

                <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
                  <span className="font-bold text-cyan-400 block mb-0.5">Conectores Recomendados:</span>
                  <span className="text-slate-300">{pump.recommendedConnectors}</span>
                </div>

                <div className="p-2.5 rounded-lg bg-amber-950/30 border border-amber-800/40">
                  <span className="font-bold text-amber-300 block mb-0.5">Prevenção de Bolhas:</span>
                  <span className="text-amber-200/90">{pump.bubbleTrapAdvice}</span>
                </div>
              </div>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleSelectPump(pump);
                }}
                className={`w-full py-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                  isSelected
                    ? "bg-slate-800 text-slate-300 border border-slate-700"
                    : "bg-teal-500 hover:bg-teal-400 text-slate-950 shadow-md"
                }`}
              >
                {isSelected ? "Bomba Selecionada" : "Usar este Sistema"}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};
