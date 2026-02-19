import { CONFIG, populateDatalist, setupDistanceAutofill } from "./config.js";
import { Calculator } from "./calculator.js";
import {
  initUI,
  showLoading,
  hideLoading,
  renderResults,
  renderComparison,
  renderCarbonCredits,
  showElement,
  hideElement,
  scrollToElement,
} from "./ui.js";

document.addEventListener("DOMContentLoaded", () => {
  initUI();

  const form = document.getElementById("calc-form");
  const originInput = document.getElementById("origin");
  const destinationInput = document.getElementById("destination");
  const distanceInput = document.getElementById("distance");
  const clearButton = document.getElementById("clear-btn");
  const resultSections = document.querySelectorAll(".result-section");
  const comparisonGrid = document.getElementById("comparison-grid");
  const emissionValue = document.getElementById("emission-value");
  const emissionMeta = document.getElementById("emission-meta");
  const creditsValue = document.getElementById("credits-value");
  const creditsMeta = document.getElementById("credits-meta");
  const priceValue = document.getElementById("price-value");
  const creditsTotal = document.getElementById("credits-total");
  const creditsPrice = document.getElementById("credits-price");

  populateDatalist("cities");
  setupDistanceAutofill({ originInput, destinationInput, distanceInput });

  clearButton.addEventListener("click", () => {
    form.reset();
    distanceInput.value = "";
    comparisonGrid.innerHTML = "";
    emissionValue.textContent = "0 kg CO2";
    emissionMeta.textContent = "Distancia 0 km · modo bicicleta";
    creditsValue.textContent = "0 creditos";
    creditsMeta.textContent = "0 tonelada";
    priceValue.textContent = "R$ 0,00";
    creditsTotal.textContent = "0 creditos";
    creditsPrice.textContent = "R$ 0,00";

    resultSections.forEach((section) => hideElement(section));
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    try {
      const origin = originInput.value.trim();
      const destination = destinationInput.value.trim();
      const distance = Number(distanceInput.value || 0);
      const mode = form.mode.value;

      if (!origin || !destination) {
        throw new Error("Informe origem e destino.");
      }

      if (!distance || distance <= 0) {
        throw new Error("Informe uma distancia valida.");
      }

      showLoading();

      setTimeout(() => {
        try {
          const emissionKg = Calculator.calculateEmission(distance, mode);
          const comparison = Calculator.calculateAllModes(distance);
          const savings = Calculator.calculateSavings(distance, "car");
          const credits = Calculator.calculateCarbonCredits(emissionKg);
          const price = Calculator.estimateCreditPrice(credits);

          renderResults({ distance, mode, emissionKg, credits, price });
          renderComparison({ comparison, savings, baselineMode: "car" });
          renderCarbonCredits({ credits, price });

          resultSections.forEach((section) => {
            showElement(section);
            section.classList.add("fade-in");
            setTimeout(() => section.classList.remove("fade-in"), 600);
          });

          hideLoading();
          scrollToElement(document.getElementById("results"));
        } catch (error) {
          hideLoading();
          window.alert("Falha ao calcular emissao. Tente novamente.");
        }
      }, 1500);
    } catch (error) {
      hideLoading();
      window.alert(error.message);
    }
  });
});
