import React, { useState } from "react";
import { Sliders, Download, Layers, ShieldAlert, Cpu, Sparkles, Check, ArrowRight, FileCode } from "lucide-react";
import { ExperimentState, ChipMaterial, AppTab } from "../types";
import { DEVICE_ARCHITECTURES } from "../data/architectures";
import { InteractiveChipCanvas } from "./InteractiveChipCanvas";
import { calculateFluidics } from "../utils/fluidicsMath";
import confetti from "canvas-confetti";

interface DeviceDesignerProps {
  experiment: ExperimentState;
  onUpdateExperiment: (updates: Partial<ExperimentState>) => void;
  onNavigateTab: (tab: AppTab) => void;
}

export const DeviceDesigner: React.FC<DeviceDesignerProps> = ({
  experiment,
  onUpdateExperiment,
  onNavigateTab,
}) => {
  const currentArch =
    DEVICE_ARCHITECTURES.find((a) => a.id === experiment.selectedArchitectureId) ||
    DEVICE_ARCHITECTURES[4];

  const [copiedCAD, setCopiedCAD] = useState(false);

  // Compute live geometric fluidic volumes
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

  const materialsInfo: { id: ChipMaterial; label: string; pros: string; drugAbsorption: "low" | "medium" | "high" }[] = [
    {
      id: "COC",
      label: "COC / COP (Copolímero de Olefina Cíclica)",
      pros: "Padrão-ouro para triagem de drogas. Zero adsorção hidrofóbica, alta transparência UV/óptica, moldável por injeção.",
      drugAbsorption: "low"
    },
    {
      id: "PDMS",
      label: "PDMS (Polidimetilsiloxano)",
      pros: "Excelente para prototipagem rápida e chips com deformação mecânica elástica. Alta permeabilidade a oxigênio/CO2.",
      drugAbsorption: "high"
    },
    {
      id: "Glass",
      label: "Vidro Borossilicato / Fundo #1.5",
      pros: "Inércia química absoluta, compatibilidade com microscopia de super-resolução TIRF e confocal profunda.",
      drugAbsorption: "low"
    },
    {
      id: "PMMA",
      label: "PMMA (Acrílico Termoplástico)",
      pros: "Usinagem CNC / corte a laser de baixo custo, rígido, ideal para manifolds e geradores de gradiente.",
      drugAbsorption: "medium"
    },
  ];

  const handleExportJSON = () => {
    const cadSpec = {
      specVersion: "MDEA-CAD-1.0",
      timestamp: new Date().toISOString(),
      architecture: {
        id: currentArch.id,
        code: currentArch.code,
        name: currentArch.name,
      },
      materials: {
        substrate: experiment.chipMaterial,
        bonding: "Plasma Oxigênio / Termo-compressão",
      },
      geometry: {
        numChambers: experiment.numChambers,
        chamberDiameterMm: experiment.chamberDiameterMm,
        chamberHeightUm: experiment.chamberHeightUm,
        chamberVolumeUl: fluidics.chamberVolumeUl,
        channelWidthUm: experiment.channelWidthUm,
        channelHeightUm: experiment.channelHeightUm,
        channelLengthMm: experiment.channelLengthMm,
        totalInternalVolumeUl: fluidics.totalChipVolumeUl,
      },
      fluidicsDesign: {
        recommendedFlowRateUlMin: experiment.flowRateUlMin,
        wallShearStressDyneCm2: fluidics.wallShearStressDyneCm2,
        reynoldsNumber: fluidics.reynoldsNumber,
        pressureDropMbar: fluidics.pressureDropMbar,
      }
    };

    const blob = new Blob([JSON.stringify(cadSpec, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `MDEA_Chip_${currentArch.code}_Dimensions.json`;
    a.click();
    URL.revokeObjectURL(url);

    confetti({ particleCount: 40, spread: 60, origin: { y: 0.8 } });
  };

  const handleCopyCADCoords = () => {
    const coords = `// MDEA Microfluidic CAD Script Parameters
const CHIP_CODE = "${currentArch.code}";
const NUM_CHAMBERS = ${experiment.numChambers};
const CHAMBER_DIAM_MM = ${experiment.chamberDiameterMm};
const CHAMBER_HEIGHT_UM = ${experiment.chamberHeightUm};
const CHANNEL_WIDTH_UM = ${experiment.channelWidthUm};
const CHANNEL_HEIGHT_UM = ${experiment.channelHeightUm};
const CHANNEL_LENGTH_MM = ${experiment.channelLengthMm};
const MATERIAL = "${experiment.chipMaterial}";
const VOL_TOTAL_UL = ${fluidics.totalChipVolumeUl};`;

    navigator.clipboard.writeText(coords);
    setCopiedCAD(true);
    setTimeout(() => setCopiedCAD(false), 2500);
  };

  return (
    <div className="space-y-8 max-w-6xl mx-auto pb-12">
      {/* Header */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1.5 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-teal-500/10 text-teal-400 text-xs font-semibold border border-teal-500/20">
            MÓDULO 3: DEVICE DESIGNER & DIMENSIONS
          </div>
          <h1 className="text-2xl font-bold text-white">Dimensionamento Paramétrico & Geometria do Chip</h1>
          <p className="text-xs sm:text-sm text-slate-300">
            Ajuste fino milimétrico e micrométrico das câmaras, canais e materiais. O sistema recalcula instantaneamente os volumes internos e o regime laminar.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={handleExportJSON}
            className="px-4 py-2.5 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-xs shadow-lg transition-all flex items-center gap-2"
          >
            <Download className="w-4 h-4" />
            Exportar Spec CAD (JSON)
          </button>
          <button
            onClick={handleCopyCADCoords}
            className="px-3.5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs border border-slate-700 transition-all flex items-center gap-1.5"
          >
            <FileCode className="w-4 h-4 text-teal-400" />
            {copiedCAD ? "Copiado!" : "Copiar Script"}
          </button>
        </div>
      </div>

      {/* Main 2-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Interactive Parametric Controls (7 Cols) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Material Selection Card */}
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 space-y-3">
            <h3 className="text-sm font-semibold text-slate-100 flex items-center gap-2">
              <Cpu className="w-4 h-4 text-teal-400" />
              1. Material do Substrato Microfluídico
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {materialsInfo.map((mat) => {
                const isSelected = experiment.chipMaterial === mat.id;
                return (
                  <button
                    key={mat.id}
                    onClick={() => onUpdateExperiment({ chipMaterial: mat.id })}
                    className={`p-3 rounded-xl border text-left text-xs transition-all space-y-1.5 ${
                      isSelected
                        ? "bg-teal-500/20 border-teal-500 text-teal-200 ring-1 ring-teal-500/40"
                        : "bg-slate-950/60 border-slate-800 text-slate-300 hover:border-slate-700"
                    }`}
                  >
                    <div className="flex items-center justify-between font-bold text-slate-100">
                      <span>{mat.id}</span>
                      {mat.drugAbsorption === "high" && (
                        <span className="text-[10px] px-1.5 py-0.2 rounded bg-amber-500/20 text-amber-300 font-normal">
                          Adsorve Hidrofóbicos
                        </span>
                      )}
                      {mat.drugAbsorption === "low" && (
                        <span className="text-[10px] px-1.5 py-0.2 rounded bg-emerald-500/20 text-emerald-300 font-normal">
                          Baixa Adsorção
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-slate-400 leading-tight">{mat.pros}</p>
                  </button>
                );
              })}
            </div>

            {experiment.chipMaterial === "PDMS" && (
              <div className="p-3 rounded-xl bg-amber-950/40 border border-amber-500/40 text-amber-300 text-xs flex items-start gap-2.5">
                <ShieldAlert className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="font-semibold block text-amber-200">Alerta Farmacológico (Adsorção em PDMS):</strong>
                  O PDMS absorve pequenas moléculas hidrofóbicas e drogas lipofílicas. Se estiver testando quimioterápicos ou nanomedicinas lipídicas, considere revestir com silicato/PVA ou optar por <span className="underline font-bold">COC (Copolímero de Olefina Cíclica)</span>.
                </div>
              </div>
            )}
          </div>

          {/* Dimensional Sliders Card */}
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 space-y-5">
            <h3 className="text-sm font-semibold text-slate-100 flex items-center gap-2">
              <Sliders className="w-4 h-4 text-teal-400" />
              2. Dimensões Físicas dos Canais & Câmaras
            </h3>

            <div className="space-y-4 text-xs">
              {/* Number of Chambers */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-slate-300">
                  <span className="font-medium">Número de Câmaras / Poços de Cultura:</span>
                  <span className="font-mono text-teal-300 font-bold">{experiment.numChambers} câmaras</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="32"
                  step="1"
                  value={experiment.numChambers}
                  onChange={(e) => onUpdateExperiment({ numChambers: Number(e.target.value) })}
                  className="w-full accent-teal-500 bg-slate-950 h-1.5 rounded-lg cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-slate-500">
                  <span>1 câmara (simples)</span>
                  <span>8 câmaras (padrão array)</span>
                  <span>32 câmaras (high-content)</span>
                </div>
              </div>

              {/* Chamber Diameter */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-slate-300">
                  <span className="font-medium">Diâmetro da Câmara ($\varnothing$):</span>
                  <span className="font-mono text-teal-300 font-bold">{experiment.chamberDiameterMm} mm</span>
                </div>
                <input
                  type="range"
                  min="0.5"
                  max="6.0"
                  step="0.1"
                  value={experiment.chamberDiameterMm}
                  onChange={(e) => onUpdateExperiment({ chamberDiameterMm: Number(e.target.value) })}
                  className="w-full accent-teal-500 bg-slate-950 h-1.5 rounded-lg cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-slate-500">
                  <span>0.5 mm (micro-esferoides)</span>
                  <span>2.0 mm (padrão)</span>
                  <span>6.0 mm (organoides macro)</span>
                </div>
              </div>

              {/* Chamber Height */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-slate-300">
                  <span className="font-medium">Altura da Câmara (h_chamber):</span>
                  <span className="font-mono text-teal-300 font-bold">{experiment.chamberHeightUm} µm</span>
                </div>
                <input
                  type="range"
                  min="100"
                  max="1500"
                  step="50"
                  value={experiment.chamberHeightUm}
                  onChange={(e) => onUpdateExperiment({ chamberHeightUm: Number(e.target.value) })}
                  className="w-full accent-teal-500 bg-slate-950 h-1.5 rounded-lg cursor-pointer"
                />
              </div>

              {/* Main Channel Width */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-slate-300">
                  <span className="font-medium">Largura do Canal Principal (w):</span>
                  <span className="font-mono text-teal-300 font-bold">{experiment.channelWidthUm} µm</span>
                </div>
                <input
                  type="range"
                  min="100"
                  max="1500"
                  step="50"
                  value={experiment.channelWidthUm}
                  onChange={(e) => onUpdateExperiment({ channelWidthUm: Number(e.target.value) })}
                  className="w-full accent-teal-500 bg-slate-950 h-1.5 rounded-lg cursor-pointer"
                />
              </div>

              {/* Main Channel Height */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-slate-300">
                  <span className="font-medium">Altura do Canal Principal (h):</span>
                  <span className="font-mono text-teal-300 font-bold">{experiment.channelHeightUm} µm</span>
                </div>
                <input
                  type="range"
                  min="50"
                  max="800"
                  step="25"
                  value={experiment.channelHeightUm}
                  onChange={(e) => onUpdateExperiment({ channelHeightUm: Number(e.target.value) })}
                  className="w-full accent-teal-500 bg-slate-950 h-1.5 rounded-lg cursor-pointer"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Visualizer & Calculated Specifications (5 Cols) */}
        <div className="lg:col-span-5 space-y-6">
          {/* Live Interactive Visualizer */}
          <div className="space-y-2">
            <span className="text-xs font-semibold text-slate-300">Pré-visualização 2D / 3D do Design:</span>
            <InteractiveChipCanvas
              architecture={currentArch}
              numChambers={experiment.numChambers}
              chamberDiameterMm={experiment.chamberDiameterMm}
              channelWidthUm={experiment.channelWidthUm}
              channelHeightUm={experiment.channelHeightUm}
              flowRateUlMin={experiment.flowRateUlMin}
            />
          </div>

          {/* Real-Time Geometry Spec Table */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-3">
            <h3 className="text-xs font-bold text-teal-300 uppercase tracking-wider flex items-center justify-between">
              <span>Especificação Geométrica Calculada</span>
              <span className="font-mono text-slate-400 font-normal">Auto-Calculado</span>
            </h3>

            <div className="space-y-2 text-xs divide-y divide-slate-800">
              <div className="flex justify-between py-1.5">
                <span className="text-slate-400">Arquitetura Selecionada</span>
                <span className="font-semibold text-slate-100 font-mono">{currentArch.code}</span>
              </div>
              <div className="flex justify-between py-1.5">
                <span className="text-slate-400">Volume por Câmara</span>
                <span className="font-semibold text-teal-300 font-mono">{fluidics.chamberVolumeUl} µL</span>
              </div>
              <div className="flex justify-between py-1.5">
                <span className="text-slate-400">Volume Interno Total do Chip</span>
                <span className="font-semibold text-teal-300 font-mono">{fluidics.totalChipVolumeUl} µL</span>
              </div>
              <div className="flex justify-between py-1.5">
                <span className="text-slate-400">Diâmetro Hidráulico (Dh)</span>
                <span className="font-semibold text-slate-200 font-mono">{fluidics.hydraulicDiameterUm} µm</span>
              </div>
              <div className="flex justify-between py-1.5">
                <span className="text-slate-400">Tipo de Fluxo</span>
                <span className="font-semibold text-emerald-400 font-mono">Laminar Estrito (Re = {fluidics.reynoldsNumber})</span>
              </div>
              <div className="flex justify-between py-1.5">
                <span className="text-slate-400">Tempo de Residência no Chip (t_res)</span>
                <span className="font-semibold text-slate-200 font-mono">{fluidics.residenceTimeSeconds} s</span>
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={() => onNavigateTab("fluidics")}
                className="w-full py-2.5 rounded-xl bg-teal-500/20 hover:bg-teal-500/30 text-teal-300 font-bold text-xs border border-teal-500/40 transition-all flex items-center justify-center gap-2"
              >
                Abrir na Calculadora Fluidodinâmica
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
