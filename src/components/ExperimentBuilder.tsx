import React, { useState } from "react";
import { Sparkles, ArrowRight, CheckCircle2, FlaskConical, Layers, Users, Clock, AlertCircle, RefreshCw } from "lucide-react";
import { ExperimentState, PurposeCategory, BioModel2D, BioModel3D, CellPopulations, AppTab } from "../types";
import { DEVICE_ARCHITECTURES } from "../data/architectures";

interface ExperimentBuilderProps {
  experiment: ExperimentState;
  onUpdateExperiment: (updates: Partial<ExperimentState>) => void;
  onNavigateTab: (tab: AppTab) => void;
}

const PURPOSE_OPTIONS: { id: PurposeCategory; label: string; group: string }[] = [
  // 1. Modelos Gerais
  { id: "cultivo celular", label: "Cultivo Celular Monocamada", group: "Cultura Básica" },
  { id: "co-cultura", label: "Co-Cultura Celular", group: "Cultura Básica" },
  { id: "modelo de barreira", label: "Modelo de Barreira Tecidual", group: "Barreiras Fisiológicas" },
  { id: "formação de gradiente", label: "Formação de Gradiente Químico", group: "Dinâmica & Triagem" },
  { id: "migração/invasão", label: "Migração / Invasão Celular 3D", group: "Dinâmica & Triagem" },
  { id: "angiogênese", label: "Angiogênese & Brotamento Capilar", group: "Dinâmica & Triagem" },
  { id: "toxicidade", label: "Toxicidade Aguda / Citotoxicidade", group: "Screening Farmacológico" },
  { id: "triagem de ativos", label: "Triagem de Ativos & Fármacos", group: "Screening Farmacológico" },
  { id: "triagem de nanossistemas", label: "Triagem de Nanossistemas & Nanomedicinas", group: "Screening Farmacológico" },
  { id: "farmacocinética", label: "Farmacocinética & ADMET On-Chip", group: "Screening Farmacológico" },
  // 2. Microtecidos & Esferoides
  { id: "microtumores", label: "Microtumores 3D", group: "Microtecidos 3D" },
  { id: "organoides", label: "Organoides Derivados de Células-Tronco", group: "Microtecidos 3D" },
  { id: "mini-órgãos", label: "Mini-Órgãos Bioengenheirados", group: "Microtecidos 3D" },
  // 3. Organ-on-a-Chip Específicos
  { id: "tumor-on-a-chip", label: "Tumor-on-a-Chip", group: "Organ-on-a-Chip" },
  { id: "gut-on-a-chip", label: "Gut-on-a-Chip (Intestino)", group: "Organ-on-a-Chip" },
  { id: "liver-on-a-chip", label: "Liver-on-a-Chip (Fígado)", group: "Organ-on-a-Chip" },
  { id: "lung-on-a-chip", label: "Lung-on-a-Chip (Pulmão/Alvéolo)", group: "Organ-on-a-Chip" },
  { id: "bone-on-a-chip", label: "Bone-on-a-Chip (Osso/Medula)", group: "Organ-on-a-Chip" },
  { id: "skin-on-a-chip", label: "Skin-on-a-Chip (Pele/Epiderme)", group: "Organ-on-a-Chip" },
  { id: "BBB-on-a-chip", label: "BBB-on-a-Chip (Barreira Hematoencefálica)", group: "Organ-on-a-Chip" },
  { id: "multi-organ-on-a-chip", label: "Multi-Organ-on-a-Chip (Sistêmico)", group: "Organ-on-a-Chip" },
];

const MODELS_2D: BioModel2D[] = [
  "monocamada",
  "cultura em canal",
  "cultura sobre membrana",
  "interface líquido-líquido",
  "interface ar-líquido"
];

const MODELS_3D: BioModel3D[] = [
  "esferoide",
  "organoide",
  "hidrogel",
  "scaffold",
  "matriz extracelular",
  "tecido reconstruído",
  "explante",
  "biópsia",
  "microtumor derivado de paciente"
];

const PROMPT_PRESETS = [
  "Quero avaliar a resposta de microtumores de câncer de mama a três nanossistemas sob perfusão durante 72 horas.",
  "Modelo de barreira intestinal (Gut-on-a-chip) com Caco-2 e endotélio vascular sob fluxo contínuo de 1.5 µL/min.",
  "Triagem dose-resposta de quimioterápico com geração de gradiente contínuo em 5 concentrações simultâneas.",
  "Barreira hematoencefálica (BBB-on-a-chip) com endotélio, pericitos e astrócitos avaliando translocação de anticorpos."
];

export const ExperimentBuilder: React.FC<ExperimentBuilderProps> = ({
  experiment,
  onUpdateExperiment,
  onNavigateTab,
}) => {
  const [naturalPrompt, setNaturalPrompt] = useState(experiment.descriptionPrompt || "");
  const [isParsingAI, setIsParsingAI] = useState(false);
  const [aiMessage, setAiMessage] = useState<string | null>(null);

  // Match the recommended architecture based on current tree selections
  const getAutoRecommendedArchitecture = () => {
    const { purpose, dimensionType, cellPopulations, treatmentType } = experiment;

    if (purpose === "tumor-on-a-chip" || purpose === "microtumores" || treatmentType === "nanossistemas") {
      return DEVICE_ARCHITECTURES.find(a => a.id === "arch-05-microtumor-array") || DEVICE_ARCHITECTURES[0];
    }
    if (purpose === "gut-on-a-chip" || purpose === "BBB-on-a-chip" || purpose === "modelo de barreira" || purpose === "skin-on-a-chip") {
      return DEVICE_ARCHITECTURES.find(a => a.id === "arch-03-membrane-chip") || DEVICE_ARCHITECTURES[0];
    }
    if (purpose === "lung-on-a-chip") {
      return DEVICE_ARCHITECTURES.find(a => a.id === "arch-07-pneumatic-stretch") || DEVICE_ARCHITECTURES[2];
    }
    if (purpose === "formação de gradiente" || purpose === "toxicidade") {
      return DEVICE_ARCHITECTURES.find(a => a.id === "arch-04-gradient-generator") || DEVICE_ARCHITECTURES[0];
    }
    if (purpose === "multi-organ-on-a-chip" || purpose === "farmacocinética") {
      return DEVICE_ARCHITECTURES.find(a => a.id === "arch-06-multi-organ") || DEVICE_ARCHITECTURES[0];
    }
    if (cellPopulations === 2 || purpose === "co-cultura") {
      return DEVICE_ARCHITECTURES.find(a => a.id === "arch-02-dual-chamber") || DEVICE_ARCHITECTURES[1];
    }
    return DEVICE_ARCHITECTURES.find(a => a.id === "arch-01-single-chamber") || DEVICE_ARCHITECTURES[0];
  };

  const currentRecArch = getAutoRecommendedArchitecture();

  const handleAITranslate = async () => {
    if (!naturalPrompt.trim()) return;
    setIsParsingAI(true);
    setAiMessage(null);

    try {
      const res = await fetch("/api/ai/parse-intent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: naturalPrompt }),
      });

      const json = await res.json();
      if (json.success && json.data) {
        const d = json.data;
        onUpdateExperiment({
          title: d.title || experiment.title,
          descriptionPrompt: naturalPrompt,
          purpose: d.purpose || experiment.purpose,
          dimensionType: d.dimensionType === "2D" ? "2D" : "3D",
          model2D: d.dimensionType === "2D" ? (d.biologicalModel as BioModel2D) : undefined,
          model3D: d.dimensionType === "3D" ? (d.biologicalModel as BioModel3D) : undefined,
          cellPopulations: (d.cellPopulations || 1) as CellPopulations,
          selectedArchitectureId: d.suggestedArchitecture || currentRecArch.id,
          durationHours: d.durationHours || 72,
          targetShearStressDyne: d.targetShearStressDyne || 0.05,
          pumpType: d.recommendedPump || "peristaltic",
          endpoints: d.endpoints && d.endpoints.length > 0 ? d.endpoints : experiment.endpoints,
        });

        setAiMessage("Objetivo biológico traduzido com sucesso para requisitos de engenharia microfluídica!");
      }
    } catch (err: any) {
      console.error(err);
      setAiMessage("Erro ao conectar com a IA. Configurações padrão mantidas.");
    } finally {
      setIsParsingAI(false);
    }
  };

  return (
    <div className="space-y-8 max-w-6xl mx-auto pb-12">
      {/* Header Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-slate-900 via-slate-850 to-slate-900 border border-slate-800 p-6 md:p-8 shadow-2xl">
        <div className="absolute -right-12 -bottom-12 w-64 h-64 rounded-full bg-teal-500/10 blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/10 text-teal-400 text-xs font-semibold tracking-wide border border-teal-500/20">
            <Sparkles className="w-3.5 h-3.5" />
            MÓDULO 1: EXPERIMENT BUILDER
          </div>
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-white">
            Do Objetivo Biológico à Arquitetura Microfluídica
          </h1>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            Descreva seu objetivo em linguagem natural ou navegue pelo formulário inteligente em árvore. A plataforma traduzirá as necessidades da sua célula em parâmetros exatos de microcanais, cisalhamento, regime de perfusão e protocolo experimental.
          </p>
        </div>
      </div>

      {/* Section 1: Natural Language AI Input Box */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 sm:p-6 shadow-xl space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-teal-500/20 text-teal-400 flex items-center justify-center font-bold">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-slate-100">Entrada Rápida por Linguagem Natural</h2>
              <p className="text-xs text-slate-400">O pesquisador não precisa saber qual chip procurar; a IA extrai os requisitos.</p>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <div className="relative">
            <textarea
              value={naturalPrompt}
              onChange={(e) => setNaturalPrompt(e.target.value)}
              placeholder="Exemplo: Quero avaliar a resposta de microtumores de câncer de mama a três nanossistemas sob perfusão durante 72 horas."
              rows={3}
              className="w-full rounded-xl bg-slate-950/80 border border-slate-700/80 p-4 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-teal-500/50 focus:border-teal-500 transition-all resize-none font-sans"
            />
            <button
              onClick={handleAITranslate}
              disabled={isParsingAI || !naturalPrompt.trim()}
              className="absolute bottom-3 right-3 px-4 py-2 rounded-lg bg-gradient-to-r from-teal-500 to-emerald-500 text-slate-950 text-xs font-bold shadow-lg hover:from-teal-400 hover:to-emerald-400 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              {isParsingAI ? (
                <>
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  Traduzindo com IA...
                </>
              ) : (
                <>
                  <Sparkles className="w-3.5 h-3.5" />
                  Construir com IA
                </>
              )}
            </button>
          </div>

          {/* Quick Presets Chips */}
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <span className="text-[11px] text-slate-400 font-medium">Exemplos rápidos:</span>
            {PROMPT_PRESETS.map((preset, idx) => (
              <button
                key={idx}
                onClick={() => setNaturalPrompt(preset)}
                className="text-[11px] px-2.5 py-1 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700/80 transition-colors text-left truncate max-w-xs"
                title={preset}
              >
                {preset}
              </button>
            ))}
          </div>

          {aiMessage && (
            <div className="p-3 rounded-lg bg-teal-950/60 border border-teal-500/40 text-teal-300 text-xs flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0" />
              <span>{aiMessage}</span>
            </div>
          )}
        </div>
      </div>

      {/* Section 2: Interactive Smart Decision Tree */}
      <div className="space-y-6">
        <div className="border-b border-slate-800 pb-3">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <FlaskConical className="w-5 h-5 text-teal-400" />
            Formulário em Árvore: Seleção Sistemática do Experimento
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Defina as 3 etapas biológicas fundamentais para determinar a arquitetura microfluídica ideal.
          </p>
        </div>

        {/* ETAPA A: Qual é a finalidade? */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 space-y-4">
          <div className="flex items-center gap-2.5">
            <span className="w-6 h-6 rounded-full bg-teal-500 text-slate-950 font-mono font-bold text-xs flex items-center justify-center">
              A
            </span>
            <div>
              <h3 className="text-sm font-semibold text-slate-100">ETAPA A — Qual é a finalidade biológica?</h3>
              <p className="text-xs text-slate-400">Selecione o objetivo funcional ou o órgão a ser reproduzido.</p>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5">
            {PURPOSE_OPTIONS.map((item) => {
              const isSelected = experiment.purpose === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onUpdateExperiment({ purpose: item.id })}
                  className={`p-3 rounded-xl text-left text-xs transition-all border ${
                    isSelected
                      ? "bg-teal-500/20 border-teal-500 text-teal-200 font-semibold shadow-md ring-1 ring-teal-500/30"
                      : "bg-slate-950/60 border-slate-800/80 text-slate-300 hover:border-slate-700 hover:bg-slate-850"
                  }`}
                >
                  <div className="text-[10px] text-slate-500 mb-0.5">{item.group}</div>
                  <div className="truncate capitalize">{item.label}</div>
                </button>
              );
            })}
          </div>
        </div>

        {/* ETAPA B: Modelo Biológico (2D vs 3D) */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 space-y-5">
          <div className="flex items-center gap-2.5">
            <span className="w-6 h-6 rounded-full bg-teal-500 text-slate-950 font-mono font-bold text-xs flex items-center justify-center">
              B
            </span>
            <div>
              <h3 className="text-sm font-semibold text-slate-100">ETAPA B — Modelo Biológico</h3>
              <p className="text-xs text-slate-400">Escolha a conformação tridimensional e o arranjo tecidual.</p>
            </div>
          </div>

          {/* 2D vs 3D Dimension Selector */}
          <div className="grid grid-cols-2 gap-4">
            <button
              onClick={() => onUpdateExperiment({ dimensionType: "2D", model2D: "monocamada" })}
              className={`p-4 rounded-xl border text-left transition-all ${
                experiment.dimensionType === "2D"
                  ? "bg-cyan-950/40 border-cyan-500 text-cyan-200 ring-1 ring-cyan-500/30"
                  : "bg-slate-950/60 border-slate-800 text-slate-400 hover:border-slate-700"
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="font-bold text-sm text-slate-100">Cultura 2D</span>
                <span className="text-[10px] px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 font-mono">Planar</span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Monocamadas aderentes em fundo plano, canais endoteliais laminares ou interfaces sobre membranas porosas.
              </p>
            </button>

            <button
              onClick={() => onUpdateExperiment({ dimensionType: "3D", model3D: "microtumor derivado de paciente" })}
              className={`p-4 rounded-xl border text-left transition-all ${
                experiment.dimensionType === "3D"
                  ? "bg-teal-950/40 border-teal-500 text-teal-200 ring-1 ring-teal-500/30"
                  : "bg-slate-950/60 border-slate-800 text-slate-400 hover:border-slate-700"
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="font-bold text-sm text-slate-100">Cultura 3D & Microtecidos</span>
                <span className="text-[10px] px-2 py-0.5 rounded bg-teal-500/20 text-teal-300 font-mono">Tridimensional</span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Esferoides, organoides, hidrogéis de colágeno/matrigel, scaffolds, biópsias e microtumores de pacientes.
              </p>
            </button>
          </div>

          {/* Sub-model selector */}
          <div className="pt-2">
            <span className="text-xs font-semibold text-slate-300 block mb-2.5">
              Sub-configuração do Modelo {experiment.dimensionType}:
            </span>
            <div className="flex flex-wrap gap-2">
              {experiment.dimensionType === "2D"
                ? MODELS_2D.map((m) => (
                    <button
                      key={m}
                      onClick={() => onUpdateExperiment({ model2D: m })}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all capitalize border ${
                        experiment.model2D === m
                          ? "bg-cyan-500 text-slate-950 font-bold border-cyan-400 shadow-sm"
                          : "bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700"
                      }`}
                    >
                      {m}
                    </button>
                  ))
                : MODELS_3D.map((m) => (
                    <button
                      key={m}
                      onClick={() => onUpdateExperiment({ model3D: m })}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all capitalize border ${
                        experiment.model3D === m
                          ? "bg-teal-500 text-slate-950 font-bold border-teal-400 shadow-sm"
                          : "bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700"
                      }`}
                    >
                      {m}
                    </button>
                  ))}
            </div>
          </div>
        </div>

        {/* ETAPA C: Número de Populações Celulares */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 space-y-4">
          <div className="flex items-center gap-2.5">
            <span className="w-6 h-6 rounded-full bg-teal-500 text-slate-950 font-mono font-bold text-xs flex items-center justify-center">
              C
            </span>
            <div>
              <h3 className="text-sm font-semibold text-slate-100">ETAPA C — Número de Populações Celulares</h3>
              <p className="text-xs text-slate-400">Define se o dispositivo precisa de compartimentos isolados para co-cultura.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              {
                count: 1,
                title: "1 População Celular",
                arch: "Câmara Única / Monocultura",
                desc: "Ideal para cultivo puro, triagem direta de citotoxicidade ou esferoides homogêneos.",
              },
              {
                count: 2,
                title: "2 Populações (Co-Cultura)",
                arch: "Câmaras Paralelas / Membrana",
                desc: "Co-cultura direta/indireta (ex: Tumor + Fibroblasto ou Epitélio + Endotélio).",
              },
              {
                count: 3,
                title: "3+ Populações Celulares",
                arch: "Arquitetura Multicâmara / Multi-Órgão",
                desc: "Microambiente complexo (Tumor + Estroma + Endotélio + Células Imunes).",
              },
            ].map((pop) => (
              <button
                key={pop.count}
                onClick={() => onUpdateExperiment({ cellPopulations: pop.count as CellPopulations })}
                className={`p-4 rounded-xl border text-left transition-all ${
                  experiment.cellPopulations === pop.count
                    ? "bg-teal-500/20 border-teal-500 text-teal-200 ring-1 ring-teal-500/30"
                    : "bg-slate-950/60 border-slate-800 text-slate-300 hover:border-slate-700"
                }`}
              >
                <div className="flex items-center gap-2 mb-1">
                  <Users className="w-4 h-4 text-teal-400" />
                  <span className="font-bold text-sm text-slate-100">{pop.title}</span>
                </div>
                <div className="text-xs font-mono text-teal-400 font-semibold mb-1">{pop.arch}</div>
                <p className="text-[11px] text-slate-400 leading-relaxed">{pop.desc}</p>
              </button>
            ))}
          </div>
        </div>

        {/* ETAPA D: Perfusão & Duração Experimental */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 space-y-4">
          <div className="flex items-center gap-2.5">
            <span className="w-6 h-6 rounded-full bg-teal-500 text-slate-950 font-mono font-bold text-xs flex items-center justify-center">
              D
            </span>
            <div>
              <h3 className="text-sm font-semibold text-slate-100">ETAPA D — Duração do Ensaio & Tipo de Tratamento</h3>
              <p className="text-xs text-slate-400">Parâmetros essenciais para dimensionamento do reservatório de meio e escolha da bomba.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {/* Duration Selector */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-teal-400" />
                Duração Experimental:
              </label>
              <select
                value={experiment.durationHours}
                onChange={(e) => onUpdateExperiment({ durationHours: Number(e.target.value) })}
                className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2.5 text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-teal-500"
              >
                <option value={24}>24 horas (Ensaio Curto / Citotox Agudo)</option>
                <option value={48}>48 horas (Triagem Convencional)</option>
                <option value={72}>72 horas (Padrão Microtumores / Nanossistemas)</option>
                <option value={120}>5 dias / 120 horas (Diferenciação)</option>
                <option value={168}>7 dias / 168 horas (Organ-on-a-Chip Longo)</option>
                <option value={336}>14 dias (Barreiras Maduras TEER)</option>
              </select>
            </div>

            {/* Treatment Type */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300">Tipo de Ativo / Exposição:</label>
              <select
                value={experiment.treatmentType}
                onChange={(e) => onUpdateExperiment({ treatmentType: e.target.value as any })}
                className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2.5 text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-teal-500"
              >
                <option value="nanossistemas">Triagem de Nanossistemas (Lipossomas, Poliméricos, Sílica)</option>
                <option value="fármacos">Fármacos / Quimioterápicos Pequenas Moléculas</option>
                <option value="anticorpos">Anticorpos Monoclonais / Imunoterapia</option>
                <option value="toxinas">Toxinas Ambientais / Cosméticos</option>
                <option value="nenhum">Apenas Fisiologia / Mecanobiologia sem Droga</option>
              </select>
            </div>

            {/* Perfusion Mode */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300">Regime de Perfusão:</label>
              <select
                value={experiment.perfusionRegime}
                onChange={(e) => onUpdateExperiment({ perfusionRegime: e.target.value as any })}
                className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2.5 text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-teal-500"
              >
                <option value="continuous">Perfusão Contínua Unidirecional (Single-pass)</option>
                <option value="recirculating">Recirculação em Circuito Fechado</option>
                <option value="intermittent">Perfusão Intermitente (Pulsos periódicos)</option>
                <option value="static_transient">Estático com Troca Periódica</option>
              </select>
            </div>
          </div>
        </div>

        {/* Section 3: Live Recommendation Card */}
        <div className="bg-gradient-to-br from-teal-950/80 via-slate-900 to-slate-950 border-2 border-teal-500/60 rounded-2xl p-6 shadow-2xl space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 rounded-md bg-teal-500 text-slate-950 font-mono font-bold text-xs">
                ARQUITETURA RECOMENDADA
              </span>
              <span className="text-xs text-teal-300 font-medium">Mapeamento Direto do Objetivo Biológico</span>
            </div>
            <div className="text-xs font-mono text-slate-400">
              Taxa de Compatibilidade: <span className="text-emerald-400 font-bold">96%</span>
            </div>
          </div>

          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pt-2">
            <div className="space-y-2">
              <div className="flex items-center gap-2.5">
                <h3 className="text-xl font-bold text-white">{currentRecArch.name}</h3>
                <span className="text-xs px-2 py-0.5 rounded bg-slate-800 font-mono text-slate-300 border border-slate-700">
                  {currentRecArch.code}
                </span>
              </div>
              <p className="text-xs text-slate-300 max-w-2xl leading-relaxed">
                {currentRecArch.description}
              </p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {currentRecArch.tags.map((tag, idx) => (
                  <span key={idx} className="text-[10px] px-2 py-0.5 rounded bg-teal-900/50 text-teal-200 border border-teal-700/50">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-2.5 shrink-0 w-full md:w-auto">
              <button
                onClick={() => {
                  onUpdateExperiment({ selectedArchitectureId: currentRecArch.id });
                  onNavigateTab("designer");
                }}
                className="px-5 py-3 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-xs shadow-lg transition-all flex items-center justify-center gap-2"
              >
                Abrir no Device Designer & CAD
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => {
                  onUpdateExperiment({ selectedArchitectureId: currentRecArch.id });
                  onNavigateTab("protocol");
                }}
                className="px-4 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs border border-slate-700 transition-all flex items-center justify-center gap-1.5"
              >
                Ver Protocolo Preliminar
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
