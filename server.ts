import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "10mb" }));

// Lazy Google Gen AI initialization
function getAIClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    hasApiKey: Boolean(process.env.GEMINI_API_KEY),
    timestamp: new Date().toISOString(),
  });
});

// AI Endpoint: Parse Natural Language Experiment Objective
app.post("/api/ai/parse-intent", async (req, res) => {
  try {
    const { prompt } = req.body;
    if (!prompt) {
      return res.status(400).json({ error: "O texto da proposta experimental é obrigatório." });
    }

    const ai = getAIClient();
    if (!ai) {
      // Fallback rule-based parsing if no API key is active
      const lower = prompt.toLowerCase();
      const isTumor = lower.includes("tumor") || lower.includes("câncer") || lower.includes("cancer") || lower.includes("mama");
      const isBarrier = lower.includes("barreira") || lower.includes("bbb") || lower.includes("gut") || lower.includes("intestino") || lower.includes("pulmão") || lower.includes("lung");
      const isGradient = lower.includes("gradiente") || lower.includes("quimiotaxia") || lower.includes("dose-resposta");
      const is3D = lower.includes("3d") || lower.includes("esferoide") || lower.includes("organoide") || lower.includes("hidrogel") || lower.includes("microtumor");
      
      return res.json({
        success: true,
        source: "rule_engine",
        data: {
          title: "Desenho Experimental Extraído",
          summary: prompt,
          purpose: isTumor ? "tumor-on-a-chip" : isBarrier ? "modelo de barreira" : isGradient ? "formação de gradiente" : "triagem de nanossistemas",
          biologicalModel: is3D ? "microtumor derivado de paciente" : "monocamada",
          dimensionType: is3D ? "3D" : "2D",
          cellPopulations: lower.includes("co-cultura") || lower.includes("fibroblasto") || lower.includes("endotélio") ? 2 : 1,
          suggestedArchitecture: isTumor ? "arch-05-microtumor-array" : isBarrier ? "arch-03-membrane-chip" : isGradient ? "arch-04-gradient-generator" : "arch-01-single-chamber",
          durationHours: lower.includes("72") ? 72 : lower.includes("48") ? 48 : lower.includes("24") ? 24 : 72,
          perfusionMode: "continuous",
          recommendedPump: "peristaltic",
          targetShearStressDyne: is3D ? 0.05 : 2.0,
          endpoints: ["Viabilidade Celular (Calcein-AM/PI)", "Penetração e Acúmulo de Nanossistemas", "Morfologia Confocal", "Citotoxicidade LDH/MTT", "Análise de Secreção (ELISA)"],
          reasoning: "Configuração mapeada a partir das palavras-chave biológicas fornecidas pelo pesquisador."
        }
      });
    }

    const systemInstruction = `Você é o assistente sênior especialista do MDEA (Microfluidic Design & Experiment Advisor), especializado em Microfluídica, Organ-on-a-Chip, Mecanobiologia e Cultura Celular Avançada.
Sua missão: Receber um objetivo biológico em linguagem natural e traduzir em requisitos estruturados de engenharia microfluídica e desenho experimental.

Retorne EXCLUSIVAMENTE um objeto JSON válido (sem tags markdown de código fora do json) com a seguinte estrutura:
{
  "title": "Título conciso do experimento",
  "summary": "Resumo executivo do objetivo e abordagem",
  "purpose": "um de: cultivo celular, co-cultura, modelo de barreira, formação de gradiente, migração/invasão, angiogênese, toxicidade, triagem de ativos, triagem de nanossistemas, farmacocinética, microtumores, organoides, mini-órgãos, tumor-on-a-chip, gut-on-a-chip, liver-on-a-chip, lung-on-a-chip, bone-on-a-chip, skin-on-a-chip, BBB-on-a-chip, multi-organ-on-a-chip",
  "biologicalModel": "um de: monocamada, cultura em canal, cultura sobre membrana, interface líquido-líquido, interface ar-líquido, esferoide, organoide, hidrogel, scaffold, matriz extracelular, tecido reconstruído, explante, biópsia, microtumor derivado de paciente",
  "dimensionType": "2D ou 3D",
  "cellPopulations": 1, 2 ou 3,
  "suggestedArchitecture": "arch-01-single-chamber | arch-02-dual-chamber | arch-03-membrane-chip | arch-04-gradient-generator | arch-05-microtumor-array | arch-06-multi-organ | arch-07-pneumatic-stretch",
  "durationHours": 72,
  "perfusionMode": "continuous ou interstitial ou recirculating ou gravity",
  "recommendedPump": "syringe | peristaltic | pressure | gravity | rocker | micropump",
  "targetShearStressDyne": 0.05,
  "recommendedDimensions": {
    "numChambers": 8,
    "chamberDiameterMm": 2.0,
    "chamberHeightUm": 800,
    "channelWidthUm": 600,
    "channelHeightUm": 300,
    "targetFlowRateUlMin": 2.5,
    "chipMaterial": "COC ou PDMS ou Glass ou PMMA"
  },
  "endpoints": ["Endpoint 1", "Endpoint 2", "Endpoint 3"],
  "timelineHighlights": [
    {"day": "D-2", "activity": "Esterilização e ativação por plasma"},
    {"day": "D-1", "activity": "Coating ECM / Matrigel"},
    {"day": "D0", "activity": "Semeadura celular nos micropoços"},
    {"day": "D1-3", "activity": "Estabilização estática"},
    {"day": "D4", "activity": "Início da perfusão dinâmica contínua"},
    {"day": "D5", "activity": "Infusão dos nanossistemas de teste"},
    {"day": "D6-8", "activity": "Tratamento contínuo e coleta de eluato"},
    {"day": "D8", "activity": "Ensaio final de viabilidade e microscopia confocal"}
  ],
  "reasoning": "Explicação científica fundamentando a escolha da arquitetura e das condições de cisalhamento."
}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: prompt,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
      },
    });

    const parsed = JSON.parse(response.text || "{}");
    res.json({ success: true, source: "gemini", data: parsed });
  } catch (error: any) {
    console.error("AI Parse Error:", error);
    res.status(500).json({ error: "Erro ao processar objetivo com IA.", details: error?.message });
  }
});

// AI Endpoint: Copilot Interactive Chat & Advisor
app.post("/api/ai/chat", async (req, res) => {
  try {
    const { messages, context } = req.body;
    const ai = getAIClient();

    if (!ai) {
      return res.json({
        text: "Assistente MDEA operando em modo local. Para desbloquear insights avançados de síntese com IA, configure sua GEMINI_API_KEY no painel de configurações. Todos os cálculos matemáticos de Navier-Stokes, Reynolds, Shear Stress e bibliotecas estruturadas de evidência e arquiteturas estão 100% operacionais!",
      });
    }

    const systemInstruction = `Você é o Microfluidic Copilot do MDEA (Microfluidic Design & Experiment Advisor).
Você é um cientista e engenheiro biomédico sênior com autoridade em Organ-on-a-Chip, Microfluídica (dinâmica de fluidos laminares, shear stress, bubble traps, PDMS/COC, PDMS absorption de moléculas hidrofóbicas), biologia celular e modelos 3D in vitro.

Contexto atual da plataforma selecionado pelo pesquisador:
${context ? JSON.stringify(context, null, 2) : "Nenhum contexto selecionado"}

Suas diretrizes:
- Responda em Português de forma elegante, clara, fundamentada cientificamente e direta.
- Use termos precisos (Wall shear stress $\\tau = \\frac{6\\mu Q}{wh^2}$, número de Reynolds $Re$, resistência hidráulica, adesão de ECM, permeabilidade de barreira TEER, adsorção de drogas no PDMS vs COC).
- Apresente sugestões práticas de engenharia de bancada (ex: como evitar bolhas com bubble trap ativo, purga de tubos Tygon/PTFE, tratamento de plasma de oxigênio para ligação covalente PDMS-Vidro).
- Seja encorajador e profissional.`;

    const contents = messages.map((m: { role: string; content: string }) => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: m.content }],
    }));

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents,
      config: {
        systemInstruction,
      },
    });

    res.json({ text: response.text });
  } catch (error: any) {
    console.error("AI Chat Error:", error);
    res.status(500).json({ error: "Erro ao consultar AI Copilot.", details: error?.message });
  }
});

// AI Endpoint: Device Reverse Compatibility Search
app.post("/api/ai/reverse-search", async (req, res) => {
  try {
    const { deviceSpecs } = req.body;
    const ai = getAIClient();

    if (!ai) {
      // Rule-based fallback calculation
      const { chamberDiameter, channelWidth, channelHeight, inlets, material } = deviceSpecs || {};
      const chW = Number(channelWidth) || 500;
      const chH = Number(channelHeight) || 200;
      const diam = Number(chamberDiameter) || 2.0;

      return res.json({
        success: true,
        source: "rule_engine",
        predictions: [
          { application: "Cultivo 2D Dinâmico", compatibility: 95, reason: "Canais laminares com excelente distribuição de nutrientes e baixo gradiente de cisalhamento." },
          { application: "Esferoides & Microtumores 3D", compatibility: diam >= 1.5 ? 92 : 65, reason: "Dimensão da câmara suporta agregados esferoidais sem oclusão de fluxo." },
          { application: "Triagem de Ativos / Nanossistemas", compatibility: 88, reason: "Material e geometria facilitam infusão homogênea." },
          { application: "Geração de Gradientes Químicos", compatibility: inlets >= 2 ? 84 : 42, reason: inlets >= 2 ? "Múltiplas entradas permitem rede de mistura de diluição proporcional." : "Requer ao menos 2 entradas dedicadas." },
          { application: "Angiogênese & Invasão 3D", compatibility: chH >= 250 ? 70 : 45, reason: "Altura suficiente para deposição de hidrogel de fibrina/colágeno com interface hidrostática." },
          { application: "Modelos de Barreira (Gut/BBB)", compatibility: 35, reason: "Dispositivo de câmara única sem membrana porosa intermediária; requer arquitetura em sanduíche." }
        ],
        engineeringNotes: `O material ${material || "COC/PDMS"} com câmara de ${diam}mm e canais de ${chW}x${chH}µm é versátil para triagem de microtumores e cultura sob perfusão.`
      });
    }

    const systemInstruction = `Você é o motor de Busca Reversa (Reverse Search Engine) do MDEA.
Dadas as especificações físicas de um chip microfluídico (dimensões de câmara, largura/altura de canais, número de entradas/saídas, material), avalie a compatibilidade percentual (0-100%) para as 6 principais famílias biológicas:
1. Cultivo 2D Dinâmico
2. Esferoides & Microtumores 3D
3. Triagem de Ativos / Nanossistemas (Drug Screening)
4. Geração de Gradientes Químicos
5. Angiogênese & Invasão 3D
6. Modelos de Barreira (Gut / BBB / Pulmão)

Retorne EXCLUSIVAMENTE um JSON:
{
  "predictions": [
    {"application": "Cultivo 2D Dinâmico", "compatibility": 95, "reason": "Justificativa biofísica concisa"},
    {"application": "Esferoides & Microtumores 3D", "compatibility": 92, "reason": "Justificativa biofísica concisa"},
    {"application": "Triagem de Ativos / Nanossistemas", "compatibility": 88, "reason": "Justificativa biofísica concisa"},
    {"application": "Geração de Gradientes Químicos", "compatibility": 84, "reason": "Justificativa biofísica concisa"},
    {"application": "Angiogênese & Invasão 3D", "compatibility": 70, "reason": "Justificativa biofísica concisa"},
    {"application": "Modelos de Barreira (Gut / BBB)", "compatibility": 35, "reason": "Justificativa biofísica concisa"}
  ],
  "engineeringNotes": "Recomendações para adaptar ou maximizar a utilidade deste chip."
}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: `Especificações do Chip: ${JSON.stringify(deviceSpecs)}`,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
      },
    });

    const parsed = JSON.parse(response.text || "{}");
    res.json({ success: true, source: "gemini", ...parsed });
  } catch (error: any) {
    console.error("Reverse Search Error:", error);
    res.status(500).json({ error: "Erro na busca reversa.", details: error?.message });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`MDEA Platform Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
