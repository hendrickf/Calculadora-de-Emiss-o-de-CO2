import { CONFIG } from "./config.js";

const uiState = {
  initialized: false,
  elements: {},
};

export function initUI() {
  uiState.elements = {
    emissionValue: document.getElementById("emission-value"),
    emissionMeta: document.getElementById("emission-meta"),
    creditsValue: document.getElementById("credits-value"),
    creditsMeta: document.getElementById("credits-meta"),
    priceValue: document.getElementById("price-value"),
    comparisonGrid: document.getElementById("comparison-grid"),
    creditsTotal: document.getElementById("credits-total"),
    creditsPrice: document.getElementById("credits-price"),
    spinner: document.querySelector(".spinner"),
    submitButton: document.querySelector(".primary-btn"),
    resultSections: document.querySelectorAll(".result-section"),
  };
  uiState.initialized = true;
}

function getElements() {
  if (!uiState.initialized) {
    initUI();
  }
  return uiState.elements;
}

export function formatNumber(value, digits = 2) {
  return Number(value).toLocaleString("pt-BR", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
}

export function formatCurrency(value) {
  return Number(value).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

export function showElement(element) {
  element.classList.remove("hidden");
}

export function hideElement(element) {
  element.classList.add("hidden");
}

export function scrollToElement(element) {
  element.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function showLoading() {
  const { spinner, submitButton } = getElements();
  if (spinner) {
    spinner.classList.add("active");
    spinner.setAttribute("aria-hidden", "false");
  }
  if (submitButton) {
    submitButton.disabled = true;
  }
}

export function hideLoading() {
  const { spinner, submitButton } = getElements();
  if (spinner) {
    spinner.classList.remove("active");
    spinner.setAttribute("aria-hidden", "true");
  }
  if (submitButton) {
    submitButton.disabled = false;
  }
}

export function renderResults({ distance, mode, emissionKg, credits, price }) {
  const { emissionValue, emissionMeta, creditsValue, creditsMeta, priceValue } =
    getElements();
  const modeLabel = CONFIG.TRANSPORT_MODES[mode]?.label ?? mode;

  emissionValue.textContent = `${formatNumber(emissionKg, 2)} kg CO2`;
  emissionMeta.textContent = `Distancia ${formatNumber(distance, 1)} km · modo ${
    modeLabel.toLowerCase()
  }`;
  creditsValue.textContent = `${formatNumber(credits, 3)} creditos`;
  creditsMeta.textContent = `${formatNumber(credits, 3)} tonelada`;
  priceValue.textContent = formatCurrency(price);
}

export function renderComparison({ comparison, savings, baselineMode = "car" }) {
  const { comparisonGrid } = getElements();
  comparisonGrid.innerHTML = "";

  const values = Object.values(comparison);
  const maxValue = values.length ? Math.max(...values) : 0;
  const baselineLabel = CONFIG.TRANSPORT_MODES[baselineMode]?.label ?? baselineMode;

  Object.keys(comparison).forEach((mode) => {
    const modeMeta = CONFIG.TRANSPORT_MODES[mode];
    const emission = comparison[mode];
    const percent = maxValue > 0 ? (emission / maxValue) * 100 : 0;
    const card = document.createElement("div");
    card.className = "comparison-card";
    card.innerHTML = `
      <div class="comparison-head">
        <span><span class="comparison-icon">${modeMeta.icon}</span> ${modeMeta.label}</span>
        <span class="comparison-value">${formatNumber(emission, 2)} kg CO2</span>
      </div>
      <div class="comparison-bar">
        <span style="width: ${percent}%; background: ${modeMeta.color};"></span>
      </div>
      <span class="comparison-factor">${formatNumber(
        CONFIG.EMISSION_FACTORS[mode],
        3
      )} kg/km</span>
      <span class="comparison-savings">Economia vs ${baselineLabel}: ${formatNumber(
        savings[mode],
        2
      )} kg</span>
    `;
    comparisonGrid.appendChild(card);
  });
}

export function renderCarbonCredits({ credits, price }) {
  const { creditsTotal, creditsPrice } = getElements();
  creditsTotal.textContent = `${formatNumber(credits, 3)} creditos`;
  creditsPrice.textContent = formatCurrency(price);
}
