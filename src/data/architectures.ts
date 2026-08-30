import { DeviceArchitecture } from "../types";

export const DEVICE_ARCHITECTURES: DeviceArchitecture[] = [
  {
    id: "arch-01-single-chamber",
    name: "Single Chamber Perfusion",
    code: "ARCH-01",
    subtitle: "Câmara Única de Perfusão Direta",
    category: "Cultura Básica & Triagem",
    iconName: "Square",
    asciiDiagram: `
       Entrada
          ↓
  ─────────────────
  │               │
  │    Câmara     │
  │    celular    │
  │               │
  ─────────────────
          ↓
        Saída
`,
    description: "Arquitetura fundamental com fluxo laminar contínuo sobre monocamada celular ou hidrogel 3D imobilizado. Design robusto, baixa complexidade e facilidade de desarejamento.",
    recommendedFor: [
      "cultivo celular 2D dinâmico",
      "cultivo 3D em hidrogel",
      "exposição dinâmica a compostos",
      "citotoxicidade aguda",
      "triagem preliminar de fármacos/nanossistemas"
    ],
    advantages: [
      "Simplicidade máxima de fabricação e operação",
      "Fácil imageamento microscópico em tempo real",
      "Baixo volume morto e enchimento rápido sem aprisionamento de ar",
      "Distribuição uniforme de nutrientes e oxigênio"
    ],
    limitations: [
      "Não permite co-culturas compartimentadas fisicamente",
      "Ausência de barreira tecidual ou gradientes complexos",
      "Todo o leito celular recebe a mesma concentração de ativo"
    ],
    defaultDimensions: {
      numChambers: 1,
      chamberDiameterMm: 3.0,
      chamberHeightUm: 500,
      channelWidthUm: 600,
      channelHeightUm: 250,
      channelLengthMm: 15.0,
      inletCount: 1,
      outletCount: 1,
    },
    recommendedPump: "syringe",
    typicalFlowRateUlMin: 2.0,
    typicalShearStressDyne: 1.2,
    evidenceStudiesCount: 42,
    tags: ["2D Monolayer", "3D Hydrogel", "Single-Inlet", "Low-Cost"]
  },
  {
    id: "arch-02-dual-chamber",
    name: "Dual Chamber Co-Culture",
    code: "ARCH-02",
    subtitle: "Câmaras Paralelas com Comunicação Parácrina",
    category: "Co-Cultura & Interação Estroma",
    iconName: "Columns",
    asciiDiagram: `
  Entrada A ──> [ Célula A / Tumor ] ──┐
                                       ├──> Saída Comum
  Entrada B ──> [ Célula B / Estroma ] ─┘
`,
    description: "Duas câmaras de cultivo adjacentes conectadas por microfendas de difusão ou canais de micropilares. Permite a troca de sinalização parácrina e fatores solúveis sem mistura celular direta.",
    recommendedFor: [
      "co-cultura tumor-estroma / tumor-fibroblasto",
      "comunicação parácrina intercelular",
      "interação endotélio-pericito",
      "infiltração e quimiotaxia de células imunes",
      "ensaios de sinalização metabólica cruzada"
    ],
    advantages: [
      "Alimentação independente de meios com diferentes fatores de crescimento",
      "Permite quantificação isolada de secreções antes da convergência",
      "Interface hidrostática controlável por pressão capilar (phaseguide/pilares)",
      "Possibilidade de imageamento simultâneo das duas populações"
    ],
    limitations: [
      "Requer balanceamento preciso de pressões hidrostáticas entre entradas",
      "Risco de fluxo cruzado convectivo se o diferencial de pressão for desregulado"
    ],
    defaultDimensions: {
      numChambers: 2,
      chamberDiameterMm: 2.5,
      chamberHeightUm: 600,
      channelWidthUm: 500,
      channelHeightUm: 300,
      channelLengthMm: 20.0,
      inletCount: 2,
      outletCount: 1,
    },
    recommendedPump: "peristaltic",
    typicalFlowRateUlMin: 1.5,
    typicalShearStressDyne: 0.8,
    evidenceStudiesCount: 28,
    tags: ["Co-Culture", "Paracrine", "Dual-Inlet", "Stroma Interaction"]
  },
  {
    id: "arch-03-membrane-chip",
    name: "Membrane Barrier Chip",
    code: "ARCH-03",
    subtitle: "Interface Tecidual Bi-Camada com Membrana Porosa",
    category: "Modelos de Barreira Fisiológica",
    iconName: "Layers",
    asciiDiagram: `
         Canal Superior (Lúmen / Tecido A)
  ═════════════════════════════════════════════════
         células A (ex: epitélio intestinal)
  ─────────────────────────────────────────────────  <── Membrana Porosa (0.4–8 µm)
         células B (ex: endotélio vascular)
  ═════════════════════════════════════════════════
         Canal Inferior (Vascular / Meio Nutriente)
`,
    description: "Design padrão-ouro da Wyss Institute / Emulate para barreiras fisiológicas. Dois canais microfluídicos sobrepostos separados por uma membrana semipermeável (PET, PC ou PDMS poroso).",
    recommendedFor: [
      "gut-on-a-chip (barreira intestinal com microbiota)",
      "BBB-on-a-chip (barreira hematoencefálica com astrócitos/endotélio)",
      "lung-on-a-chip (interface ar-líquido alveolar)",
      "skin-on-a-chip & barreira epidermal",
      "transporte e permeabilidade trans-epitelial de fármacos e nanossistemas"
    ],
    advantages: [
      "Recriação de interfaces lúmen-vascular com cisalhamento independente",
      "Permite medição de TEER (Resistência Elétrica Trans-epitelial) online com eletrodos integrados",
      "Compatível com interface ar-líquido (ALI) no canal superior",
      "Alta correlação clínica e fisiológica"
    ],
    limitations: [
      "Fabricação multi-camada exige alinhamento de máscaras e colagem de membrana",
      "Possibilidade de adsorção inespecífica de moléculas hidrofóbicas na membrana"
    ],
    defaultDimensions: {
      numChambers: 2,
      chamberDiameterMm: 2.0,
      chamberHeightUm: 400,
      channelWidthUm: 800,
      channelHeightUm: 300,
      channelLengthMm: 25.0,
      membranePoreSizeUm: 0.4,
      inletCount: 2,
      outletCount: 2,
    },
    recommendedPump: "peristaltic",
    typicalFlowRateUlMin: 1.0,
    typicalShearStressDyne: 0.2,
    evidenceStudiesCount: 64,
    tags: ["Organ-on-a-Chip", "TEER Ready", "Air-Liquid Interface", "Gut/BBB/Lung"]
  },
  {
    id: "arch-04-gradient-generator",
    name: "Christmas-Tree Gradient Generator",
    code: "ARCH-04",
    subtitle: "Rede Bifurcada de Mistura e Diluição Controlada",
    category: "Gradientes & Dose-Resposta",
    iconName: "GitFork",
    asciiDiagram: `
  Solução A (100%) ──┐
                     ├──┬──┬──┬──> Câmara 1 (100%)
                     │  │  │  │  > Câmara 2 (75%)
  Solução B (0%)   ──┘  │  │  │  > Câmara 3 (50%)
                        │  │  │  > Câmara 4 (25%)
                                 > Câmara 5 (0%)
`,
    description: "Rede em árvore de diluição microfluídica que mescla laminamente dois fluxos (ex: meio puro e concentração máxima do ativo) em proporções precisas (0%, 25%, 50%, 75%, 100%) em um único chip.",
    recommendedFor: [
      "curvas dose-resposta em chip único (IC50 dinâmico)",
      "ensaios de quimiotaxia e migração tumoral / leucocitária",
      "gradientes de oxigênio (hipóxia) e pH",
      "toxicidade farmacológica e testes de limites de segurança",
      "triagem combinatória de 2 ou mais ativos"
    ],
    advantages: [
      "Gera 5 a 8 concentrações perfeitamente estáveis sem pipetagem manual",
      "Reduz drasticamente o consumo de nanossistemas e reagentes caros",
      "Elimina erros de diluição seriada manual",
      "Condições ambientais idênticas para todos os pontos da curva"
    ],
    limitations: [
      "Requer controle estrito e idêntico da vazão nas duas entradas",
      "Sensível a bolhas que possam bloquear ramos individuais da árvore"
    ],
    defaultDimensions: {
      numChambers: 5,
      chamberDiameterMm: 1.5,
      chamberHeightUm: 300,
      channelWidthUm: 200,
      channelHeightUm: 150,
      channelLengthMm: 35.0,
      inletCount: 2,
      outletCount: 5,
    },
    recommendedPump: "pressure",
    typicalFlowRateUlMin: 3.0,
    typicalShearStressDyne: 0.5,
    evidenceStudiesCount: 35,
    tags: ["Gradient", "Dose-Response", "Chemotaxis", "IC50 On-Chip"]
  },
  {
    id: "arch-05-microtumor-array",
    name: "Microtumor / Spheroid Array Chip",
    code: "ARCH-05",
    subtitle: "Matriz de Micropocilhas com Aprisionamento Hidrodinâmico",
    category: "Microtumores 3D & Screening de Alto Conteúdo",
    iconName: "Grid",
    asciiDiagram: `
            Entrada de Meio / Nanossistema
                        ↓
            ●   ●   ●   ●   (Micropocilhas de Aprisionamento)
            ●   ●   ●   ●   (com U-shaped pillars ou microwells)
            ●   ●   ●   ●   (8 a 32 esferoides individuais)
                        ↓
                 Saída / Coleta
`,
    description: "Chip microfluídico contendo um leito de micropocilhas ou pilares em 'U' hidrodinâmicos para capturar e reter uniformemente microtumores ou organoides 3D sob perfusão contínua não-destrutiva.",
    recommendedFor: [
      "triagem de nanossistemas e nanomedicinas em microtumores 3D",
      "avaliação da penetração de nanopartículas em esferoides",
      "biópsias tumorais derivadas de pacientes (PDX on chip)",
      "cultivo longo (>72h) de organoides com amostragem dinâmica",
      "screening paralelo e ensaios de viabilidade multiparamétricos"
    ],
    advantages: [
      "Retém dezenas de esferoides sem o risco de serem lavados pelo fluxo",
      "Perfusão intersticial de baixo cisalhamento (<0.1 dyn/cm²), imitando o estroma tumoral",
      "Excelente para time-lapse confocal de fluorescência e penetração de nanopartículas",
      "Gera dados estatísticos robustos ($N \\ge 8-32$) por dispositivo"
    ],
    limitations: [
      "Requer homogeneidade no tamanho dos esferoides carregados para aprisionamento uniforme",
      "Protocolo de seeding celular precisa de controle fino de vazão de carregamento"
    ],
    defaultDimensions: {
      numChambers: 8,
      chamberDiameterMm: 2.0,
      chamberHeightUm: 800,
      channelWidthUm: 600,
      channelHeightUm: 350,
      channelLengthMm: 30.0,
      inletCount: 1,
      outletCount: 1,
    },
    recommendedPump: "peristaltic",
    typicalFlowRateUlMin: 2.5,
    typicalShearStressDyne: 0.05,
    evidenceStudiesCount: 53,
    tags: ["3D Spheroids", "Patient Derived", "Nanomedicine", "Confocal Ready"]
  },
  {
    id: "arch-06-multi-organ",
    name: "Multi-Organ Cascade Platform",
    code: "ARCH-06",
    subtitle: "Conexão Fisiológica em Série/Paralelo (ex: Intestino-Fígado-Tumor)",
    category: "Farmacocinética & ADME On-a-Chip",
    iconName: "Network",
    asciiDiagram: `
  [ Reservatório ] ──> [ Gut-on-Chip ] ──> [ Liver-on-Chip ] ──> [ Tumor Target ]
         ▲                                                              │
         └────────────────── Recirculação Peristáltica ─────────────────┘
`,
    description: "Plataforma multi-modular que conecta compartimentos de diferentes tecidos mimetizando a circulação sistêmica. Permite avaliar absorção oral, biotransformação hepática e eficácia no tecido-alvo.",
    recommendedFor: [
      "estudos ADME-Tox integrados (Absorção, Distribuição, Metabolismo, Excreção)",
      "profármacos e nanossistemas metabolizados pelo fígado antes da ação antitumoral",
      "toxicidade secundária em órgãos distantes (cardiotoxicidade, nefrotoxicidade)",
      "interação eixo intestino-cérebro ou intestino-fígado"
    ],
    advantages: [
      "Capta efeitos de primeira passagem metabólica hepática e toxicidade sistêmica",
      "Recirculação contínua com razão fisiológica de meios de cultura",
      "Representa o nível máximo de sofisticação in vitro antes dos testes animais"
    ],
    limitations: [
      "Alta complexidade operacional, exigindo formulação de meio universal (Universal Blood Surrogate)",
      "Risco aumentado de vazamentos e bolhas em circuitos com múltiplas conexões"
    ],
    defaultDimensions: {
      numChambers: 3,
      chamberDiameterMm: 4.0,
      chamberHeightUm: 1000,
      channelWidthUm: 800,
      channelHeightUm: 400,
      channelLengthMm: 60.0,
      inletCount: 1,
      outletCount: 1,
    },
    recommendedPump: "peristaltic",
    typicalFlowRateUlMin: 5.0,
    typicalShearStressDyne: 0.4,
    evidenceStudiesCount: 19,
    tags: ["Multi-Organ", "ADMET", "Pharmacokinetics", "Systemic Loop"]
  },
  {
    id: "arch-07-pneumatic-stretch",
    name: "Mechanically Actuated (Stretch) Chip",
    code: "ARCH-07",
    subtitle: "Chip com Canais de Vácuo Laterais para Estiramento Cíclico",
    category: "Mecanobiologia & Órgãos Dinâmicos",
    iconName: "Activity",
    asciiDiagram: `
    [ Canal de Vácuo ] ──>   [ Canal Superior / Epitélio ]   <── [ Canal de Vácuo ]
     (Ciclo 0.2 Hz)    ──>   [ Membrana Flexível PDMS ]      <──  (Ciclo 0.2 Hz)
                             [ Canal Inferior / Endotélio ]
`,
    description: "Dispositivo dotado de câmaras de vácuo laterais que, quando submetidas a pressão negativa cíclica, flexionam lateralmente uma membrana elástica de PDMS, simulando a respiração alveolar ou o peristaltismo intestinal.",
    recommendedFor: [
      "lung-on-a-chip respiratório com estiramento mecânico de 5–15%",
      "gut-on-a-chip com motilidade peristáltica ativa",
      "modelos de mecanotransdução endotelial sob pulsação vascular",
      "dano alveolar induzido por ventilação mecânica"
    ],
    advantages: [
      "Aumenta a diferenciação celular, formação de vilosidades intestinais e secreção de surfactante",
      "Replica forças mecânicas reais que órgãos sofrem in vivo",
      "Previne a senescência precoce de linhagens primárias"
    ],
    limitations: [
      "Exige módulo adicional de controle pneumático (bomba de vácuo oscilatória)",
      "Restrito a materiais flexíveis com alta memória elástica (PDMS vulcanizado)"
    ],
    defaultDimensions: {
      numChambers: 2,
      chamberDiameterMm: 2.0,
      chamberHeightUm: 500,
      channelWidthUm: 1000,
      channelHeightUm: 300,
      channelLengthMm: 20.0,
      membranePoreSizeUm: 0.4,
      inletCount: 2,
      outletCount: 2,
    },
    recommendedPump: "pressure",
    typicalFlowRateUlMin: 1.5,
    typicalShearStressDyne: 0.3,
    evidenceStudiesCount: 22,
    tags: ["Cyclic Stretch", "Breathing Lung", "Peristalsis", "Mechanobiology"]
  }
];
