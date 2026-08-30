import React, { useState } from "react";
import { Check, Filter, Info, ArrowRight, BookOpen, Layers, ShieldCheck } from "lucide-react";
import { DEVICE_ARCHITECTURES } from "../data/architectures";
import { DeviceArchitecture, ExperimentState, AppTab } from "../types";
import { InteractiveChipCanvas } from "./InteractiveChipCanvas";

interface DeviceFinderProps {
  experiment: ExperimentState;
  onUpdateExperiment: (updates: Partial<ExperimentState>) => void;
  onNavigateTab: (tab: AppTab) => void;
}

export const DeviceFinder: React.FC<DeviceFinderProps> = ({
  experiment,
  onUpdateExperiment,
  onNavigateTab,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [previewArch, setPreviewArch] = useState<DeviceArchitecture>(
    DEVICE_ARCHITECTURES.find(a => a.id === experiment.selectedArchitectureId) || DEVICE_ARCHITECTURES[4]
  );

  const categories = [
    { id: "all", label: "Todas as Famílias" },
    { id: "Cultura Básica & Triagem", label: "Cultura & Citotox" },
    { id: "Co-Cultura & Interação Estroma", label: "Co-Cultura & Estroma" },
    { id: "Modelos de Barreira Fisiológica", label: "Barreiras (Gut/BBB/Lung)" },
    { id: "Gradientes & Dose-Resposta", label: "Gradientes & Quimiotaxia" },
    { id: "Microtumores 3D & Screening de Alto Conteúdo", label: "Microtumores 3D" },
    { id: "Farmacocinética & ADME On-a-Chip", label: "Multi-Órgãos & ADMET" },
    { id: "Mecanobiologia & Órgãos Dinâmicos", label: "Estiramento Mecânico" },
  ];

  const filteredArchitectures = selectedCategory === "all"
    ? DEVICE_ARCHITECTURES
    : DEVICE_ARCHITECTURES.filter(a => a.category === selectedCategory);

  const handleSelectArchitecture = (arch: DeviceArchitecture) => {
    setPreviewArch(arch);
    onUpdateExperiment({
      selectedArchitectureId: arch.id,
      numChambers: arch.defaultDimensions.numChambers,
      chamberDiameterMm: arch.defaultDimensions.chamberDiameterMm,
      chamberHeightUm: arch.defaultDimensions.chamberHeightUm,
      channelWidthUm: arch.defaultDimensions.channelWidthUm,
      channelHeightUm: arch.defaultDimensions.channelHeightUm,
      channelLengthMm: arch.defaultDimensions.channelLengthMm,
      membranePoreSizeUm: arch.defaultDimensions.membranePoreSizeUm || 0.4,
      flowRateUlMin: arch.typicalFlowRateUlMin,
      pumpType: arch.recommendedPump,
    });
  };

  return (
    <div className="space-y-8 max-w-6xl mx-auto pb-12">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl">
        <div className="space-y-1.5 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-teal-500/10 text-teal-400 text-xs font-semibold border border-teal-500/20">
            MÓDULO 2: DEVICE FINDER
          </div>
          <h1 className="text-2xl font-bold text-white">Famílias de Arquiteturas Microfluídicas</h1>
          <p className="text-xs sm:text-sm text-slate-300">
            Apresentamos famílias universais de dispositivos e princípios de design físico, permitindo a transição do objetivo biológico para a engenharia de microcanais.
          </p>
        </div>

        {/* Selected Arch Quick Indicator */}
        <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 flex items-center gap-3 shrink-0">
          <div className="w-10 h-10 rounded-lg bg-teal-500/20 text-teal-400 font-mono font-bold flex items-center justify-center text-xs">
            {previewArch.code}
          </div>
          <div>
            <div className="text-[10px] text-slate-400">Em Visualização Ativa:</div>
            <div className="text-xs font-bold text-slate-100">{previewArch.name}</div>
          </div>
        </div>
      </div>

      {/* Interactive Visualizer Canvas for the Previewed Architecture */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold text-slate-200 flex items-center gap-2">
            <Layers className="w-4 h-4 text-teal-400" />
            Diagrama Esquemático & Dinâmica de Escoamento
          </h2>
          <span className="text-xs font-mono text-slate-400">
            {previewArch.evidenceStudiesCount} Estudos Científicos Indexados
          </span>
        </div>

        <InteractiveChipCanvas
          architecture={previewArch}
          numChambers={previewArch.defaultDimensions.numChambers}
          chamberDiameterMm={previewArch.defaultDimensions.chamberDiameterMm}
          channelWidthUm={previewArch.defaultDimensions.channelWidthUm}
          channelHeightUm={previewArch.defaultDimensions.channelHeightUm}
          flowRateUlMin={previewArch.typicalFlowRateUlMin}
        />
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-thin">
        <Filter className="w-4 h-4 text-slate-500 shrink-0 ml-1" />
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all border ${
              selectedCategory === cat.id
                ? "bg-teal-500 text-slate-950 font-bold border-teal-400 shadow-sm"
                : "bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700"
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Architecture Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filteredArchitectures.map((arch) => {
          const isSelected = experiment.selectedArchitectureId === arch.id;
          const isPreviewing = previewArch.id === arch.id;

          return (
            <div
              key={arch.id}
              onClick={() => setPreviewArch(arch)}
              className={`rounded-2xl p-5 border transition-all cursor-pointer space-y-4 ${
                isSelected
                  ? "bg-teal-950/30 border-teal-500 shadow-lg ring-1 ring-teal-500/40"
                  : isPreviewing
                  ? "bg-slate-900 border-slate-600 shadow-md"
                  : "bg-slate-900/70 border-slate-800 hover:border-slate-700 hover:bg-slate-900"
              }`}
            >
              {/* Header */}
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded bg-teal-500/10 text-teal-400 font-mono font-bold text-xs border border-teal-500/20">
                      {arch.code}
                    </span>
                    <span className="text-[11px] text-slate-400 font-medium">{arch.category}</span>
                  </div>
                  <h3 className="text-base font-bold text-white mt-1">{arch.name}</h3>
                  <div className="text-xs text-teal-300 font-medium">{arch.subtitle}</div>
                </div>

                {isSelected && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-teal-500 text-slate-950 text-[10px] font-bold">
                    <Check className="w-3 h-3" /> Selecionado
                  </span>
                )}
              </div>

              {/* ASCII / Schematic Preview Box */}
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 font-mono text-[11px] text-teal-400/90 whitespace-pre overflow-x-auto leading-tight">
                {arch.asciiDiagram.trim()}
              </div>

              {/* Description */}
              <p className="text-xs text-slate-300 leading-relaxed">
                {arch.description}
              </p>

              {/* Recommended For List */}
              <div className="space-y-1.5">
                <div className="text-[11px] font-semibold text-slate-400">Indicada para:</div>
                <div className="flex flex-wrap gap-1.5">
                  {arch.recommendedFor.map((rec, i) => (
                    <span key={i} className="text-[10px] px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
                      {rec}
                    </span>
                  ))}
                </div>
              </div>

              {/* Advantages & Limitations Toggles */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 text-[11px]">
                <div className="p-2.5 rounded-lg bg-emerald-950/30 border border-emerald-800/40 text-emerald-300 space-y-1">
                  <span className="font-bold flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> Vantagens
                  </span>
                  <ul className="list-disc list-inside space-y-0.5 text-[10px] text-emerald-200/90">
                    {arch.advantages.slice(0, 2).map((adv, i) => (
                      <li key={i}>{adv}</li>
                    ))}
                  </ul>
                </div>

                <div className="p-2.5 rounded-lg bg-rose-950/20 border border-rose-800/30 text-rose-300 space-y-1">
                  <span className="font-bold flex items-center gap-1">
                    <Info className="w-3.5 h-3.5 text-rose-400" /> Limitações
                  </span>
                  <ul className="list-disc list-inside space-y-0.5 text-[10px] text-rose-200/90">
                    {arch.limitations.slice(0, 2).map((lim, i) => (
                      <li key={i}>{lim}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-between gap-3 pt-2 border-t border-slate-800">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleSelectArchitecture(arch);
                  }}
                  className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                    isSelected
                      ? "bg-slate-800 text-slate-300 border border-slate-700"
                      : "bg-teal-500 hover:bg-teal-400 text-slate-950 shadow-md"
                  }`}
                >
                  {isSelected ? "Arquitetura Ativa" : "Selecionar para este Experimento"}
                </button>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleSelectArchitecture(arch);
                    onNavigateTab("designer");
                  }}
                  className="px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium border border-slate-700 transition-colors flex items-center gap-1"
                  title="Configurar Dimensões e CAD"
                >
                  <span>Ajustar Dimensões</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
