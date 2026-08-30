import React from "react";
import { Activity, Gauge, Droplet, ArrowRight, ShieldCheck, AlertTriangle, HelpCircle, Layers } from "lucide-react";
import { ExperimentState, AppTab } from "../types";
import { calculateFluidics } from "../utils/fluidicsMath";

interface FluidicsCalculatorProps {
  experiment: ExperimentState;
  onUpdateExperiment: (updates: Partial<ExperimentState>) => void;
  onNavigateTab: (tab: AppTab) => void;
}

export const FluidicsCalculator: React.FC<FluidicsCalculatorProps> = ({
  experiment,
  onUpdateExperiment,
  onNavigateTab,
}) => {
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

  const viscosityPresets = [
    { label: "DMEM + 10% Soro (37°C)", viscosity: 0.90, desc: "Meio de cultura celular padrão aquecido" },
    { label: "Água Pura (20°C)", viscosity: 1.00, desc: "Calibração e testes de bancada" },
    { label: "Sangue Total Humano (37°C)", viscosity: 3.50, desc: "Ensaios hemorreológicos e trombose" },
    { label: "Precursor Hidrogel / Colágeno", viscosity: 2.20, desc: "Carregamento e injeção de matriz 3D" },
  ];

  return (
    <div className="space-y-8 max-w-6xl mx-auto pb-12">
      {/* Header */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1.5 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-teal-500/10 text-teal-400 text-xs font-semibold border border-teal-500/20">
            MÓDULO 4: FLOW & PERFUSION CALCULATOR
          </div>
          <h1 className="text-2xl font-bold text-white">Calculadora Fluidodinâmica Microfluídica</h1>
          <p className="text-xs sm:text-sm text-slate-300">
            Cálculo analítico em tempo real das equações fundamentais de Navier-Stokes para microcanais: Reynolds ($Re$), Tensão de Cisalhamento ($\tau$), Resistência Hidráulica ($R_h$), Queda de Pressão ($\Delta P$) e Tempo de Residência ($t$).
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => onNavigateTab("pumps")}
            className="px-4 py-2.5 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-xs shadow-lg transition-all flex items-center gap-2"
          >
            Configurar Bomba e Tubings
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Physics Cards Grid (Top Metrics) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Metric 1: Wall Shear Stress */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-lg space-y-2 relative overflow-hidden">
          <div className="text-[11px] text-slate-400 font-semibold uppercase tracking-wider flex items-center justify-between">
            <span>Tensão de Cisalhamento ($\tau$)</span>
            <Gauge className="w-4 h-4 text-teal-400" />
          </div>
          <div className="flex items-baseline gap-1.5">
            <span className="text-3xl font-black text-white font-mono">{fluidics.wallShearStressDyneCm2}</span>
            <span className="text-xs text-teal-400 font-mono font-medium">dyn/cm²</span>
          </div>
          <div className="text-[11px] text-slate-400 font-mono">
            {fluidics.wallShearStressPa} Pa ({fluidics.shearRateS1} s⁻¹)
          </div>
          <div className="pt-1 text-[10px] text-slate-500 font-mono">
            {"Fórmula: τ = (6 · μ · Q) / (w · h²)"}
          </div>
        </div>

        {/* Metric 2: Reynolds Number */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-lg space-y-2">
          <div className="text-[11px] text-slate-400 font-semibold uppercase tracking-wider flex items-center justify-between">
            <span>Número de Reynolds (Re)</span>
            <Activity className="w-4 h-4 text-cyan-400" />
          </div>
          <div className="flex items-baseline gap-1.5">
            <span className="text-3xl font-black text-cyan-300 font-mono">{fluidics.reynoldsNumber}</span>
            <span className="text-xs text-slate-400 font-medium">Adimensional</span>
          </div>
          <div className="text-[11px] font-semibold text-emerald-400 flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5" />
            Fluxo Estritamente Laminar (Re &lt;&lt; 1)
          </div>
          <div className="pt-1 text-[10px] text-slate-500 font-mono">
            {"Fórmula: Re = (ρ · v · Dh) / μ"}
          </div>
        </div>

        {/* Metric 3: Pressure Drop */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-lg space-y-2">
          <div className="text-[11px] text-slate-400 font-semibold uppercase tracking-wider flex items-center justify-between">
            <span>Queda de Pressão (ΔP)</span>
            <Layers className="w-4 h-4 text-indigo-400" />
          </div>
          <div className="flex items-baseline gap-1.5">
            <span className="text-3xl font-black text-indigo-300 font-mono">{fluidics.pressureDropMbar}</span>
            <span className="text-xs text-slate-400 font-mono font-medium">mbar</span>
          </div>
          <div className="text-[11px] text-slate-400 font-mono">
            {fluidics.pressureDropPa} Pa ({ (fluidics.pressureDropPa * 0.00750062).toFixed(2) } mmHg)
          </div>
          <div className="pt-1 text-[10px] text-slate-500 font-mono">
            {"Fórmula: ΔP = Q · Rh"}
          </div>
        </div>

        {/* Metric 4: Media Requirement */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-lg space-y-2">
          <div className="text-[11px] text-slate-400 font-semibold uppercase tracking-wider flex items-center justify-between">
            <span>Meio Total Necessário</span>
            <Droplet className="w-4 h-4 text-teal-400" />
          </div>
          <div className="flex items-baseline gap-1.5">
            <span className="text-3xl font-black text-teal-300 font-mono">{fluidics.totalPerfusionVolumeMl}</span>
            <span className="text-xs text-slate-400 font-medium">mL ({experiment.durationHours}h)</span>
          </div>
          <div className="text-[11px] text-slate-400 font-mono">
            Residência no Chip (t_res): {fluidics.residenceTimeSeconds} s
          </div>
          <div className="pt-1 text-[10px] text-slate-500 font-mono">
            {"Fórmula: V_total = Q · t"}
          </div>
        </div>
      </div>

      {/* Physiological Shear Stress Safety Banner */}
      <div className={`p-5 rounded-2xl border flex items-start gap-4 shadow-lg ${
        fluidics.physiologicalStatus.safetyRating === "optimal"
          ? "bg-emerald-950/40 border-emerald-500/60 text-emerald-200"
          : fluidics.physiologicalStatus.safetyRating === "acceptable"
          ? "bg-teal-950/40 border-teal-500/60 text-teal-200"
          : fluidics.physiologicalStatus.safetyRating === "stagnant"
          ? "bg-amber-950/40 border-amber-500/60 text-amber-200"
          : "bg-rose-950/40 border-rose-500/60 text-rose-200"
      }`}>
        <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800 shrink-0">
          {fluidics.physiologicalStatus.safetyRating === "optimal" && <ShieldCheck className="w-6 h-6 text-emerald-400" />}
          {fluidics.physiologicalStatus.safetyRating === "acceptable" && <Activity className="w-6 h-6 text-teal-400" />}
          {fluidics.physiologicalStatus.safetyRating === "stagnant" && <AlertTriangle className="w-6 h-6 text-amber-400" />}
          {fluidics.physiologicalStatus.safetyRating === "excessive" && <AlertTriangle className="w-6 h-6 text-rose-400" />}
        </div>
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <strong className="text-sm font-bold text-white">
              Avaliação de Fisiologia & Mecanobiologia:
            </strong>
            <span className="text-xs px-2 py-0.5 rounded font-mono font-bold uppercase bg-slate-950 border border-slate-700">
              {fluidics.physiologicalStatus.safetyRating}
            </span>
          </div>
          <p className="text-xs text-slate-200 leading-relaxed">
            {fluidics.physiologicalStatus.message}
          </p>
          <div className="text-[11px] text-slate-400 font-mono pt-0.5">
            {fluidics.physiologicalStatus.targetReference}
          </div>
        </div>
      </div>

      {/* Two Column Interactive Workbench */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Sliders & Parameter Inputs (7 Cols) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 space-y-5">
            <h3 className="text-sm font-semibold text-slate-100 flex items-center justify-between">
              <span>Parâmetros de Operação & Fluido</span>
              <span className="text-xs font-mono text-teal-400">Variáveis Dinâmicas</span>
            </h3>

            {/* Flow Rate Slider */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs text-slate-300">
                <span className="font-semibold text-slate-100">Vazão Volumétrica ($Q$):</span>
                <span className="font-mono text-teal-300 font-bold text-sm">{experiment.flowRateUlMin} µL/min</span>
              </div>
              <input
                type="range"
                min="0.05"
                max="25.0"
                step="0.05"
                value={experiment.flowRateUlMin}
                onChange={(e) => onUpdateExperiment({ flowRateUlMin: Number(e.target.value) })}
                className="w-full accent-teal-500 bg-slate-950 h-1.5 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                <span>0.05 µL/min (Intersticial lento)</span>
                <span>2.5 µL/min (Microtumores 3D)</span>
                <span>25.0 µL/min (Vascular arterial)</span>
              </div>
            </div>

            {/* Channel Width */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs text-slate-300">
                <span className="font-medium">Largura do Microcanal ($w$):</span>
                <span className="font-mono text-teal-300 font-bold">{experiment.channelWidthUm} µm</span>
              </div>
              <input
                type="range"
                min="50"
                max="2000"
                step="25"
                value={experiment.channelWidthUm}
                onChange={(e) => onUpdateExperiment({ channelWidthUm: Number(e.target.value) })}
                className="w-full accent-teal-500 bg-slate-950 h-1.5 rounded-lg cursor-pointer"
              />
            </div>

            {/* Channel Height */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs text-slate-300">
                <span className="font-medium">Altura do Microcanal ($h$):</span>
                <span className="font-mono text-teal-300 font-bold">{experiment.channelHeightUm} µm</span>
              </div>
              <input
                type="range"
                min="30"
                max="1000"
                step="10"
                value={experiment.channelHeightUm}
                onChange={(e) => onUpdateExperiment({ channelHeightUm: Number(e.target.value) })}
                className="w-full accent-teal-500 bg-slate-950 h-1.5 rounded-lg cursor-pointer"
              />
            </div>

            {/* Channel Length */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs text-slate-300">
                <span className="font-medium">Comprimento do Canal ($L$):</span>
                <span className="font-mono text-teal-300 font-bold">{experiment.channelLengthMm} mm</span>
              </div>
              <input
                type="range"
                min="2.0"
                max="80.0"
                step="1.0"
                value={experiment.channelLengthMm}
                onChange={(e) => onUpdateExperiment({ channelLengthMm: Number(e.target.value) })}
                className="w-full accent-teal-500 bg-slate-950 h-1.5 rounded-lg cursor-pointer"
              />
            </div>
          </div>

          {/* Viscosity Presets Card */}
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 space-y-3">
            <h3 className="text-sm font-semibold text-slate-100">Viscosidade Dinâmica do Meio de Perfusão ($\mu$)</h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {viscosityPresets.map((preset, idx) => {
                const isSelected = Math.abs(experiment.fluidViscosityCP - preset.viscosity) < 0.01;
                return (
                  <button
                    key={idx}
                    onClick={() => onUpdateExperiment({ fluidViscosityCP: preset.viscosity })}
                    className={`p-3 rounded-xl border text-left text-xs transition-all space-y-1 ${
                      isSelected
                        ? "bg-teal-500/20 border-teal-500 text-teal-200 ring-1 ring-teal-500/40"
                        : "bg-slate-950/60 border-slate-800 text-slate-300 hover:border-slate-700"
                    }`}
                  >
                    <div className="flex items-center justify-between font-semibold text-slate-100">
                      <span>{preset.label}</span>
                      <span className="font-mono text-teal-300">{preset.viscosity} cP</span>
                    </div>
                    <p className="text-[10px] text-slate-400">{preset.desc}</p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column: Analytical Formulas & Detailed Physics Table (5 Cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <HelpCircle className="w-4 h-4 text-teal-400" />
              Equações Físicas Aplicadas
            </h3>

            <div className="space-y-3 text-xs text-slate-300">
              {/* Box 1: Wall Shear Stress */}
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1 font-mono">
                <div className="text-teal-400 font-bold text-[11px]">Tensão de Cisalhamento na Parede (τ)</div>
                <div className="text-slate-100 text-xs font-semibold">{"τ = μ · (du/dy) = (6 · μ · Q) / (w · h²)"}</div>
                <div className="text-[10px] text-slate-400">
                  {`Onde μ = ${experiment.fluidViscosityCP} cP, Q = ${experiment.flowRateUlMin} µL/min, w = ${experiment.channelWidthUm} µm, h = ${experiment.channelHeightUm} µm.`}
                </div>
              </div>

              {/* Box 2: Reynolds Number */}
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1 font-mono">
                <div className="text-cyan-400 font-bold text-[11px]">Número de Reynolds (Re)</div>
                <div className="text-slate-100 text-xs font-semibold">{"Re = (ρ · v · Dh) / μ"}</div>
                <div className="text-[10px] text-slate-400">
                  {`Dh = 2wh / (w+h) = ${fluidics.hydraulicDiameterUm} µm, Velocidade média v = ${fluidics.meanVelocityMmS} mm/s.`}
                </div>
              </div>

              {/* Box 3: Hydraulic Resistance */}
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1 font-mono">
                <div className="text-indigo-400 font-bold text-[11px]">Resistência Hidráulica Retangular (Rh)</div>
                <div className="text-slate-100 text-[11px] font-semibold">{"Rh ≈ (12 · μ · L) / [w · h³ · (1 - 0.63 · (h/w))]"}</div>
                <div className="text-[10px] text-slate-400">
                  {`Rh = ${fluidics.hydraulicResistancePaSM3.toExponential(3)} Pa·s/m³.`}
                </div>
              </div>

              {/* Box 4: Residence Time */}
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1 font-mono">
                <div className="text-emerald-400 font-bold text-[11px]">Tempo de Residência (t_res)</div>
                <div className="text-slate-100 text-xs font-semibold">{`t = V_total / Q = ${fluidics.residenceTimeSeconds} segundos`}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
