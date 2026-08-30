import React, { useState } from "react";
import { Eye, Layers, Play, Pause, Sparkles } from "lucide-react";
import { DeviceArchitecture } from "../types";

interface InteractiveChipCanvasProps {
  architecture: DeviceArchitecture;
  numChambers: number;
  chamberDiameterMm: number;
  channelWidthUm: number;
  channelHeightUm: number;
  flowRateUlMin: number;
  showParticles?: boolean;
}

export const InteractiveChipCanvas: React.FC<InteractiveChipCanvasProps> = ({
  architecture,
  numChambers,
  chamberDiameterMm,
  channelWidthUm,
  channelHeightUm,
  flowRateUlMin,
  showParticles = true,
}) => {
  const [activeLayer, setActiveLayer] = useState<"all" | "top" | "membrane" | "bottom">("all");
  const [isFlowing, setIsFlowing] = useState(true);
  const [viewMode, setViewMode] = useState<"top_down" | "cross_section">("top_down");

  const archId = architecture.id;

  return (
    <div className="flex flex-col bg-slate-900/90 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
      {/* Top Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 bg-slate-950/70 border-b border-slate-800/80 text-xs">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-teal-500/10 text-teal-300 font-mono font-medium border border-teal-500/20">
            <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-pulse"></span>
            {architecture.code}
          </span>
          <span className="text-slate-300 font-medium hidden sm:inline">{architecture.name}</span>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex bg-slate-900 border border-slate-700/80 rounded-lg p-0.5">
            <button
              onClick={() => setViewMode("top_down")}
              className={`px-2.5 py-1 rounded font-medium transition-all ${
                viewMode === "top_down"
                  ? "bg-teal-500 text-slate-950 font-semibold shadow-sm"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              Vista Superior (2D)
            </button>
            <button
              onClick={() => setViewMode("cross_section")}
              className={`px-2.5 py-1 rounded font-medium transition-all ${
                viewMode === "cross_section"
                  ? "bg-teal-500 text-slate-950 font-semibold shadow-sm"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              Corte Transversal
            </button>
          </div>

          <button
            onClick={() => setIsFlowing(!isFlowing)}
            title={isFlowing ? "Pausar fluxo" : "Iniciar fluxo"}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors border border-slate-700"
          >
            {isFlowing ? <Pause className="w-3.5 h-3.5 text-amber-400" /> : <Play className="w-3.5 h-3.5 text-teal-400" />}
          </button>
        </div>
      </div>

      {/* Canvas Area */}
      <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] min-h-[260px] max-h-[420px] bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center p-4 select-none overflow-hidden">
        {/* Subtle grid background */}
        <div 
          className="absolute inset-0 opacity-[0.07] pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(#06b6d4 1px, transparent 1px), radial-gradient(#06b6d4 1px, transparent 1px)",
            backgroundSize: "24px 24px",
            backgroundPosition: "0 0, 12px 12px",
          }}
        />

        {viewMode === "top_down" ? (
          <svg
            viewBox="0 0 600 360"
            className="w-full h-full max-h-[380px] drop-shadow-2xl"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient id="chipBodyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#1e293b" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#0f172a" stopOpacity="0.95" />
              </linearGradient>

              <linearGradient id="fluidFlowGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.9" />
                <stop offset="50%" stopColor="#14b8a6" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#10b981" stopOpacity="0.9" />
              </linearGradient>

              <linearGradient id="gradientTreeGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#f43f5e" stopOpacity="0.8" />
                <stop offset="50%" stopColor="#8b5cf6" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.8" />
              </linearGradient>

              <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>
            </defs>

            {/* Chip Substrate Body (Glass/COC slide) */}
            <rect
              x="50"
              y="30"
              width="500"
              height="300"
              rx="18"
              fill="url(#chipBodyGrad)"
              stroke="#334155"
              strokeWidth="2"
              className="drop-shadow-lg"
            />

            {/* Chip Outline Bevel */}
            <rect
              x="60"
              y="40"
              width="480"
              height="280"
              rx="12"
              fill="none"
              stroke="#1e293b"
              strokeWidth="1"
              strokeDasharray="4 4"
            />

            {/* Top Chip Label */}
            <text x="75" y="62" fill="#64748b" fontSize="10" fontFamily="JetBrains Mono, monospace">
              MDEA CAD-SPEC // {architecture.code} // MAT: COC/PDMS
            </text>
            <text x="435" y="62" fill="#64748b" fontSize="10" fontFamily="JetBrains Mono, monospace">
              Q: {flowRateUlMin} µL/min
            </text>

            {/* Specific Architecture Rendering */}
            {archId === "arch-01-single-chamber" && (
              <g>
                {/* Inlet Port */}
                <circle cx="120" cy="180" r="16" fill="#0f172a" stroke="#06b6d4" strokeWidth="2.5" />
                <circle cx="120" cy="180" r="6" fill="#06b6d4" />
                <text x="120" y="212" fill="#94a3b8" fontSize="10" textAnchor="middle">Entrada</text>

                {/* Main Channel */}
                <path
                  d="M 136 180 L 220 180"
                  stroke="#06b6d4"
                  strokeWidth="12"
                  strokeLinecap="round"
                  fill="none"
                  opacity="0.8"
                />

                {/* Central Chamber */}
                <rect
                  x="220"
                  y="110"
                  width="160"
                  height="140"
                  rx="14"
                  fill="#0f172a"
                  stroke="#14b8a6"
                  strokeWidth="2.5"
                />

                {/* Cellular Bed / 3D Gel */}
                <rect
                  x="235"
                  y="125"
                  width="130"
                  height="110"
                  rx="8"
                  fill="#14b8a6"
                  fillOpacity="0.15"
                  stroke="#14b8a6"
                  strokeWidth="1"
                  strokeDasharray="2 2"
                />
                
                {/* Cell dots inside */}
                {[...Array(20)].map((_, i) => (
                  <circle
                    key={i}
                    cx={250 + (i % 5) * 24 + ((i * 7) % 8)}
                    cy={145 + Math.floor(i / 5) * 22}
                    r={3.5}
                    fill="#34d399"
                    opacity="0.8"
                  />
                ))}

                <text x="300" y="185" fill="#e2e8f0" fontSize="11" fontWeight="600" textAnchor="middle">
                  Câmara Celular ({chamberDiameterMm} mm)
                </text>

                {/* Outlet Channel */}
                <path
                  d="M 380 180 L 464 180"
                  stroke="#06b6d4"
                  strokeWidth="12"
                  strokeLinecap="round"
                  fill="none"
                  opacity="0.8"
                />

                {/* Outlet Port */}
                <circle cx="480" cy="180" r="16" fill="#0f172a" stroke="#10b981" strokeWidth="2.5" />
                <circle cx="480" cy="180" r="6" fill="#10b981" />
                <text x="480" y="212" fill="#94a3b8" fontSize="10" textAnchor="middle">Saída</text>
              </g>
            )}

            {archId === "arch-02-dual-chamber" && (
              <g>
                {/* Inlet A */}
                <circle cx="120" cy="120" r="14" fill="#0f172a" stroke="#06b6d4" strokeWidth="2" />
                <circle cx="120" cy="120" r="5" fill="#06b6d4" />
                <text x="120" y="100" fill="#94a3b8" fontSize="10" textAnchor="middle">Entrada A (Tumor)</text>

                {/* Inlet B */}
                <circle cx="120" cy="240" r="14" fill="#0f172a" stroke="#8b5cf6" strokeWidth="2" />
                <circle cx="120" cy="240" r="5" fill="#8b5cf6" />
                <text x="120" y="270" fill="#94a3b8" fontSize="10" textAnchor="middle">Entrada B (Estroma)</text>

                {/* Upper Channel & Chamber */}
                <path d="M 134 120 L 200 120 L 230 140 L 370 140 L 400 180 L 466 180" stroke="#06b6d4" strokeWidth="10" fill="none" opacity="0.8" />
                {/* Lower Channel & Chamber */}
                <path d="M 134 240 L 200 240 L 230 220 L 370 220 L 400 180 L 466 180" stroke="#8b5cf6" strokeWidth="10" fill="none" opacity="0.8" />

                {/* Chamber A */}
                <rect x="230" y="115" width="140" height="50" rx="8" fill="#06b6d4" fillOpacity="0.2" stroke="#06b6d4" strokeWidth="1.5" />
                <text x="300" y="145" fill="#e2e8f0" fontSize="10" fontWeight="600" textAnchor="middle">Células A (Tumor)</text>

                {/* Micro-diffusion interface / pillars */}
                <g>
                  {[...Array(7)].map((_, i) => (
                    <rect key={i} x={245 + i * 16} y="172" width="6" height="16" rx="2" fill="#475569" stroke="#94a3b8" strokeWidth="0.8" />
                  ))}
                  <text x="300" y="184" fill="#a5f3fc" fontSize="8" textAnchor="middle">Canais de Difusão Parácrina</text>
                </g>

                {/* Chamber B */}
                <rect x="230" y="195" width="140" height="50" rx="8" fill="#8b5cf6" fillOpacity="0.2" stroke="#8b5cf6" strokeWidth="1.5" />
                <text x="300" y="225" fill="#e2e8f0" fontSize="10" fontWeight="600" textAnchor="middle">Células B (Estroma/CAF)</text>

                {/* Common Outlet */}
                <circle cx="480" cy="180" r="16" fill="#0f172a" stroke="#10b981" strokeWidth="2.5" />
                <circle cx="480" cy="180" r="6" fill="#10b981" />
                <text x="480" y="212" fill="#94a3b8" fontSize="10" textAnchor="middle">Saída Comum</text>
              </g>
            )}

            {archId === "arch-03-membrane-chip" && (
              <g>
                {/* Top Channel In/Out */}
                <circle cx="110" cy="130" r="14" fill="#0f172a" stroke="#06b6d4" strokeWidth="2" />
                <text x="110" y="110" fill="#38bdf8" fontSize="9" textAnchor="middle">Inlet Lúmen</text>
                
                <circle cx="490" cy="130" r="14" fill="#0f172a" stroke="#06b6d4" strokeWidth="2" />
                <text x="490" y="110" fill="#38bdf8" fontSize="9" textAnchor="middle">Outlet Lúmen</text>

                {/* Bottom Channel In/Out */}
                <circle cx="110" cy="230" r="14" fill="#0f172a" stroke="#ec4899" strokeWidth="2" />
                <text x="110" y="260" fill="#f472b6" fontSize="9" textAnchor="middle">Inlet Vascular</text>
                
                <circle cx="490" cy="230" r="14" fill="#0f172a" stroke="#ec4899" strokeWidth="2" />
                <text x="490" y="260" fill="#f472b6" fontSize="9" textAnchor="middle">Outlet Vascular</text>

                {/* Luminal Main Channel (Top) */}
                <rect x="130" y="120" width="340" height="30" rx="6" fill="#0284c7" fillOpacity="0.4" stroke="#38bdf8" strokeWidth="1.5" />
                
                {/* Vascular Main Channel (Bottom) */}
                <rect x="130" y="210" width="340" height="30" rx="6" fill="#be185d" fillOpacity="0.4" stroke="#f472b6" strokeWidth="1.5" />

                {/* Overlap Co-culture Membrane Zone */}
                <rect x="170" y="155" width="260" height="50" rx="6" fill="#0f172a" stroke="#e2e8f0" strokeWidth="1.5" strokeDasharray="3 3" />
                <text x="300" y="178" fill="#f8fafc" fontSize="11" fontWeight="bold" textAnchor="middle">
                  Zona de Barreira Trans-Membrana (0.4 µm)
                </text>
                <text x="300" y="194" fill="#cbd5e1" fontSize="9" textAnchor="middle">
                  Epitélio Apical (Lúmen) ── Membrana Porosa ── Endotélio Basal (Vascular)
                </text>

                {/* Micro-porous pattern visual */}
                {[...Array(12)].map((_, i) => (
                  <circle key={i} cx={190 + i * 19} cy="180" r="1.5" fill="#facc15" />
                ))}
              </g>
            )}

            {archId === "arch-04-gradient-generator" && (
              <g>
                {/* Inlet A (100%) */}
                <circle cx="90" cy="110" r="12" fill="#0f172a" stroke="#f43f5e" strokeWidth="2" />
                <text x="90" y="92" fill="#fb7185" fontSize="9" textAnchor="middle">Inlet A (100%)</text>

                {/* Inlet B (0%) */}
                <circle cx="90" cy="250" r="12" fill="#0f172a" stroke="#06b6d4" strokeWidth="2" />
                <text x="90" y="278" fill="#38bdf8" fontSize="9" textAnchor="middle">Inlet B (0%)</text>

                {/* Christmas Tree Serpentine Network */}
                {/* Level 1 */}
                <path d="M 102 110 L 160 110 L 160 150 L 220 150" stroke="#f43f5e" strokeWidth="5" fill="none" />
                <path d="M 102 250 L 160 250 L 160 210 L 220 210" stroke="#06b6d4" strokeWidth="5" fill="none" />
                <path d="M 160 150 L 160 210" stroke="#8b5cf6" strokeWidth="5" fill="none" />

                {/* Level 2 Mixing Nodes */}
                <path d="M 220 150 L 250 130 L 300 130" stroke="#f43f5e" strokeWidth="4" fill="none" />
                <path d="M 220 150 L 250 180 L 300 180" stroke="#a855f7" strokeWidth="4" fill="none" />
                <path d="M 220 210 L 250 180" stroke="#a855f7" strokeWidth="4" fill="none" />
                <path d="M 220 210 L 250 230 L 300 230" stroke="#06b6d4" strokeWidth="4" fill="none" />

                {/* 5 Assay Wells / Chambers with Gradient Colors */}
                {[
                  { label: "100%", color: "#f43f5e", y: 100 },
                  { label: "75%", color: "#e11d48", y: 140 },
                  { label: "50%", color: "#9333ea", y: 180 },
                  { label: "25%", color: "#0284c7", y: 220 },
                  { label: "0%", color: "#06b6d4", y: 260 },
                ].map((chamber, i) => (
                  <g key={i}>
                    <path d={`M 300 ${chamber.y} L 420 ${chamber.y}`} stroke={chamber.color} strokeWidth="4" fill="none" />
                    <rect x="420" y={chamber.y - 12} width="60" height="24" rx="6" fill={chamber.color} fillOpacity="0.3" stroke={chamber.color} strokeWidth="1.5" />
                    <text x="450" y={chamber.y + 4} fill="#f8fafc" fontSize="9" fontWeight="bold" textAnchor="middle">{chamber.label}</text>
                    <circle cx="510" cy={chamber.y} r="8" fill="#0f172a" stroke={chamber.color} strokeWidth="1.5" />
                  </g>
                ))}
              </g>
            )}

            {archId === "arch-05-microtumor-array" && (
              <g>
                {/* Main Inlet */}
                <circle cx="100" cy="180" r="16" fill="#0f172a" stroke="#06b6d4" strokeWidth="2.5" />
                <circle cx="100" cy="180" r="6" fill="#06b6d4" />
                <text x="100" y="214" fill="#94a3b8" fontSize="10" textAnchor="middle">Inlet</text>

                {/* Distribution Channel */}
                <path d="M 116 180 L 170 180" stroke="#06b6d4" strokeWidth="10" strokeLinecap="round" fill="none" />

                {/* Microtumor Array Bed */}
                <rect x="170" y="80" width="260" height="200" rx="14" fill="#0f172a" stroke="#06b6d4" strokeWidth="2" />

                {/* Array Wells Grid (4x3 = 12 spheroids) */}
                {[...Array(12)].map((_, i) => {
                  const col = i % 4;
                  const row = Math.floor(i / 4);
                  const cx = 205 + col * 56;
                  const cy = 115 + row * 65;
                  return (
                    <g key={i}>
                      {/* U-Shaped hydrodynamic barrier pillar */}
                      <path
                        d={`M ${cx - 16} ${cy - 12} A 16 16 0 0 0 ${cx + 16} ${cy - 12}`}
                        stroke="#475569"
                        strokeWidth="3"
                        fill="none"
                      />
                      {/* Trapping Microwell */}
                      <circle cx={cx} cy={cy} r="14" fill="#1e293b" stroke="#0d9488" strokeWidth="1.5" />
                      
                      {/* 3D Spheroid / Microtumor */}
                      <circle cx={cx} cy={cy - 1} r="9.5" fill="#f59e0b" filter="url(#glow)" opacity="0.9" />
                      <circle cx={cx - 2} cy={cy - 3} r="3" fill="#fde68a" opacity="0.7" />
                      
                      {/* Nanoparticle penetration glow */}
                      <circle cx={cx} cy={cy - 1} r="12" fill="none" stroke="#06b6d4" strokeWidth="1" strokeDasharray="2 2" />
                    </g>
                  );
                })}

                <text x="300" y="295" fill="#94a3b8" fontSize="9" textAnchor="middle">
                  Matriz de Micropilares de Retenção Hidrodinâmica (8–32 Microtumores)
                </text>

                {/* Collection Channel & Outlet */}
                <path d="M 430 180 L 484 180" stroke="#06b6d4" strokeWidth="10" strokeLinecap="round" fill="none" />
                <circle cx="500" cy="180" r="16" fill="#0f172a" stroke="#10b981" strokeWidth="2.5" />
                <circle cx="500" cy="180" r="6" fill="#10b981" />
                <text x="500" y="214" fill="#94a3b8" fontSize="10" textAnchor="middle">Outlet</text>
              </g>
            )}

            {archId === "arch-06-multi-organ" && (
              <g>
                {/* Compartment 1: Gut */}
                <rect x="90" y="120" width="100" height="120" rx="10" fill="#0f172a" stroke="#0284c7" strokeWidth="2" />
                <text x="140" y="145" fill="#38bdf8" fontSize="10" fontWeight="bold" textAnchor="middle">1. Gut</text>
                <text x="140" y="165" fill="#94a3b8" fontSize="8" textAnchor="middle">Absorção Oral</text>
                <circle cx="140" cy="195" r="14" fill="#0284c7" fillOpacity="0.2" stroke="#38bdf8" strokeWidth="1" />

                {/* Inter-organ Channel 1 -> 2 */}
                <path d="M 190 180 L 240 180" stroke="#14b8a6" strokeWidth="8" fill="none" />

                {/* Compartment 2: Liver */}
                <rect x="240" y="120" width="100" height="120" rx="10" fill="#0f172a" stroke="#14b8a6" strokeWidth="2" />
                <text x="290" y="145" fill="#2dd4bf" fontSize="10" fontWeight="bold" textAnchor="middle">2. Liver</text>
                <text x="290" y="165" fill="#94a3b8" fontSize="8" textAnchor="middle">Biotransformação</text>
                <circle cx="290" cy="195" r="14" fill="#14b8a6" fillOpacity="0.2" stroke="#2dd4bf" strokeWidth="1" />

                {/* Inter-organ Channel 2 -> 3 */}
                <path d="M 340 180 L 390 180" stroke="#f43f5e" strokeWidth="8" fill="none" />

                {/* Compartment 3: Tumor/Target */}
                <rect x="390" y="120" width="100" height="120" rx="10" fill="#0f172a" stroke="#f43f5e" strokeWidth="2" />
                <text x="440" y="145" fill="#fb7185" fontSize="10" fontWeight="bold" textAnchor="middle">3. Tumor</text>
                <text x="440" y="165" fill="#94a3b8" fontSize="8" textAnchor="middle">Alvo Terapêutico</text>
                <circle cx="440" cy="195" r="14" fill="#f43f5e" fillOpacity="0.2" stroke="#fb7185" strokeWidth="1" />

                {/* Closed Peristaltic Recirculation Loop */}
                <path
                  d="M 440 240 L 440 280 L 140 280 L 140 240"
                  stroke="#a855f7"
                  strokeWidth="4"
                  strokeDasharray="4 4"
                  fill="none"
                />
                <text x="290" y="295" fill="#c084fc" fontSize="9" textAnchor="middle">
                  Loop de Recirculação Sistêmica Peristáltica (Circuito Fechado)
                </text>
              </g>
            )}

            {archId === "arch-07-pneumatic-stretch" && (
              <g>
                {/* Left Vacuum Channel */}
                <rect x="120" y="100" width="50" height="160" rx="8" fill="#1e1b4b" stroke="#6366f1" strokeWidth="2" />
                <text x="145" y="185" fill="#a5b4fc" fontSize="9" fontWeight="bold" transform="rotate(-90 145 185)" textAnchor="middle">
                  Vácuo Cíclico (-50 kPa)
                </text>

                {/* Center Tissue Chamber with Flexible Membrane */}
                <rect x="180" y="100" width="240" height="160" rx="8" fill="#0f172a" stroke="#06b6d4" strokeWidth="2" />
                
                {/* Stretch Arrows */}
                <path d="M 175 180 L 188 180" stroke="#f43f5e" strokeWidth="3" markerEnd="url(#arrow)" />
                <path d="M 425 180 L 412 180" stroke="#f43f5e" strokeWidth="3" markerEnd="url(#arrow)" />

                {/* Flexible PDMS Membrane Layer */}
                <line x1="180" y1="180" x2="420" y2="180" stroke="#e2e8f0" strokeWidth="2.5" strokeDasharray="3 3" />

                <text x="300" y="145" fill="#38bdf8" fontSize="11" fontWeight="bold" textAnchor="middle">
                  Canal Superior / Epitélio Alveolar ou Intestinal
                </text>
                <text x="300" y="215" fill="#f472b6" fontSize="11" fontWeight="bold" textAnchor="middle">
                  Canal Inferior / Endotélio Vascular
                </text>
                <text x="300" y="245" fill="#facc15" fontSize="9" textAnchor="middle">
                  Deformação Dinâmica: 10% Strain @ 0.2 Hz
                </text>

                {/* Right Vacuum Channel */}
                <rect x="430" y="100" width="50" height="160" rx="8" fill="#1e1b4b" stroke="#6366f1" strokeWidth="2" />
                <text x="455" y="185" fill="#a5b4fc" fontSize="9" fontWeight="bold" transform="rotate(90 455 185)" textAnchor="middle">
                  Vácuo Cíclico (-50 kPa)
                </text>
              </g>
            )}

            {/* Dynamic Fluid Flow Particles */}
            {isFlowing && (
              <g>
                {[...Array(6)].map((_, i) => (
                  <circle
                    key={`p-${i}`}
                    cx={150 + ((i * 65 + Date.now() / 30) % 300)}
                    cy={180 + (Math.sin(i * 1.5) * 4)}
                    r="2.5"
                    fill="#38bdf8"
                    opacity="0.85"
                  >
                    <animate
                      attributeName="opacity"
                      values="0.3;1;0.3"
                      dur="1.5s"
                      repeatCount="indefinite"
                    />
                  </circle>
                ))}
              </g>
            )}
          </svg>
        ) : (
          /* Cross Section 3D/Layer View */
          <div className="w-full max-w-lg p-4 bg-slate-950/90 rounded-xl border border-slate-800 space-y-3">
            <div className="flex items-center justify-between text-xs text-slate-400 border-b border-slate-800 pb-2">
              <span className="font-semibold text-slate-200">Camadas Estruturais do Chip (Cross-Section)</span>
              <span className="font-mono text-teal-400">Altura Total: {(channelHeightUm * 2 + 50)} µm</span>
            </div>

            {/* Layer 1: Top Substrate (Glass/COC) */}
            <div className="p-2.5 rounded-lg bg-slate-800/80 border border-slate-700 text-xs flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded bg-blue-500/40 border border-blue-400"></div>
                <span className="font-medium text-slate-200">Substrato Superior (Lamínula COC / PDMS)</span>
              </div>
              <span className="font-mono text-slate-400">Espessura: 1.0 mm</span>
            </div>

            {/* Layer 2: Top Microchannel (Lumen / Cells A) */}
            <div className="p-2.5 rounded-lg bg-cyan-950/60 border border-cyan-700/60 text-xs flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded bg-cyan-400"></div>
                <span className="font-medium text-cyan-200">Canal Superior: Lúmen / Células A</span>
              </div>
              <span className="font-mono text-cyan-300">
                {channelWidthUm} µm (L) × {channelHeightUm} µm (A)
              </span>
            </div>

            {/* Layer 3: Porous Membrane / ECM interface */}
            <div className="p-2.5 rounded-lg bg-amber-950/50 border border-amber-600/50 text-xs flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded bg-amber-400 animate-pulse"></div>
                <span className="font-medium text-amber-200">
                  {archId === "arch-03-membrane-chip" || archId === "arch-07-pneumatic-stretch"
                    ? "Membrana Porosa Semi-Permeável (PET / PDMS 0.4 µm)"
                    : "Interface de Gel de Matriz Extracelular (Colágeno / Matrigel)"}
                </span>
              </div>
              <span className="font-mono text-amber-300">Espessura: 10–25 µm</span>
            </div>

            {/* Layer 4: Bottom Microchannel (Vascular / Cells B) */}
            <div className="p-2.5 rounded-lg bg-pink-950/60 border border-pink-700/60 text-xs flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded bg-pink-400"></div>
                <span className="font-medium text-pink-200">Canal Inferior: Vascular / Meio Nutriente</span>
              </div>
              <span className="font-mono text-pink-300">
                {channelWidthUm} µm (L) × {channelHeightUm} µm (A)
              </span>
            </div>

            {/* Layer 5: Base Substrate */}
            <div className="p-2.5 rounded-lg bg-slate-800/80 border border-slate-700 text-xs flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded bg-blue-500/40 border border-blue-400"></div>
                <span className="font-medium text-slate-200">Substrato Base (Vidro Óptico #1.5 / COC)</span>
              </div>
              <span className="font-mono text-slate-400">Espessura: 170 µm (Confocal Ready)</span>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Parameter Pill Indicators */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-3 bg-slate-950 border-t border-slate-800 text-[11px]">
        <div className="flex flex-col">
          <span className="text-slate-500">Câmara ($\varnothing \times h$)</span>
          <span className="font-mono text-slate-200 font-medium">{chamberDiameterMm} mm × {architecture.defaultDimensions.chamberHeightUm} µm</span>
        </div>
        <div className="flex flex-col">
          <span className="text-slate-500">Canal Principal ($w \times h$)</span>
          <span className="font-mono text-slate-200 font-medium">{channelWidthUm} × {channelHeightUm} µm</span>
        </div>
        <div className="flex flex-col">
          <span className="text-slate-500">Vazão Recomendada</span>
          <span className="font-mono text-teal-300 font-medium">{flowRateUlMin} µL/min</span>
        </div>
        <div className="flex flex-col">
          <span className="text-slate-500">Regime de Escoamento</span>
          <span className="font-mono text-emerald-400 font-medium">Laminar ($Re \ll 1$)</span>
        </div>
      </div>
    </div>
  );
};
