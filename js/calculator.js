import { CONFIG } from "./config.js";

export const Calculator = {
  calculateEmission(distance, mode) {
    const factor = CONFIG.EMISSION_FACTORS[mode] ?? 0;
    return distance * factor;
  },

  calculateAllModes(distance) {
    return Object.keys(CONFIG.EMISSION_FACTORS).reduce((acc, mode) => {
      acc[mode] = this.calculateEmission(distance, mode);
      return acc;
    }, {});
  },

  calculateSavings(distance, baselineMode = "car") {
    const baseline = this.calculateEmission(distance, baselineMode);
    return Object.keys(CONFIG.EMISSION_FACTORS).reduce((acc, mode) => {
      acc[mode] = baseline - this.calculateEmission(distance, mode);
      return acc;
    }, {});
  },

  calculateCarbonCredits(emissionKg) {
    return emissionKg / CONFIG.CARBON_CREDIT.kgPerCredit;
  },

  estimateCreditPrice(credits) {
    return credits * CONFIG.CARBON_CREDIT.pricePerTon;
  },
};
