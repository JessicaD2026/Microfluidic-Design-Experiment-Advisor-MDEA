export interface PumpSystemInfo {
  id: string;
  name: string;
  category: string;
  bestApplication: string;
  flowStabilityRating: number; // 1-5
  recirculationSupport: boolean;
  longDurationSupport: boolean; // > 48h
  flowRangeMinUlMin: number;
  flowRangeMaxUlMin: number;
  pulsatility: "pulseless" | "moderate_pulse" | "high_pulse" | "continuous_smooth";
  pros: string[];
  cons: string[];
  recommendedTubing: string;
  recommendedConnectors: string;
  bubbleTrapAdvice: string;
}

export const PUMP_SYSTEMS: PumpSystemInfo[] = [
  {
    id: "syringe",
    name: "Bomba de Seringa (Syringe Pump)",
    category: "Controle Volumétrico de Alta Precisão",
    bestApplication: "Fluxo controlado de precisão, infusão pontual de compostos e experimentos de curta a média duração (<48h)",
    flowStabilityRating: 4,
    recirculationSupport: false,
    longDurationSupport: false,
    flowRangeMinUlMin: 0.01,
    flowRangeMaxUlMin: 500,
    pulsatility: "pulseless",
    pros: [
      "Extrema precisão volumétrica sem calibração complexa",
      "Fluxo laminar sem pulsação mecânica em baixas vazões",
      "Fácil de usar e amplamente disponível em laboratórios"
    ],
    cons: [
      "Volume limitado pela capacidade física da seringa (exige recarga manual)",
      "Não permite recirculação contínua do meio de cultura",
      "Pode gerar transientes de pressão durante a partida mecânica"
    ],
    recommendedTubing: "PTFE rígido (ID 0.5 mm, OD 1/16\") para evitar complacência elástica.",
    recommendedConnectors: "Conectores Luer-Lock fêmea-macho com ponteiras de aço inox 304.",
    bubbleTrapAdvice: "Usar seringa de vidro desgaseificada; purgar a agulha verticalmente antes de acoplar ao chip."
  },
  {
    id: "peristaltic",
    name: "Bomba Peristáltica Multicanal (Peristaltic Pump)",
    category: "Recirculação & Longa Duração",
    bestApplication: "Recirculação contínua de meio, ensaios de longa duração (>48h a semanas), multi-órgãos e co-culturas",
    flowStabilityRating: 3,
    recirculationSupport: true,
    longDurationSupport: true,
    flowRangeMinUlMin: 0.5,
    flowRangeMaxUlMin: 2000,
    pulsatility: "moderate_pulse",
    pros: [
      "Permite recirculação contínua do meio em circuito fechado",
      "Totalmente estéril: o fluido só entra em contato com a tubulação",
      "Excelente para ensaios longos (> 72h) com reposição de fatores metabólicos",
      "Múltiplos canais acionados pelo mesmo rotor sincronizado"
    ],
    cons: [
      "Gera pequenas ondas de pulsação devido aos roletes mecânicos",
      "Desgaste gradual da tubulação flexível (fadiga por esmagamento)",
      "Requer calibração periódica do diâmetro interno do tubo"
    ],
    recommendedTubing: "Tygon E-LFL ou PharMed BPT (ID 0.25 a 0.5 mm) resistente a fadiga mecânica.",
    recommendedConnectors: "Espigões farpados (Barbed connectors) de polipropileno com anéis de trava.",
    bubbleTrapAdvice: "Obrigatório o uso de amortecedor de pulsação (compliance chamber) e Bubble Trap em linha antes da entrada do chip."
  },
  {
    id: "pressure",
    name: "Controlador de Pressão com Sensor de Fluxo (Pressure-Driven)",
    category: "Padrão-Ouro em Estabilidade & Resposta Rápida",
    bestApplication: "Fluxo ultraestável, gradientes químicos complexos, transientes dinâmicos rápidos e interfaces ar-líquido",
    flowStabilityRating: 5,
    recirculationSupport: false,
    longDurationSupport: true,
    flowRangeMinUlMin: 0.005,
    flowRangeMaxUlMin: 1000,
    pulsatility: "continuous_smooth",
    pros: [
      "Fluxo 100% livre de pulsações mecânicas (pulseless)",
      "Tempo de resposta na escala de milissegundos (<50 ms)",
      "Controle em malha fechada via sensores de vazão Coriolis/térmicos",
      "Suporta reservatórios pressurizados de grande volume (15 mL a 500 mL)"
    ],
    cons: [
      "Custo de aquisição mais elevado do mercado",
      "Exige fonte externa de ar comprimido limpo ou nitrogênio",
      "Recirculação exige válvulas comutadoras automatizadas"
    ],
    recommendedTubing: "FEP ou PEEK de alta pressão com diâmetro interno calibrado de 0.25 a 0.5 mm.",
    recommendedConnectors: "Conexões Flangeless 1/4-28 ou M6 em PEEK com anilhas cônicas.",
    bubbleTrapAdvice: "A pressurização com gás pode dissolver bolhas; utilizar reservatório desgaseificado termicamente."
  },
  {
    id: "gravity",
    name: "Alimentação por Gravidade (Hydrostatic / Gravity-Driven)",
    category: "Zero Eletricidade & Ultra Baixo Custo",
    bestApplication: "Sistemas simplificados sem tubulações ativas, incubadoras padrão e triagens acadêmicas de baixo custo",
    flowStabilityRating: 2,
    recirculationSupport: false,
    longDurationSupport: false,
    flowRangeMinUlMin: 0.1,
    flowRangeMaxUlMin: 50,
    pulsatility: "continuous_smooth",
    pros: [
      "Não requer bombas elétricas, geradores ou cabos dentro da incubadora",
      "Custo operacional nulo e máxima simplicidade",
      "Fluxo estritamente laminar e sem calor dissipado por motores"
    ],
    cons: [
      "A vazão decai exponencialmente conforme o nível do reservatório diminui ($\Delta h$ varia)",
      "Faixa de vazão limitada pela altura física da coluna de líquido",
      "Requer recarga ou ajuste frequente da coluna de meio"
    ],
    recommendedTubing: "Tubulação curta de silicone médico acoplada diretamente aos poços reservatórios.",
    recommendedConnectors: "Encaixe direto tipo slip-tip ou colunas de ponteiras de micropipeta.",
    bubbleTrapAdvice: "O próprio poço de alimentação vertical atua como armadilha de bolhas por flutuação natural."
  },
  {
    id: "rocker",
    name: "Plataforma Basculante / Balancim (Rocker / Tilting Platform)",
    category: "Organ-on-a-Chip Sem Tubulações (Tubeless)",
    bestApplication: "Chips tubeless com reservatórios integrados nas extremidades (ex: Mimetas OrganoPlate), co-culturas 3D sem tubos",
    flowStabilityRating: 3,
    recirculationSupport: true,
    longDurationSupport: true,
    flowRangeMinUlMin: 0.5,
    flowRangeMaxUlMin: 50,
    pulsatility: "continuous_smooth",
    pros: [
      "Zero tubulação externa: elimina risco de vazamento, bolhas em conexões e volume morto",
      "Fluxo bidirecional oscilatório suave, ideal para perfusão de esferoides",
      "Permite triagem em placas de 96 ou 384 chips simultaneamente",
      "Facilidade total de manuseio e centrifugação"
    ],
    cons: [
      "O fluxo inverte periodicamente de direção (não é estritamente unidirecional)",
      "O cisalhamento varia ciclicamente durante a inclinação do prato",
      "Não permite injeção contínua de drogas em fluxo unidirecional constante"
    ],
    recommendedTubing: "Nenhuma (Tubeless). O meio flui entre poços integrados na própria placa.",
    recommendedConnectors: "Canais microfluídicos de fundo de vidro integrados a microplacas SBS padrão.",
    bubbleTrapAdvice: "Desnecessário (o sistema é aberto e as bolhas sobem espontaneamente à superfície dos reservatórios)."
  },
  {
    id: "micropump",
    name: "Microbombas Piezoelétricas / Eletroosmóticas (Micropumps)",
    category: "Dispositivos Portáteis & Integrados On-Chip",
    bestApplication: "Dispositivos Point-of-Care autônomos, sistemas miniaturizados e biossensores implantáveis",
    flowStabilityRating: 4,
    recirculationSupport: true,
    longDurationSupport: true,
    flowRangeMinUlMin: 0.05,
    flowRangeMaxUlMin: 100,
    pulsatility: "moderate_pulse",
    pros: [
      "Dimensões milimétricas, integráveis na própria carcaça do chip",
      "Baixíssimo consumo de energia elétrica (alimentado por bateria 5V)",
      "Excelente para ensaios de campo ou sistemas fechados portáteis"
    ],
    cons: [
      "Sensível a partículas sólidas e entupimento por agregados celulares",
      "Custo mais alto por unidade e requisitos de eletrônica de acionamento"
    ],
    recommendedTubing: "Microtubos capilares de sílica fundida ou PEEK flexível.",
    recommendedConnectors: "Micro-virolas integradas de 1/32\" ou solda ultrassônica.",
    bubbleTrapAdvice: "Requer membrana micro-desgaseificadora hidrofóbica integrada ao módulo da bomba."
  }
];

export function recommendPumpingSetup(criteria: {
  continuous: boolean;
  recirculation: boolean;
  durationHours: number;
  multipleChannels: boolean;
  precisionCritical: boolean;
  tubelessPreferred: boolean;
}) {
  const { continuous, recirculation, durationHours, precisionCritical, tubelessPreferred } = criteria;

  if (tubelessPreferred) {
    return {
      primary: PUMP_SYSTEMS.find(p => p.id === "rocker")!,
      secondary: PUMP_SYSTEMS.find(p => p.id === "gravity")!,
      rationale: "Como o foco é operação simplificada sem tubulações externas dentro da incubadora, a plataforma basculante (Rocker) proporciona perfusão bidirecional sem risco de bolhas ou vazamentos."
    };
  }

  if (recirculation && durationHours >= 48) {
    return {
      primary: PUMP_SYSTEMS.find(p => p.id === "peristaltic")!,
      secondary: PUMP_SYSTEMS.find(p => p.id === "micropump")!,
      rationale: "Para ensaios de longa duração (>48h) com recirculação contínua de metabólitos, a bomba peristáltica com tubos Pharmed BPT é a escolha industrial padrão por permitir circuito fechado estéril."
    };
  }

  if (precisionCritical || !recirculation) {
    return {
      primary: durationHours > 72 ? PUMP_SYSTEMS.find(p => p.id === "pressure")! : PUMP_SYSTEMS.find(p => p.id === "syringe")!,
      secondary: PUMP_SYSTEMS.find(p => p.id === "peristaltic")!,
      rationale: precisionCritical
        ? "Para infusões com extrema estabilidade e calibração de doses/gradientes, bombas acionadas por pressão ou seringas de vidro oferecem fluxo livre de pulsação mecânica."
        : "A bomba de seringa padrão garante alimentação controlada para experimentos de infusão contínua direta."
    };
  }

  return {
    primary: PUMP_SYSTEMS.find(p => p.id === "peristaltic")!,
    secondary: PUMP_SYSTEMS.find(p => p.id === "pressure")!,
    rationale: "Configuração balanceada para experimentos biológicos com suporte a regime contínuo e flexibilidade de vazão."
  };
}
