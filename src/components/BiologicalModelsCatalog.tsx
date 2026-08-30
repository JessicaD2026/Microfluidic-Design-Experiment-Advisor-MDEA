import React, { useState } from "react";
import { Dna, ArrowRight, Layers, Sparkles, Clock, DollarSign, Activity, CheckCircle2 } from "lucide-react";
import { BIOLOGICAL_MODEL_PRESETS } from "../data/biologicalModels";
import { BiologicalModelPreset, ExperimentState, AppTab } from "../types";
import { DEVICE_ARCHITECTURES } from "../data/architectures";

interface BiologicalModelsCatalogProps {
  experiment: ExperimentState;
  onUpdateExperiment: (updates: Partial<ExperimentState>) => void;
  onNavigateTab: (tab: AppTab) => void;
}

export const BiologicalModelsCatalog: React.FC<BiologicalModelsCatalogProps> = ({
  experiment,
  onUpdateExperiment,
  onNavigateTab,
}) => {
  const [selectedModel, setSelectedModel] = useState<BiologicalModelPreset>(BIOLOGICAL_MODEL_PRESETS[0]);
  const [selectedTierIndex, setSelectedTierIndex] = useState<number>(1);

  const activeTier = selectedModel.complexityTiers[selectedTierIndex] || selectedModel.complexityTiers[0];

  const handleApplyPreset = (model: BiologicalModelPreset) => {
    // Map architecture to one of our ARCH-01..07
    let archId = "arch-01-single-chamber";
    if (activeTier.architecture.includes("ARCH-05") || activeTier.architecture.toLowerCase().includes("microtumor")) {
      archId = "arch-05-microtumor-array";
    } else if (activeTier.architecture.includes("ARCH-03") || activeTier.architecture.toLowerCase().includes("membrane")) {
      archId = "arch-03-membrane-barrier";
    } else if (activeTier.architecture.includes("ARCH-02") || activeTier.architecture.toLowerCase().includes("co-culture")) {
      archId = "arch-02-dual-chamber";
    } else if (activeTier.architecture.includes("ARCH-07") || activeTier.architecture.toLowerCase().includes("stretch")) {
      archId = "arch-07-stretchable-organ";
    } else if (activeTier.architecture.includes("ARCH-04") || activeTier.architecture.toLowerCase().includes("gradient")) {
      archId = "arch-04-gradient-generator";
    }

    const arch = DEVICE_ARCHITECTURES.find((a) => a.id === archId) || DEVICE_ARCHITECTURES[0];

    onUpdateExperiment({
      title: `${model.organ} — ${activeTier.label.split(":")[0]}`,
      purpose: model.id.includes("tumor") ? "tumor-on-a-chip" : model.id.includes("gut") ? "gut-on-a-chip" : "liver-on-a-chip" as any,
      dimensionType: "3D",
      cellPopulations: Math.min(4, Math.max(1, activeTier.cellComposition.length)) as any,
      cellTypes: activeTier.cellComposition,
      selectedArchitectureId: arch.id,
      flowRateUlMin: arch.typicalFlowRateUlMin,
      targetShearStressDyne: arch.typicalShearStressDyne,
      numChambers: arch.defaultDimensions.numChambers,
      chamberDiameterMm: arch.defaultDimensions.chamberDiameterMm,
      chamberHeightUm: arch.defaultDimensions.chamberHeightUm,
      channelWidthUm: arch.defaultDimensions.channelWidthUm,
      channelHeightUm: arch.defaultDimensions.channelHeightUm,
      membranePoreSizeUm: arch.defaultDimensions.membranePoreSizeUm || 0.4,
      endpoints: [
        "Viabilidade celular e integridade da barreira",
        "Penetração / depuração sob fluxo dinâmico",
        "Quantificação de biomarcadores específicos no efluente",
      ],
    });
  };

  const getTierBadge = (tier: string) => {
    switch (tier) {
      case "simple":
        return "bg-slate-800 text-slate-300 border-slate-700";
      case "intermediate":
        return "bg-cyan-500/20 text-cyan-300 border-cyan-500/40";
      case "advanced":
        return "bg-teal-500/20 text-teal-300 border-teal-500/40";
      case "complex":
        return "bg-purple-500/20 text-purple-300 border-purple-500/40";
      default:
        return "bg-slate-800 text-slate-300 border-slate-700";
    }
  };

  return (
    <div className="space-y-8 max-w-6xl mx-auto pb-12">
      {/* Header Banner */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1.5 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-teal-500/10 text-teal-400 text-xs font-semibold border border-teal-500/20">
            MÓDULO 5: BIOLOGICAL MODELS & COMPLEXITY TIERS
          </div>
          <h1 className="text-2xl font-bold text-white">Modelos Biológicos Organ-on-a-Chip</h1>
          <p className="text-xs sm:text-sm text-slate-300">
            Biblioteca de órgãos biomiméticos com escalonamento de complexidade progressiva (Simples $\rightarrow$ Intermediário $\rightarrow$ Avançado $\rightarrow$ Complexo) com composição celular, matriz extracelular e arquiteturas recomendadas.
          </p>
        </div>
      </div>

      {/* Organ Selector Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
        {BIOLOGICAL_MODEL_PRESETS.map((model) => {
          const isSelected = selectedModel.id === model.id;
          return (
            <button
              key={model.id}
              onClick={() => {
                setSelectedModel(model);
                setSelectedTierIndex(0);
              }}
              className={`p-4 rounded-xl border text-left transition-all space-y-2 ${
                isSelected
                  ? "bg-teal-500/20 border-teal-500 text-teal-200 ring-1 ring-teal-500/40 shadow-lg"
                  : "bg-slate-900/80 border-slate-800 text-slate-300 hover:border-slate-700 hover:bg-slate-900"
              }`}
            >
              <div className="flex items-center justify-between">
                <Dna className={`w-5 h-5 ${isSelected ? "text-teal-400" : "text-slate-500"}`} />
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-950 font-mono text-slate-400">
                  {model.complexityTiers.length} Níveis
                </span>
              </div>
              <div>
                <div className="font-bold text-xs text-white">{model.organ}</div>
                <div className="text-[10px] text-slate-400 truncate">{model.subsystem}</div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Detailed Card with Tier Selector */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-800">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 rounded bg-teal-500/10 text-teal-400 font-mono font-bold text-xs border border-teal-500/20">
                {selectedModel.subsystem}
              </span>
              <span className="text-xs text-slate-400 font-medium">{selectedModel.application}</span>
            </div>
            <h2 className="text-xl font-bold text-white mt-1">{selectedModel.organ}</h2>
          </div>

          <button
            onClick={() => {
              handleApplyPreset(selectedModel);
              onNavigateTab("designer");
            }}
            className="px-5 py-3 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-xs shadow-lg transition-all flex items-center justify-center gap-2 shrink-0"
          >
            Carregar este Modelo no Experimento
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Complexity Tiers Selector Strip */}
        <div className="space-y-3">
          <div className="text-xs font-semibold text-slate-300">Selecione o Nível de Complexidade Biológica:</div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {selectedModel.complexityTiers.map((tier, idx) => {
              const isSelected = selectedTierIndex === idx;
              return (
                <button
                  key={tier.tier}
                  onClick={() => setSelectedTierIndex(idx)}
                  className={`p-4 rounded-xl border text-left transition-all space-y-2 ${
                    isSelected
                      ? "bg-teal-500/20 border-teal-500 text-teal-200 ring-1 ring-teal-500/40"
                      : "bg-slate-950/60 border-slate-800 text-slate-400 hover:border-slate-700"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${getTierBadge(tier.tier)} uppercase`}>
                      {tier.tier}
                    </span>
                    <span className="text-[10px] text-slate-400 font-mono">
                      Fisiol.: {"★".repeat(tier.physiologicalScore)}
                    </span>
                  </div>
                  <div className="font-bold text-xs text-slate-100 line-clamp-1">{tier.label.split(":")[1] || tier.label}</div>
                  <p className="text-[11px] text-slate-400 leading-tight line-clamp-2">{tier.description}</p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Detailed Tier Breakdown Specs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
          {/* Cell Composition */}
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
            <span className="text-xs font-bold text-teal-300 flex items-center gap-1.5">
              <Dna className="w-4 h-4 text-teal-400" /> Linhagens & Populações Celulares
            </span>
            <ul className="space-y-1.5 text-xs text-slate-300">
              {activeTier.cellComposition.map((c, i) => (
                <li key={i} className="flex items-start gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-teal-400 mt-1 shrink-0"></span>
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Matrix & Architecture */}
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
            <span className="text-xs font-bold text-cyan-300 flex items-center gap-1.5">
              <Layers className="w-4 h-4 text-cyan-400" /> Matriz Extracelular & Arquitetura
            </span>
            <div className="space-y-2 text-xs text-slate-300">
              <div>
                <span className="text-slate-500 block text-[10px]">Arquitetura de Chip:</span>
                <span className="font-mono text-teal-300 font-semibold">{activeTier.architecture}</span>
              </div>
              <div>
                <span className="text-slate-500 block text-[10px]">Matriz Requerida:</span>
                <span className="text-slate-200">{activeTier.matrix}</span>
              </div>
              <div>
                <span className="text-slate-500 block text-[10px]">Regime de Fluxo:</span>
                <span className="text-slate-200">{activeTier.flowRegime}</span>
              </div>
            </div>
          </div>

          {/* Effort & Cost Ratings */}
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
            <span className="text-xs font-bold text-emerald-300 flex items-center gap-1.5">
              <Activity className="w-4 h-4 text-emerald-400" /> Complexidade & Recursos
            </span>
            <div className="space-y-2 text-xs text-slate-300">
              <div className="flex justify-between items-center py-1 border-b border-slate-850">
                <span className="text-slate-400 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-slate-500" /> Tempo Hands-on:
                </span>
                <span className="font-mono font-bold text-slate-100">{activeTier.handsOnTimeHours} horas</span>
              </div>
              <div className="flex justify-between items-center py-1 border-b border-slate-850">
                <span className="text-slate-400 flex items-center gap-1">
                  <DollarSign className="w-3.5 h-3.5 text-slate-500" /> Custo Estimado:
                </span>
                <span className="font-mono font-bold text-amber-300">{"$".repeat(activeTier.costScore)}</span>
              </div>
              <div className="flex justify-between items-center py-1">
                <span className="text-slate-400">Relevância Fisiológica:</span>
                <span className="font-mono font-bold text-emerald-400">{activeTier.physiologicalScore} / 5</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
