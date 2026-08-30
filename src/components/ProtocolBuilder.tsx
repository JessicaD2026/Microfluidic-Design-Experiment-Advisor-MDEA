import React, { useState } from "react";
import { ClipboardCheck, Download, Printer, CheckCircle2, AlertTriangle, Sparkles, Clock, Beaker, ArrowRight } from "lucide-react";
import { ExperimentState, AppTab } from "../types";
import { DEVICE_ARCHITECTURES } from "../data/architectures";
import { calculateFluidics } from "../utils/fluidicsMath";

interface ProtocolBuilderProps {
  experiment: ExperimentState;
  onUpdateExperiment: (updates: Partial<ExperimentState>) => void;
  onNavigateTab: (tab: AppTab) => void;
}

export const ProtocolBuilder: React.FC<ProtocolBuilderProps> = ({
  experiment,
  onUpdateExperiment,
  onNavigateTab,
}) => {
  const [completedSteps, setCompletedSteps] = useState<Record<string, boolean>>({});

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

  const toggleStep = (stepId: string) => {
    setCompletedSteps(prev => ({
      ...prev,
      [stepId]: !prev[stepId]
    }));
  };

  const protocolSteps = [
    {
      id: "step-1",
      title: "1. Preparação, Esterilização & Ativação de Superfície do Chip",
      duration: "45 min",
      criticalNotice: "Não usar autoclave em chips de PMMA ou COC (deformação térmica). Usar Isopropanol 70% filtrado.",
      details: [
        `Lavar canais e câmaras com Isopropanol 70% filtrado (0.22 µm) por 10 min.`,
        `Enxaguar com água Milli-Q estéril por 3 ciclos consecutivos.`,
        `Submeter o chip a tratamento de Plasma de Oxigênio (50W, 60s) para aumentar a hidrofilicidade dos canais e facilitar o preenchimento líquido sem formação de bolhas.`,
        `Expor a luz UV em câmara de fluxo laminar por 20 minutos.`
      ]
    },
    {
      id: "step-2",
      title: "2. Revestimento com Matriz Extracelular (ECM Coating)",
      duration: "1h 30min (ou overnight a 4°C)",
      criticalNotice: "Manter Matrigel / Colágeno estritamente em gelo antes da infusão para evitar polimerização prematura nos microcanais.",
      details: [
        `Diluir Colágeno Tipo I (100 µg/mL em PBS) ou Matrigel Growth Factor Reduced (1:30 em meio gelado).`,
        `Injetar lentamente ${fluidics.totalChipVolumeUl * 1.5} µL da solução de coating pelos canais de entrada com micropipeta P200 com ponteira estéril.`,
        `Incubar a 37°C / 5% CO2 por 1 hora para fixação proteica da matriz nos canais.`,
        `Lavar gentilmente com meio de cultura celular pré-aquecido antes da semeadura.`
      ]
    },
    {
      id: "step-3",
      title: "3. Semeadura Celular / Carregamento dos Microtumores 3D",
      duration: "30 min + 3h repouso estático",
      criticalNotice: "Manter o chip em repouso estático por 2 a 4 horas antes de ligar o fluxo para garantir adesão firme das células sem cisalhamento.",
      details: [
        `Preparar suspensão celular na densidade de 2.0 a 5.0 × 10⁶ células/mL (ou recuperar esferoides de 150–250 µm de placas ULA).`,
        `Inocular ${fluidics.chamberVolumeUl} µL por câmara (${experiment.numChambers} câmaras totais) através dos poços de acesso dedicados.`,
        `Verificar distribuição homogênea no microscópio invertido de contraste de fase.`,
        `Incubar em repouso a 37°C por 3 horas para ancoragem nos micropilares de retenção hidrodinâmica.`
      ]
    },
    {
      id: "step-4",
      title: "4. Purga de Bolhas (Debubbling) & Conexão do Sistema de Perfusão",
      duration: "20 min",
      criticalNotice: "Desgaseificar o meio de cultura a 37°C em banho-maria por 30 minutos antes do enchimento das seringas/reservatórios.",
      details: [
        `Preencher a tubulação (${experiment.pumpType === "peristaltic" ? "PharMed BPT" : "PTFE"}) com meio desgaseificado utilizando seringa auxiliar de priming.`,
        `Acoplar o Bubble Trap em linha imediatamente antes da porta de entrada do chip.`,
        `Conectar os conectores Luer-Lock / Slip-Tip com uma gota de meio visível na interface ('gota-a-gota') para eliminar qualquer menisco de ar.`,
        `Conectar a linha de saída ao frasco coletor de efluente ou ao circuito de recirculação fechado.`
      ]
    },
    {
      id: "step-5",
      title: "5. Regime Dinâmico de Perfusão & Adição dos Nanossistemas / Tratamentos",
      duration: `${experiment.durationHours} horas de ensaio contínuo`,
      criticalNotice: `Vazão calibrada em ${experiment.flowRateUlMin} µL/min gerando cisalhamento fisiológico de ${fluidics.wallShearStressDyneCm2} dyn/cm².`,
      details: [
        `Iniciar a bomba com rampa suave de aceleração (0.5 µL/min por 10 min até atingir ${experiment.flowRateUlMin} µL/min).`,
        `Inserir as formulações de teste (${experiment.treatmentType}) nos reservatórios dedicados.`,
        `Realizar coletas de alíquotas do efluente nos tempos $t = 6h, 24h, 48h, 72h$ para dosagem de metabólitos, LDH e liberação de citocinas.`,
        `Monitorar a integridade das conexões e a ausência de micro-bolhas a cada 24 horas.`
      ]
    },
    {
      id: "step-6",
      title: "6. Análise de Endpoints, Imunofluorescência & Fixação On-Chip",
      duration: "2h a 4h pós-perfusão",
      criticalNotice: "Não aspirar bruscamente pelo canal; perfundir reagentes a baixa vazão (0.5 µL/min) para não desprender o microtecido.",
      details: [
        `Interromper o fluxo da bomba e injetar solução LIVE/DEAD (Calceína-AM 2 µM + Iodeto de Propídio 4 µM) ou fixador PFA 4%.`,
        `Incubar por 30 minutos protegido da luz à temperatura ambiente.`,
        `Realizar imagiamento confocal Z-stack (fundo de vidro #1.5) capturando a profundidade de penetração dos nanossistemas e viabilidade do núcleo tumoral.`,
        `Aferir quantificação por citometria de imagem ou PCR após lise enzimática on-chip com Tripsina/Colagenase.`
      ]
    }
  ];

  const handleExportProtocol = () => {
    let md = `# PROTOCOLO EXPERIMENTAL PRELIMINAR — MDEA
**Projeto:** ${experiment.title || "Ensaio Microfluídico Organ-on-a-Chip"}
**Arquitetura:** ${currentArch.name} (${currentArch.code})
**Material do Chip:** ${experiment.chipMaterial}
**Duração do Ensaio:** ${experiment.durationHours} horas
**Vazão Calibrada:** ${experiment.flowRateUlMin} µL/min
**Tensão de Cisalhamento na Parede:** ${fluidics.wallShearStressDyneCm2} dyn/cm²
**Volume de Meio Total Necessário:** ${fluidics.totalPerfusionVolumeMl} mL
**Sistema de Bombeamento:** ${experiment.pumpType}

---

## Parâmetros Físicos do Dispositivo
- Câmaras: ${experiment.numChambers} câmaras de ${experiment.chamberDiameterMm} mm de diâmetro (${fluidics.chamberVolumeUl} µL/câmara)
- Dimensões do Canal Principal: ${experiment.channelWidthUm} µm (largura) x ${experiment.channelHeightUm} µm (altura)
- Número de Reynolds: ${fluidics.reynoldsNumber} (Laminar)
- Queda de Pressão: ${fluidics.pressureDropMbar} mbar

---

## Passos do Protocolo Laboratorial
`;

    protocolSteps.forEach((step) => {
      md += `\n### ${step.title}\n`;
      md += `*Tempo estimado:* ${step.duration}\n`;
      md += `*Alerta crítico:* ${step.criticalNotice}\n\n`;
      step.details.forEach((d) => {
        md += `- ${d}\n`;
      });
    });

    const blob = new Blob([md], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `Protocolo_MDEA_${currentArch.code}.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-8 max-w-6xl mx-auto pb-12">
      {/* Header Banner */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1.5 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-teal-500/10 text-teal-400 text-xs font-semibold border border-teal-500/20">
            MÓDULO 6: PROTOCOL BUILDER
          </div>
          <h1 className="text-2xl font-bold text-white">Protocolo Experimental Preliminar Personalizado</h1>
          <p className="text-xs sm:text-sm text-slate-300">
            Passo a passo detalhado para bancada cobrindo esterilização, tratamento de superfície, semeadura celular, purga de bolhas, regime de fluxo dinâmico e ensaios de viabilidade.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={handleExportProtocol}
            className="px-4 py-2.5 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-xs shadow-lg transition-all flex items-center gap-2"
          >
            <Download className="w-4 h-4" />
            Baixar Protocolo (.md)
          </button>
          <button
            onClick={() => window.print()}
            className="px-3.5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs border border-slate-700 transition-all flex items-center gap-1.5"
          >
            <Printer className="w-4 h-4 text-teal-400" />
            Imprimir
          </button>
        </div>
      </div>

      {/* Quick Summary Specs Badge Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-950 p-4 rounded-2xl border border-slate-800 text-xs">
        <div>
          <span className="text-slate-500 block text-[10px]">Dispositivo:</span>
          <span className="font-bold text-slate-100">{currentArch.code} — {currentArch.name}</span>
        </div>
        <div>
          <span className="text-slate-500 block text-[10px]">Vazão de Ensaio:</span>
          <span className="font-mono text-teal-300 font-bold">{experiment.flowRateUlMin} µL/min</span>
        </div>
        <div>
          <span className="text-slate-500 block text-[10px]">Cisalhamento Calculado:</span>
          <span className="font-mono text-emerald-400 font-bold">{fluidics.wallShearStressDyneCm2} dyn/cm²</span>
        </div>
        <div>
          <span className="text-slate-500 block text-[10px]">Volume Total de Meio:</span>
          <span className="font-mono text-cyan-300 font-bold">{fluidics.totalPerfusionVolumeMl} mL</span>
        </div>
      </div>

      {/* Step by Step Checklist */}
      <div className="space-y-4">
        {protocolSteps.map((step) => {
          const isDone = !!completedSteps[step.id];
          return (
            <div
              key={step.id}
              className={`rounded-2xl border p-5 transition-all space-y-3 ${
                isDone
                  ? "bg-teal-950/20 border-teal-500/40"
                  : "bg-slate-900/80 border-slate-800 hover:border-slate-750"
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3">
                  <button
                    onClick={() => toggleStep(step.id)}
                    className={`w-6 h-6 rounded-lg border mt-0.5 flex items-center justify-center transition-all ${
                      isDone
                        ? "bg-teal-500 border-teal-400 text-slate-950"
                        : "bg-slate-950 border-slate-700 hover:border-teal-500 text-transparent"
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4 stroke-[3]" />
                  </button>

                  <div>
                    <h3 className={`text-sm font-bold transition-all ${isDone ? "text-teal-200 line-through" : "text-white"}`}>
                      {step.title}
                    </h3>
                    <div className="flex items-center gap-3 text-xs text-slate-400 mt-0.5">
                      <span className="flex items-center gap-1 font-mono text-slate-300">
                        <Clock className="w-3.5 h-3.5 text-teal-400" /> {step.duration}
                      </span>
                    </div>
                  </div>
                </div>

                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-950 text-slate-400 border border-slate-800 shrink-0">
                  {isDone ? "Concluído na Bancada" : "Pendente"}
                </span>
              </div>

              {/* Critical Alert Warning Box */}
              <div className="p-3 rounded-xl bg-amber-950/30 border border-amber-800/40 text-amber-200 text-xs flex items-start gap-2.5">
                <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-amber-300">Ponto Crítico de Controle: </span>
                  {step.criticalNotice}
                </div>
              </div>

              {/* Step Sub-bullets */}
              <ul className="space-y-1.5 pl-9 text-xs text-slate-300 list-disc marker:text-teal-500">
                {step.details.map((detail, idx) => (
                  <li key={idx} className="leading-relaxed">
                    {detail}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </div>
  );
};
