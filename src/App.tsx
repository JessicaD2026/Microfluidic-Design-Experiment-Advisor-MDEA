import React, { useState } from "react";
import { NavigationHeader } from "./components/NavigationHeader";
import { ExperimentBuilder } from "./components/ExperimentBuilder";
import { DeviceFinder } from "./components/DeviceFinder";
import { DeviceDesigner } from "./components/DeviceDesigner";
import { FluidicsCalculator } from "./components/FluidicsCalculator";
import { BiologicalModelsCatalog } from "./components/BiologicalModelsCatalog";
import { PumpAdvisor } from "./components/PumpAdvisor";
import { ProtocolBuilder } from "./components/ProtocolBuilder";
import { LiteratureEvidence } from "./components/LiteratureEvidence";
import { AICopilotView } from "./components/AICopilotView";
import { AppTab, ExperimentState } from "./types";
import { DEVICE_ARCHITECTURES } from "./data/architectures";
import { calculateFluidics } from "./utils/fluidicsMath";
import { X, Printer, Download, Sparkles, CheckCircle2 } from "lucide-react";

const INITIAL_EXPERIMENT_STATE: ExperimentState = {
  title: "Triagem Dinâmica de Nanossistemas em Microtumores 3D de Mama",
  descriptionPrompt: "Quero avaliar a resposta de microtumores de câncer de mama a três nanossistemas sob perfusão durante 72 horas.",
  purpose: "tumor-on-a-chip",
  dimensionType: "3D",
  model3D: "microtumor derivado de paciente",
  cellPopulations: 2,
  selectedArchitectureId: "arch-05-microtumor-array",
  chipMaterial: "COC",
  numChambers: 12,
  chamberDiameterMm: 2.0,
  chamberHeightUm: 800,
  channelWidthUm: 600,
  channelHeightUm: 300,
  channelLengthMm: 25.0,
  membranePoreSizeUm: 0.4,
  flowRateUlMin: 2.5,
  fluidViscosityCP: 0.90,
  fluidDensityGcm3: 1.0,
  durationHours: 72,
  perfusionRegime: "continuous",
  targetShearStressDyne: 0.04,
  pumpType: "peristaltic",
  treatmentType: "nanossistemas",
  endpoints: [
    "Penetração profunda confocal dos nanossistemas fluorescentes",
    "Viabilidade celular LIVE/DEAD (Calceína-AM / Iodeto de Propídio)",
    "Liberação de VEGF e citotoxidade por LDH no efluente",
  ],
};

export function App() {
  const [activeTab, setActiveTab] = useState<AppTab>("builder");
  const [experiment, setExperiment] = useState<ExperimentState>(INITIAL_EXPERIMENT_STATE);
  const [showReportModal, setShowReportModal] = useState(false);

  const handleUpdateExperiment = (updates: Partial<ExperimentState>) => {
    setExperiment((prev) => ({
      ...prev,
      ...updates,
    }));
  };

  const handleResetExperiment = () => {
    if (window.confirm("Deseja reiniciar os parâmetros para o modelo padrão?")) {
      setExperiment(INITIAL_EXPERIMENT_STATE);
      setActiveTab("builder");
    }
  };

  const currentArch =
    DEVICE_ARCHITECTURES.find((a) => a.id === experiment.selectedArchitectureId) ||
    DEVICE_ARCHITECTURES[4];

  const fluidics = calculateFluidics({
    flowRateUlMin: experiment.flowRateUlMin,
    channelWidthUm: experiment.channelWidthUm,
    channelHeightUm: experiment.channelHeightUm,
    channelLengthMm: experiment.channelLengthMm,
    numChambers: experiment.numChambers,
    chamberDiameterMm: experiment.chamberDiameterMm,
    chamberHeightUm: experiment.chamberHeightUm,
    fluidViscosityCP: experiment.fluidViscosityCP,
    fluidDensityGcm3: experiment.fluidDensityGcm3,
    durationHours: experiment.durationHours,
    biologicalModelType: experiment.dimensionType,
  });

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-teal-500 selection:text-slate-950">
      {/* Top Fixed Navigation Header */}
      <NavigationHeader
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        experiment={experiment}
        onResetExperiment={handleResetExperiment}
        onExportReport={() => setShowReportModal(true)}
      />

      {/* Main Module Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 pt-6 sm:pt-8">
        {activeTab === "builder" && (
          <ExperimentBuilder
            experiment={experiment}
            onUpdateExperiment={handleUpdateExperiment}
            onNavigateTab={setActiveTab}
          />
        )}

        {activeTab === "finder" && (
          <DeviceFinder
            experiment={experiment}
            onUpdateExperiment={handleUpdateExperiment}
            onNavigateTab={setActiveTab}
          />
        )}

        {activeTab === "designer" && (
          <DeviceDesigner
            experiment={experiment}
            onUpdateExperiment={handleUpdateExperiment}
            onNavigateTab={setActiveTab}
          />
        )}

        {activeTab === "fluidics" && (
          <FluidicsCalculator
            experiment={experiment}
            onUpdateExperiment={handleUpdateExperiment}
            onNavigateTab={setActiveTab}
          />
        )}

        {activeTab === "models" && (
          <BiologicalModelsCatalog
            experiment={experiment}
            onUpdateExperiment={handleUpdateExperiment}
            onNavigateTab={setActiveTab}
          />
        )}

        {activeTab === "pumps" && (
          <PumpAdvisor
            experiment={experiment}
            onUpdateExperiment={handleUpdateExperiment}
            onNavigateTab={setActiveTab}
          />
        )}

        {activeTab === "protocol" && (
          <ProtocolBuilder
            experiment={experiment}
            onUpdateExperiment={handleUpdateExperiment}
            onNavigateTab={setActiveTab}
          />
        )}

        {activeTab === "evidence" && <LiteratureEvidence />}

        {activeTab === "copilot" && (
          <AICopilotView
            experiment={experiment}
            onUpdateExperiment={handleUpdateExperiment}
          />
        )}
      </main>

      {/* Executive Report Modal */}
      {showReportModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-4xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden">
            {/* Modal Header */}
            <div className="flex items-center justify-between p-5 border-b border-slate-800 bg-slate-950">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-teal-500 text-slate-950 font-bold flex items-center justify-center text-xs">
                  MDEA
                </div>
                <div>
                  <h2 className="text-base font-bold text-white">Relatório Técnico Executivo do Experimento</h2>
                  <p className="text-xs text-slate-400">Microfluidic Design & Experiment Advisor — Resumo Consolidado</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => window.print()}
                  className="px-3.5 py-1.5 rounded-lg bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-xs flex items-center gap-1.5 transition-all"
                >
                  <Printer className="w-3.5 h-3.5" />
                  Imprimir / Salvar PDF
                </button>
                <button
                  onClick={() => setShowReportModal(false)}
                  className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Modal Body */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6 text-xs text-slate-300">
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                <span className="text-[11px] font-mono text-teal-400 uppercase font-bold">1. Resumo do Projeto</span>
                <h3 className="text-lg font-bold text-white">{experiment.title}</h3>
                <p className="text-xs text-slate-300 leading-relaxed">{experiment.descriptionPrompt}</p>
              </div>

              {/* Specs Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                  <span className="text-[11px] font-mono text-teal-400 uppercase font-bold">2. Engenharia do Chip & CAD</span>
                  <div className="space-y-1">
                    <div className="flex justify-between py-1 border-b border-slate-850">
                      <span className="text-slate-400">Arquitetura Selecionada:</span>
                      <span className="font-bold text-slate-100">{currentArch.name} ({currentArch.code})</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-slate-850">
                      <span className="text-slate-400">Material do Substrato:</span>
                      <span className="font-mono text-teal-300 font-bold">{experiment.chipMaterial}</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-slate-850">
                      <span className="text-slate-400">Número de Câmaras:</span>
                      <span className="font-mono text-slate-200">{experiment.numChambers} câmaras ({experiment.chamberDiameterMm} mm $\varnothing$)</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-slate-850">
                      <span className="text-slate-400">Dimensões dos Microcanais:</span>
                      <span className="font-mono text-slate-200">{experiment.channelWidthUm} µm (L) × {experiment.channelHeightUm} µm (A)</span>
                    </div>
                    <div className="flex justify-between py-1">
                      <span className="text-slate-400">Volume Total Interno:</span>
                      <span className="font-mono text-teal-300 font-bold">{fluidics.totalChipVolumeUl} µL</span>
                    </div>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                  <span className="text-[11px] font-mono text-teal-400 uppercase font-bold">3. Parâmetros Fluidodinâmicos</span>
                  <div className="space-y-1">
                    <div className="flex justify-between py-1 border-b border-slate-850">
                      <span className="text-slate-400">Vazão Calibrada ($Q$):</span>
                      <span className="font-mono text-teal-300 font-bold">{experiment.flowRateUlMin} µL/min</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-slate-850">
                      <span className="text-slate-400">Tensão de Cisalhamento ($\tau$):</span>
                      <span className="font-mono text-emerald-400 font-bold">{fluidics.wallShearStressDyneCm2} dyn/cm²</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-slate-850">
                      <span className="text-slate-400">Número de Reynolds ($Re$):</span>
                      <span className="font-mono text-cyan-300 font-bold">{fluidics.reynoldsNumber} (Laminar Estrito)</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-slate-850">
                      <span className="text-slate-400">Queda de Pressão ($\Delta P$):</span>
                      <span className="font-mono text-slate-200">{fluidics.pressureDropMbar} mbar</span>
                    </div>
                    <div className="flex justify-between py-1">
                      <span className="text-slate-400">Meio Total Requerido:</span>
                      <span className="font-mono text-teal-300 font-bold">{fluidics.totalPerfusionVolumeMl} mL ({experiment.durationHours}h)</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Endpoints & Biological System */}
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                <span className="text-[11px] font-mono text-teal-400 uppercase font-bold">4. Readouts & Endpoints Analíticos</span>
                <ul className="list-disc list-inside space-y-1 text-slate-300">
                  {experiment.endpoints.map((ep, idx) => (
                    <li key={idx}>{ep}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
