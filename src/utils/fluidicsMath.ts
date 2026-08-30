export interface FluidicsCalculationResult {
  hydraulicDiameterUm: number;
  crossSectionAreaUm2: number;
  meanVelocityMmS: number;
  reynoldsNumber: number;
  isLaminar: boolean;
  hydraulicResistancePaSM3: number;
  pressureDropPa: number;
  pressureDropMbar: number;
  wallShearStressPa: number;
  wallShearStressDyneCm2: number;
  shearRateS1: number;
  chamberVolumeUl: number;
  totalChipVolumeUl: number;
  residenceTimeSeconds: number;
  totalPerfusionVolumeMl: number;
  physiologicalStatus: {
    regime: "endothelial" | "capillary" | "interstitial_3D" | "mucosal_epithelial" | "high_shear";
    safetyRating: "optimal" | "acceptable" | "excessive" | "stagnant";
    message: string;
    targetReference: string;
  };
}

export function calculateFluidics(params: {
  flowRateUlMin: number;
  channelWidthUm: number;
  channelHeightUm: number;
  channelLengthMm: number;
  numChambers: number;
  chamberDiameterMm: number;
  chamberHeightUm: number;
  fluidViscosityCP?: number; // centipoise (mPa.s)
  fluidDensityGcm3?: number; // g/cm³
  durationHours: number;
  biologicalModelType?: "2D" | "3D";
}): FluidicsCalculationResult {
  const {
    flowRateUlMin,
    channelWidthUm,
    channelHeightUm,
    channelLengthMm,
    numChambers,
    chamberDiameterMm,
    chamberHeightUm,
    fluidViscosityCP = 0.90, // culture media at 37C approx 0.90 cP
    fluidDensityGcm3 = 1.0,
    durationHours,
    biologicalModelType = "3D",
  } = params;

  // Safe checks to avoid division by zero
  const w_um = Math.max(10, channelWidthUm);
  const h_um = Math.max(10, channelHeightUm);
  const L_mm = Math.max(0.1, channelLengthMm);
  const Q_ul_min = Math.max(0.001, flowRateUlMin);

  // Conversion to SI units
  const w_m = w_um * 1e-6;
  const h_m = h_um * 1e-6;
  const L_m = L_mm * 1e-3;
  const Q_m3_s = (Q_ul_min * 1e-9) / 60; // 1 uL/min = 1e-9 m3 / 60 s
  const mu_Pa_s = fluidViscosityCP * 1e-3; // 1 cP = 1e-3 Pa.s
  const rho_kg_m3 = fluidDensityGcm3 * 1000;

  // 1. Cross sectional area and Hydraulic Diameter
  const A_m2 = w_m * h_m;
  const crossSectionAreaUm2 = w_um * h_um;
  const Dh_m = (2 * w_m * h_m) / (w_m + h_m);
  const hydraulicDiameterUm = Dh_m * 1e6;

  // 2. Mean fluid velocity
  const v_m_s = Q_m3_s / A_m2;
  const meanVelocityMmS = v_m_s * 1000;

  // 3. Reynolds Number Re = (rho * v * Dh) / mu
  const reynoldsNumber = (rho_kg_m3 * v_m_s * Dh_m) / mu_Pa_s;
  const isLaminar = reynoldsNumber < 2000;

  // 4. Hydraulic Resistance (Shah & London rectangular approximation)
  // Ensure aspect ratio alpha <= 1
  const minDim = Math.min(w_m, h_m);
  const maxDim = Math.max(w_m, h_m);
  const alpha = minDim / maxDim;
  const correctionFactor = 1 - 0.630 * alpha;
  const hydraulicResistancePaSM3 = (12 * mu_Pa_s * L_m) / (maxDim * Math.pow(minDim, 3) * Math.max(0.1, correctionFactor));

  // 5. Pressure Drop Delta P = Q * Rh
  const pressureDropPa = Q_m3_s * hydraulicResistancePaSM3;
  const pressureDropMbar = pressureDropPa / 100;

  // 6. Wall Shear Stress tau = (6 * mu * Q) / (w * h^2) where h is smaller dimension
  // tau in Pascals (Pa)
  const smallerDim_m = Math.min(w_m, h_m);
  const largerDim_m = Math.max(w_m, h_m);
  const wallShearStressPa = (6 * mu_Pa_s * Q_m3_s) / (largerDim_m * Math.pow(smallerDim_m, 2));
  
  // 1 Pa = 10 dyne/cm²
  const wallShearStressDyneCm2 = wallShearStressPa * 10;
  const shearRateS1 = wallShearStressPa / mu_Pa_s;

  // 7. Volumes
  // Cylinder chamber: V = pi * (d/2)^2 * h
  const chamberRadiusMm = chamberDiameterMm / 2;
  const chamberVolumeMm3 = Math.PI * Math.pow(chamberRadiusMm, 2) * (chamberHeightUm / 1000);
  const chamberVolumeUl = chamberVolumeMm3; // 1 mm3 = 1 uL
  
  // Channel volume: w * h * L
  const channelVolumeMm3 = (w_um / 1000) * (h_um / 1000) * L_mm;
  const channelVolumeUl = channelVolumeMm3;
  
  const totalChipVolumeUl = (chamberVolumeUl * numChambers) + channelVolumeUl;

  // 8. Residence time in chip (t = V / Q)
  const residenceTimeSeconds = (totalChipVolumeUl / Q_ul_min) * 60;

  // 9. Total media required for experiment duration
  const totalPerfusionVolumeMl = (Q_ul_min * 60 * durationHours) / 1000;

  // 10. Physiological Safety Evaluation
  let regime: "endothelial" | "capillary" | "interstitial_3D" | "mucosal_epithelial" | "high_shear" = "interstitial_3D";
  let safetyRating: "optimal" | "acceptable" | "excessive" | "stagnant" = "optimal";
  let message = "";
  let targetReference = "";

  if (biologicalModelType === "3D") {
    // Interstitial flow for spheroids, tumors, organoids
    // Ideal: 0.01 - 0.1 dyne/cm²
    if (wallShearStressDyneCm2 < 0.005) {
      regime = "interstitial_3D";
      safetyRating = "stagnant";
      message = "Vazão muito baixa: risco de acúmulo de metabólitos ácidos e hipóxia no centro dos esferoides.";
      targetReference = "Faixa fisiológica intersticial ideal: 0,01 a 0,10 dyn/cm²";
    } else if (wallShearStressDyneCm2 <= 0.15) {
      regime = "interstitial_3D";
      safetyRating = "optimal";
      message = "Excelente: cisalhamento na faixa fisiológica intersticial ideal para microtumores/organoides 3D sem desagregação mecânica.";
      targetReference = "Faixa fisiológica intersticial ideal: 0,01 a 0,10 dyn/cm²";
    } else if (wallShearStressDyneCm2 <= 0.5) {
      regime = "interstitial_3D";
      safetyRating = "acceptable";
      message = "Cisalhamento moderado: aceitável, mas monitore integridade de esferoides sem matriz densa.";
      targetReference = "Faixa fisiológica intersticial ideal: 0,01 a 0,10 dyn/cm²";
    } else {
      regime = "high_shear";
      safetyRating = "excessive";
      message = "Atenção: tensão de cisalhamento elevada para modelos 3D! Risco de destacar células e desintegrar microtumores.";
      targetReference = "Limite seguro para 3D sem cápsula: < 0,20 dyn/cm²";
    }
  } else {
    // 2D endothelial or epithelial
    if (wallShearStressDyneCm2 < 0.5) {
      regime = "mucosal_epithelial";
      safetyRating = "acceptable";
      message = "Regime de baixo cisalhamento, apropriado para epitélio intestinal ou estático/quiescente.";
      targetReference = "Epitélio / Barreira mucosal: 0,05 a 1,0 dyn/cm²";
    } else if (wallShearStressDyneCm2 <= 15.0) {
      regime = "endothelial";
      safetyRating = "optimal";
      message = "Faixa biomimética arterial/venosa ideal: induz alinhamento celular e ativação mecânica saudável de células endoteliais.";
      targetReference = "Endotélio vascular fisiológico: 1,0 a 15,0 dyn/cm²";
    } else if (wallShearStressDyneCm2 <= 30.0) {
      regime = "capillary";
      safetyRating = "acceptable";
      message = "Cisalhamento alto compatível com fluxo arteriolar intenso.";
      targetReference = "Arteríolas / Vasos de alta resistência: 15 a 30 dyn/cm²";
    } else {
      regime = "high_shear";
      safetyRating = "excessive";
      message = "Alerta: Cisalhamento patológico / estenose vascular (>30 dyn/cm²). Pode causar descolamento de monocamadas 2D.";
      targetReference = "Limite fisiológico vascular: < 20 dyn/cm²";
    }
  }

  return {
    hydraulicDiameterUm: Number(hydraulicDiameterUm.toFixed(2)),
    crossSectionAreaUm2: Math.round(crossSectionAreaUm2),
    meanVelocityMmS: Number(meanVelocityMmS.toFixed(4)),
    reynoldsNumber: Number(reynoldsNumber.toFixed(5)),
    isLaminar,
    hydraulicResistancePaSM3: hydraulicResistancePaSM3,
    pressureDropPa: Number(pressureDropPa.toFixed(2)),
    pressureDropMbar: Number(pressureDropMbar.toFixed(3)),
    wallShearStressPa: Number(wallShearStressPa.toFixed(4)),
    wallShearStressDyneCm2: Number(wallShearStressDyneCm2.toFixed(4)),
    shearRateS1: Number(shearRateS1.toFixed(1)),
    chamberVolumeUl: Number(chamberVolumeUl.toFixed(3)),
    totalChipVolumeUl: Number(totalChipVolumeUl.toFixed(3)),
    residenceTimeSeconds: Number(residenceTimeSeconds.toFixed(1)),
    totalPerfusionVolumeMl: Number(totalPerfusionVolumeMl.toFixed(2)),
    physiologicalStatus: {
      regime,
      safetyRating,
      message,
      targetReference,
    },
  };
}
