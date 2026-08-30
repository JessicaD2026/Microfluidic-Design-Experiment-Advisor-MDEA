import { BiologicalModelPreset } from "../types";

export const BIOLOGICAL_MODEL_PRESETS: BiologicalModelPreset[] = [
  {
    id: "tumor-breast",
    organ: "Tumor-on-a-Chip",
    subsystem: "Câncer de Mama (Triple Negative / Luminal)",
    application: "Triagem de Nanossistemas & Quimioterápicos",
    complexityTiers: [
      {
        tier: "simple",
        label: "Modelo Simples: Microtumor 3D Monocelular",
        description: "Esferoides de MCF-7 ou MDA-MB-231 em hidrogel (Matrigel/Colágeno) sob perfusão contínua em câmara única ou poço.",
        cellComposition: ["MDA-MB-231 (Células tumorais de mama)"],
        architecture: "Single Chamber / Microtumor Array (ARCH-01 ou ARCH-05)",
        matrix: "Matrigel 50% + Colágeno tipo I (2.0 mg/mL)",
        flowRegime: "Perfusão intersticial contínua (1.5 µL/min)",
        costScore: 1,
        handsOnTimeHours: 4,
        physiologicalScore: 2
      },
      {
        tier: "intermediate",
        label: "Modelo Intermediário: Tumor + Fibroblastos Associados (CAF)",
        description: "Co-cultura de microtumores com fibroblastos estromais (CAF) simulando a desmoplasia e a barreira mecânica do estroma denso.",
        cellComposition: ["MDA-MB-231 (Tumor)", "CAF / MRC-5 (Fibroblastos Associados ao Câncer)"],
        architecture: "Dual Chamber Co-Culture (ARCH-02) ou Microtumor Array",
        matrix: "Colágeno I (3.0 mg/mL) com reticulação densa",
        flowRegime: "Perfusão contínua com gradiente intersticial (2.0 µL/min)",
        costScore: 2,
        handsOnTimeHours: 8,
        physiologicalScore: 3
      },
      {
        tier: "advanced",
        label: "Modelo Avançado: Tumor + Fibroblasto + Barreira Endotelial",
        description: "Compartimento tumoral 3D vascularizado com canal endotelial adjacente (HUVEC), mimetizando a extravasação e penetração de nanossistemas.",
        cellComposition: ["MDA-MB-231 (Tumor)", "CAF (Estroma)", "HUVEC (Células Endoteliais Vasculares)"],
        architecture: "Membrane Barrier Chip (ARCH-03) com canal vascularizado",
        matrix: "Hidrogel Fibrina-Colágeno I",
        flowRegime: "Fluxo vascular (10 µL/min, 2 dyn/cm²) + Drenagem intersticial (0.5 µL/min)",
        costScore: 4,
        handsOnTimeHours: 16,
        physiologicalScore: 4
      },
      {
        tier: "complex",
        label: "Modelo Complexo: Tumor + Estroma + Endotélio + Células Imunes (PBMC/CAR-T)",
        description: "Microambiente tumoral imunocompetente sob fluxo dinâmico, permitindo avaliar a resposta a imunoterapias e infiltração leucocitária.",
        cellComposition: ["MDA-MB-231", "CAF", "HUVEC", "PBMC isolados / Linfócitos T CD8+"],
        architecture: "Multi-Chamber Perfusion Array com monitoramento de citocinas",
        matrix: "Matriz Extracelular Descelularizada de Mama + Fibrina",
        flowRegime: "Perfusão contínua com recirculação de células imunes (3.0 µL/min)",
        costScore: 5,
        handsOnTimeHours: 28,
        physiologicalScore: 5
      }
    ]
  },
  {
    id: "gut-chip",
    organ: "Gut-on-a-Chip",
    subsystem: "Barreira Intestinal & Microbioma",
    application: "Absorção Oral, Permeabilidade & Eixo Imune",
    complexityTiers: [
      {
        tier: "simple",
        label: "Modelo Simples: Monocamada Epitelial em Canal Único",
        description: "Caco-2 cultivadas sob fluxo unidirecional para acelerar a diferenciação em enterócitos polarizados com microvilosidades.",
        cellComposition: ["Caco-2 (Enterócitos humanos)"],
        architecture: "Single Chamber Perfusion (ARCH-01)",
        matrix: "Colágeno I ou Fibronectina (100 µg/mL)",
        flowRegime: "Fluxo laminar contínuo (2.0 µL/min)",
        costScore: 1,
        handsOnTimeHours: 5,
        physiologicalScore: 2
      },
      {
        tier: "intermediate",
        label: "Modelo Intermediário: Interface Lúmen-Vascular em Membrana",
        description: "Caco-2 / HT29-MTX (produtoras de muco) no canal superior e endotélio vascular no canal inferior.",
        cellComposition: ["Caco-2 / HT29-MTX (Epitélio + Muco)", "HUVEC / HUVEC intestinal"],
        architecture: "Membrane Barrier Chip (ARCH-03)",
        matrix: "Membrana PET porosa (0.4 µm) revestida com Matrigel",
        flowRegime: "Duplo fluxo contra-corrente (1.5 µL/min luminal, 3.0 µL/min vascular)",
        costScore: 3,
        handsOnTimeHours: 12,
        physiologicalScore: 4
      },
      {
        tier: "advanced",
        label: "Modelo Avançado: Gut-on-a-Chip com Estiramento Mecânico Peristáltico",
        description: "Adição de deformação cíclica mecânica (10% de elongação, 0.15 Hz) que induz dobras tridimensionais tipo vilosidades in vivo.",
        cellComposition: ["Organoides intestinais primários derivados de pacientes", "Endotélio vascular"],
        architecture: "Mechanically Actuated Stretch Chip (ARCH-07)",
        matrix: "Matriz de Colágeno IV + Laminina",
        flowRegime: "Fluxo peristáltico + vácuo pneumático oscilante",
        costScore: 4,
        handsOnTimeHours: 20,
        physiologicalScore: 5
      },
      {
        tier: "complex",
        label: "Modelo Complexo: Gut-on-a-Chip com Microbioma Anaeróbio & Imunidade",
        description: "Câmara de oxigenação diferenciada mantendo bactérias probióticas/patógenas vivas no lúmen e monócitos/macrófagos na lâmina própria.",
        cellComposition: ["Enterócitos primários", "Endotélio", "L. rhamnosus / E. coli", "Macrófagos THP-1"],
        architecture: "Membrane Barrier Chip com Gradiente de Oxigênio Integrado",
        matrix: "Hidrogel Mucina/Matrigel",
        flowRegime: "Perfusão contínua com perfusato anaeróbio superior e normóxico inferior",
        costScore: 5,
        handsOnTimeHours: 32,
        physiologicalScore: 5
      }
    ]
  },
  {
    id: "bbb-chip",
    organ: "BBB-on-a-Chip",
    subsystem: "Barreira Hematoencefálica",
    application: "Penetração de Nanofármacos no Sistema Nervoso Central",
    complexityTiers: [
      {
        tier: "simple",
        label: "Modelo Simples: Monocamada Endotelial Cerebral",
        description: "hCMEC/D3 cultivada sob cisalhamento fisiológico para induzir expressão de junções oclusivas (Claudina-5, ZO-1).",
        cellComposition: ["hCMEC/D3 (Endotélio microvascular cerebral humano)"],
        architecture: "Single Chamber Perfusion (ARCH-01)",
        matrix: "Fibronectina + Colágeno IV",
        flowRegime: "Perfusão de cisalhamento moderado (5 µL/min, ~4 dyn/cm²)",
        costScore: 2,
        handsOnTimeHours: 6,
        physiologicalScore: 2
      },
      {
        tier: "intermediate",
        label: "Modelo Intermediário: Co-Cultura Endotélio + Astrócitos",
        description: "Endotélio cerebral no canal vascular e astrócitos na face oposta da membrana, projetando pés vasculares através dos poros.",
        cellComposition: ["hCMEC/D3", "Astrócitos primários humanos"],
        architecture: "Membrane Barrier Chip (ARCH-03)",
        matrix: "Membrana porosa de 0.4 µm com Poli-L-Lisina + Colágeno IV",
        flowRegime: "Fluxo vascular pulsátil (8 µL/min) + meio estático/perfusão cerebral (0.5 µL/min)",
        costScore: 3,
        handsOnTimeHours: 14,
        physiologicalScore: 4
      },
      {
        tier: "advanced",
        label: "Modelo Avançado: Unidade Neurovascular Tri-Celular (Endotélio + Pericitos + Astrócitos)",
        description: "Recriação tridimensional da unidade neurovascular com pericitos envoltos em matriz e astrócitos em hidrogel de suporte.",
        cellComposition: ["Endotélio derivado de iPSC", "Pericitos cerebrais", "Astrócitos humanos"],
        architecture: "Dual Chamber / 3D Hydrogel BBB Chip",
        matrix: "Hidrogel de Hialuronano + Gelatina reticulada",
        flowRegime: "Fluxo vascular laminar estável (10 µL/min) com eletrodos TEER embutidos",
        costScore: 4,
        handsOnTimeHours: 24,
        physiologicalScore: 5
      },
      {
        tier: "complex",
        label: "Modelo Complexo: Unidade Neurovascular com Neurônios Funcionais & Microglia",
        description: "Modelo completo capaz de registrar disparos de potenciais de ação neuronais e ativação inflamatória microglial durante translocação de fármacos.",
        cellComposition: ["Endotélio iPSC", "Pericitos", "Astrócitos", "Neurônios corticais", "Microglia humana"],
        architecture: "Multi-Compartment Neurovascular Network Chip",
        matrix: "Matriz Bioengenheirada de ECM Cerebral",
        flowRegime: "Perfusão multicanal independente com sensores ópticos de O2 e pH",
        costScore: 5,
        handsOnTimeHours: 36,
        physiologicalScore: 5
      }
    ]
  },
  {
    id: "liver-chip",
    organ: "Liver-on-a-Chip",
    subsystem: "Sinusoide Hepático & Metabolismo",
    application: "Hepatotoxicidade, Metabolismo de Fármacos e Depuração",
    complexityTiers: [
      {
        tier: "simple",
        label: "Modelo Simples: Hepatócitos 3D em Esferoides",
        description: "HepaRG ou hepatócitos primários mantidos como agregados 3D com alta atividade de citocromo P450 (CYP3A4).",
        cellComposition: ["HepaRG diferenciadas ou Hepatócitos Primários Humanos (PHH)"],
        architecture: "Microtumor / Spheroid Array (ARCH-05)",
        matrix: "Colágeno tipo I / Matrigel overlay",
        flowRegime: "Perfusão contínua de baixo estresse (1.0 µL/min)",
        costScore: 2,
        handsOnTimeHours: 6,
        physiologicalScore: 3
      },
      {
        tier: "intermediate",
        label: "Modelo Intermediário: Sinusoide Hepático com Células Endoteliais LSECs",
        description: "Compartimento de hepatócitos separado por micropilares ou membrana de um canal de células endoteliais sinusoidais fenestradas.",
        cellComposition: ["Hepatócitos primários", "LSEC (Células endoteliais sinusoidais)"],
        architecture: "Membrane Barrier Chip (ARCH-03) ou Dual Chamber",
        matrix: "Matriz de Colágeno I tipo 'sanduíche'",
        flowRegime: "Fluxo sinusoidal contínuo (2.5 µL/min)",
        costScore: 3,
        handsOnTimeHours: 12,
        physiologicalScore: 4
      },
      {
        tier: "advanced",
        label: "Modelo Avançado: Sinusoide Quad-Célula (Hepatócitos + LSEC + Células de Kupffer + Células Estreladas)",
        description: "Modelo para fibrose hepática, esteato-hepatite (NASH/MASH) e resposta inflamatória mediada por macrófagos residentes.",
        cellComposition: ["Hepatócitos PHH", "LSECs", "Células de Kupffer (Macrófagos hepáticos)", "Células Estreladas Hepáticas (HSC)"],
        architecture: "3D Micro-Sinusoid Multi-Layer Perfusion Platform",
        matrix: "ECM hepática biomimética",
        flowRegime: "Perfusão com recirculação e dosagem contínua de albumina e ureia",
        costScore: 5,
        handsOnTimeHours: 28,
        physiologicalScore: 5
      }
    ]
  },
  {
    id: "lung-chip",
    organ: "Lung-on-a-Chip",
    subsystem: "Alvéolo Pulmonar & Barreira Sangue-Ar",
    application: "Inalação de Aerossóis, Toxicidade de Nanopartículas & Fibrose",
    complexityTiers: [
      {
        tier: "simple",
        label: "Modelo Simples: Interface Ar-Líquido (ALI) Alveolar Estática",
        description: "Células A549 ou epitélio brônquico sobre membrana porosa com meio basolateral e ar apical.",
        cellComposition: ["A549 (Epitélio alveolar tipo II)"],
        architecture: "Membrane Chip com câmara aberta",
        matrix: "Colágeno I / Revestimento de Fibronectina",
        flowRegime: "Ar no lúmen superior, meio basal estático/lento",
        costScore: 2,
        handsOnTimeHours: 5,
        physiologicalScore: 2
      },
      {
        tier: "intermediate",
        label: "Modelo Intermediário: Barreira Alveolo-Capilar sob Perfusão",
        description: "Epitélio alveolar na câmara apical e endotélio capilar pulmonar na câmara vascular basal sob fluxo microfluídico.",
        cellComposition: ["hAEC (Epitélio alveolar primário)", "HULEC-5D (Endotélio microvascular pulmonar)"],
        architecture: "Membrane Barrier Chip (ARCH-03)",
        matrix: "Membrana elástica de PDMS microporosa (0.4 µm)",
        flowRegime: "Fluxo vascular contínuo (2.0 µL/min)",
        costScore: 3,
        handsOnTimeHours: 14,
        physiologicalScore: 4
      },
      {
        tier: "advanced",
        label: "Modelo Avançado: Alvéolo Respiratório Dinâmico com Estiramento Cíclico",
        description: "Chip Wyss Institute clássico com canais pneumáticos de vácuo aplicando 10% de estiramento cíclico (0.2 Hz) para simular expansão pulmonar in vivo.",
        cellComposition: ["Células alveolares primárias tipo I e II", "Células endoteliais capilares pulmonares"],
        architecture: "Mechanically Actuated Stretch Chip (ARCH-07)",
        matrix: "Membrana flexível PDMS tratada com Colágeno IV e Fibronectina",
        flowRegime: "Perfusão contínua + vácuo pneumático sincronizado",
        costScore: 5,
        handsOnTimeHours: 26,
        physiologicalScore: 5
      }
    ]
  }
];
