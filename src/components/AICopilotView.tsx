import React, { useState } from "react";
import { Sparkles, Send, RefreshCw, Bot, User, ArrowRight, Lightbulb, Search, AlertOctagon, Check } from "lucide-react";
import { AIChatMessage, ExperimentState } from "../types";

interface AICopilotViewProps {
  experiment: ExperimentState;
  onUpdateExperiment: (updates: Partial<ExperimentState>) => void;
}

export const AICopilotView: React.FC<AICopilotViewProps> = ({
  experiment,
  onUpdateExperiment,
}) => {
  const [messages, setMessages] = useState<AIChatMessage[]>([
    {
      id: "m-0",
      sender: "ai",
      timestamp: new Date(),
      text: "Olá! Sou o AI Copilot do MDEA especializado em microfluídica, Organ-on-a-Chip e engenharia tecidual. Como posso ajudar seu experimento hoje? Você pode me descrever seu objetivo biológico, solicitar uma Busca Reversa de aplicações para um chip existente ou tirar dúvidas de fluidodinâmica e debubbling."
    }
  ]);

  const [inputText, setInputText] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const quickPrompts = [
    {
      label: "Busca Reversa",
      prompt: `Busca Reversa: Tenho um chip com ${experiment.numChambers} câmaras de ${experiment.chamberDiameterMm} mm e canais de ${experiment.channelWidthUm}x${experiment.channelHeightUm} µm em ${experiment.chipMaterial}. Quais modelos biológicos e ensaios posso executar nele?`
    },
    {
      label: "Cálculo de Cisalhamento",
      prompt: `Qual a vazão exata necessária para atingir 4.0 dyn/cm² em um canal de ${experiment.channelWidthUm} µm de largura por ${experiment.channelHeightUm} µm de altura com meio DMEM a 37°C?`
    },
    {
      label: "Prevenção de Bolhas",
      prompt: "Quais as melhores estratégias para evitar formação de bolhas em ensaios com co-cultura de 72 horas em chip de PDMS?"
    },
    {
      label: "Adsorção de Drogas",
      prompt: "Estou testando uma droga lipofílica (quimioterápico). Por que o COC é mais indicado que o PDMS e como evitar perda de composto por adsorção?"
    }
  ];

  const handleSendMessage = async (textToSend?: string) => {
    const query = textToSend || inputText;
    if (!query.trim() || isLoading) return;

    const userMsg: AIChatMessage = {
      id: `u-${Date.now()}`,
      sender: "user",
      timestamp: new Date(),
      text: query,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText("");
    setIsLoading(true);

    try {
      const res = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: query,
          experimentContext: {
            title: experiment.title,
            purpose: experiment.purpose,
            dimensionType: experiment.dimensionType,
            numChambers: experiment.numChambers,
            chamberDiameterMm: experiment.chamberDiameterMm,
            channelWidthUm: experiment.channelWidthUm,
            channelHeightUm: experiment.channelHeightUm,
            flowRateUlMin: experiment.flowRateUlMin,
            chipMaterial: experiment.chipMaterial,
            durationHours: experiment.durationHours,
          }
        }),
      });

      const json = await res.json();
      const aiReplyText = json.reply || "Desculpe, ocorreu uma instabilidade momentânea na resposta da IA. Por favor, tente novamente.";

      const aiMsg: AIChatMessage = {
        id: `ai-${Date.now()}`,
        sender: "ai",
        timestamp: new Date(),
        text: aiReplyText,
      };

      setMessages((prev) => [...prev, aiMsg]);
    } catch (err: any) {
      console.error(err);
      setMessages((prev) => [
        ...prev,
        {
          id: `ai-err-${Date.now()}`,
          sender: "ai",
          timestamp: new Date(),
          text: "Não foi possível conectar ao assistente inteligente. Verifique se o servidor backend está operacional.",
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto pb-12">
      {/* Header Banner */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1.5 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-teal-500/10 text-teal-400 text-xs font-semibold border border-teal-500/20">
            MÓDULO 8: AI COPILOT & REVERSE SEARCH
          </div>
          <h1 className="text-2xl font-bold text-white">Consultor de Inteligência Microfluídica</h1>
          <p className="text-xs sm:text-sm text-slate-300">
            Assistente alimentado por IA treinado em engenharia microfluídica e ensaios Organ-on-a-Chip. Oferece consultoria metodológica, troubleshooting e busca reversa de aplicações.
          </p>
        </div>
      </div>

      {/* Quick Questions Strip */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        <span className="text-xs text-slate-500 font-semibold shrink-0 ml-1">Consultas rápidas:</span>
        {quickPrompts.map((q, idx) => (
          <button
            key={idx}
            onClick={() => handleSendMessage(q.prompt)}
            className="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 text-slate-300 text-xs whitespace-nowrap transition-all flex items-center gap-1.5"
          >
            <Lightbulb className="w-3.5 h-3.5 text-teal-400" />
            <span>{q.label}</span>
          </button>
        ))}
      </div>

      {/* Chat Messages Container */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 sm:p-6 shadow-xl flex flex-col min-h-[480px] max-h-[600px]">
        <div className="flex-1 overflow-y-auto space-y-4 pr-2 scrollbar-thin">
          {messages.map((m) => {
            const isAI = m.sender === "ai";
            return (
              <div
                key={m.id}
                className={`flex items-start gap-3 ${isAI ? "justify-start" : "justify-end"}`}
              >
                {isAI && (
                  <div className="w-8 h-8 rounded-lg bg-teal-500/20 border border-teal-500/40 text-teal-400 flex items-center justify-center shrink-0 mt-0.5">
                    <Bot className="w-4 h-4" />
                  </div>
                )}

                <div
                  className={`p-4 rounded-2xl text-xs sm:text-sm max-w-[85%] leading-relaxed space-y-2 ${
                    isAI
                      ? "bg-slate-950/90 border border-slate-800 text-slate-200"
                      : "bg-teal-500 text-slate-950 font-medium"
                  }`}
                >
                  <div className="whitespace-pre-wrap">{m.text}</div>
                  <div className={`text-[10px] ${isAI ? "text-slate-500" : "text-teal-900"}`}>
                    {new Date(m.timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                  </div>
                </div>

                {!isAI && (
                  <div className="w-8 h-8 rounded-lg bg-teal-500 text-slate-950 font-bold flex items-center justify-center shrink-0 mt-0.5">
                    <User className="w-4 h-4" />
                  </div>
                )}
              </div>
            );
          })}

          {isLoading && (
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-teal-500/20 border border-teal-500/40 text-teal-400 flex items-center justify-center shrink-0">
                <RefreshCw className="w-4 h-4 animate-spin" />
              </div>
              <div className="px-4 py-3 rounded-2xl bg-slate-950/90 border border-slate-800 text-xs text-slate-400">
                O AI Copilot está analisando os parâmetros fluidodinâmicos e biológicos...
              </div>
            </div>
          )}
        </div>

        {/* Input Bar */}
        <div className="pt-4 mt-4 border-t border-slate-800 flex items-center gap-2">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                handleSendMessage();
              }
            }}
            placeholder="Digite sua dúvida de desenho microfluídico ou cole especificações de chip..."
            className="flex-1 bg-slate-950 border border-slate-700/80 rounded-xl px-4 py-3 text-xs sm:text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-teal-500/50"
          />
          <button
            onClick={() => handleSendMessage()}
            disabled={isLoading || !inputText.trim()}
            className="px-4 py-3 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-xs shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1.5"
          >
            <Send className="w-4 h-4" />
            <span className="hidden sm:inline">Enviar</span>
          </button>
        </div>
      </div>
    </div>
  );
};
