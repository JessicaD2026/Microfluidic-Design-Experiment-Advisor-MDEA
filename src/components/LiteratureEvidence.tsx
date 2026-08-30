import React, { useState } from "react";
import { BookOpen, ExternalLink, Filter, ShieldCheck, CheckCircle2, Layers, Search, FlaskConical } from "lucide-react";
import { LITERATURE_EVIDENCE } from "../data/literatureEvidence";
import { LiteratureEvidenceItem, EvidenceLevel } from "../types";

export const LiteratureEvidence: React.FC = () => {
  const [selectedLevel, setSelectedLevel] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredEvidence = LITERATURE_EVIDENCE.filter((item) => {
    const matchesLevel = selectedLevel === "all" || item.evidenceLevel === selectedLevel;
    const matchesSearch =
      searchQuery === "" ||
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.organModel.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.journal.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.chipMaterial.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesLevel && matchesSearch;
  });

  const getBadgeStyle = (level: EvidenceLevel) => {
    switch (level) {
      case "high":
        return "bg-emerald-500/20 text-emerald-300 border-emerald-500/40";
      case "intermediate":
        return "bg-amber-500/20 text-amber-300 border-amber-500/40";
      case "experimental":
        return "bg-cyan-500/20 text-cyan-300 border-cyan-500/40";
      case "simulation":
        return "bg-slate-700/40 text-slate-300 border-slate-600/40";
    }
  };

  const getLevelLabel = (level: EvidenceLevel) => {
    switch (level) {
      case "high":
        return "🟢 Alta Evidência (Validação Experimental Robusta)";
      case "intermediate":
        return "🟡 Evidência Intermediária (Prova de Conceito)";
      case "experimental":
        return "🔵 Experimental (Estudo Pioneiro)";
      case "simulation":
        return "⚪ Simulação In Silico / CFD";
    }
  };

  return (
    <div className="space-y-8 max-w-6xl mx-auto pb-12">
      {/* Header Banner */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1.5 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-teal-500/10 text-teal-400 text-xs font-semibold border border-teal-500/20">
            MÓDULO 7: LITERATURE & EVIDENCE BASE
          </div>
          <h1 className="text-2xl font-bold text-white">Evidências Científicas & Parâmetros Validados</h1>
          <p className="text-xs sm:text-sm text-slate-300">
            Base de dados de publicações em periódicos de alto impacto (Nature, Lab on a Chip, Biomaterials) com classificação por Nível de Evidência e extração de dados geométricos reais.
          </p>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Buscar por órgão, autor, revista ou material..."
            className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-3.5 py-2 text-xs text-slate-200 placeholder:text-slate-500 focus:outline-none focus:ring-1 focus:ring-teal-500"
          />
        </div>

        {/* Level Filters */}
        <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
          <button
            onClick={() => setSelectedLevel("all")}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all border ${
              selectedLevel === "all"
                ? "bg-teal-500 text-slate-950 font-bold border-teal-400"
                : "bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700"
            }`}
          >
            Todos ({LITERATURE_EVIDENCE.length})
          </button>
          <button
            onClick={() => setSelectedLevel("high")}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all border ${
              selectedLevel === "high"
                ? "bg-emerald-500 text-slate-950 font-bold border-emerald-400"
                : "bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700"
            }`}
          >
            🟢 Alta
          </button>
          <button
            onClick={() => setSelectedLevel("intermediate")}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all border ${
              selectedLevel === "intermediate"
                ? "bg-amber-500 text-slate-950 font-bold border-amber-400"
                : "bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700"
            }`}
          >
            🟡 Intermediária
          </button>
          <button
            onClick={() => setSelectedLevel("experimental")}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all border ${
              selectedLevel === "experimental"
                ? "bg-cyan-500 text-slate-950 font-bold border-cyan-400"
                : "bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700"
            }`}
          >
            🔵 Experimental
          </button>
          <button
            onClick={() => setSelectedLevel("simulation")}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all border ${
              selectedLevel === "simulation"
                ? "bg-slate-300 text-slate-950 font-bold border-slate-200"
                : "bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700"
            }`}
          >
            ⚪ Simulação
          </button>
        </div>
      </div>

      {/* Studies List Grid */}
      <div className="space-y-4">
        {filteredEvidence.map((study) => (
          <div
            key={study.id}
            className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 hover:border-slate-700 transition-all space-y-4"
          >
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${getBadgeStyle(study.evidenceLevel)}`}>
                    {getLevelLabel(study.evidenceLevel)}
                  </span>
                  <span className="text-xs font-bold text-teal-400 font-mono">
                    {study.architectureCode}
                  </span>
                  <span className="text-xs text-slate-400">
                    {study.journal} ({study.year})
                  </span>
                </div>

                <h3 className="text-base font-bold text-white pt-1">{study.title}</h3>
                <div className="text-xs text-slate-400">{study.authors}</div>
              </div>

              <a
                href={study.pdfUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium border border-slate-700 shrink-0 transition-colors"
              >
                <span>DOI / Artigo</span>
                <ExternalLink className="w-3.5 h-3.5 text-teal-400" />
              </a>
            </div>

            {/* Structured Biological & Fluidic Data Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 bg-slate-950 p-3.5 rounded-xl border border-slate-800/80 text-xs">
              <div>
                <span className="text-slate-500 block text-[10px]">Modelo Biológico:</span>
                <span className="font-semibold text-slate-200">{study.organModel}</span>
              </div>
              <div>
                <span className="text-slate-500 block text-[10px]">Material do Chip:</span>
                <span className="font-mono text-slate-200">{study.chipMaterial}</span>
              </div>
              <div>
                <span className="text-slate-500 block text-[10px]">Vazão Aplicada:</span>
                <span className="font-mono text-teal-300 font-bold">{study.flowRate}</span>
              </div>
              <div>
                <span className="text-slate-500 block text-[10px]">Tensão de Cisalhamento:</span>
                <span className="font-mono text-emerald-400 font-bold">{study.shearStress}</span>
              </div>
            </div>

            {/* Key Finding */}
            <div className="p-3 rounded-xl bg-teal-950/20 border border-teal-900/40 text-xs text-teal-200/90 leading-relaxed">
              <strong className="text-teal-300 font-semibold">Conclusão Principal & Validação: </strong>
              {study.keyFinding}
            </div>

            {/* Endpoints & Cells Pills */}
            <div className="flex flex-wrap items-center gap-1.5 text-[10px]">
              <span className="text-slate-500 font-semibold mr-1">Endpoints:</span>
              {study.endpoints.map((ep, idx) => (
                <span key={idx} className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
                  {ep}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
