import { CITIES, ROUTES } from "./routes-data.js";

export const CONFIG = {
  EMISSION_FACTORS: {
    bike: 0,
    car: 0.12,
    bus: 0.089,
    truck: 0.96,
  },
  TRANSPORT_MODES: {
    bike: { label: "Bicicleta", icon: "🚲", color: "#8bc99f" },
    car: { label: "Carro", icon: "🚗", color: "#f0a04b" },
    bus: { label: "Onibus", icon: "🚌", color: "#4ba3c7" },
    truck: { label: "Caminhao", icon: "🚚", color: "#9e6d4b" },
  },
  CARBON_CREDIT: {
    pricePerTon: 52,
    kgPerCredit: 1000,
  },
};

const ROUTE_MAP = new Map();

function normalize(value) {
  return value.trim().toLowerCase();
}

function makeKey(origin, destination) {
  return `${normalize(origin)}|${normalize(destination)}`;
}

ROUTES.forEach((route) => {
  ROUTE_MAP.set(makeKey(route.from, route.to), route.distance);
  ROUTE_MAP.set(makeKey(route.to, route.from), route.distance);
});

function estimateDistance(origin, destination) {
  const base = `${normalize(origin)}-${normalize(destination)}`;
  let hash = 0;
  for (let i = 0; i < base.length; i += 1) {
    hash = (hash << 5) - hash + base.charCodeAt(i);
    hash |= 0;
  }
  const normalized = Math.abs(hash % 120) + 3;
  return Number((normalized + base.length / 8).toFixed(1));
}

export function populateDatalist(datalistId = "cities") {
  const datalist = document.getElementById(datalistId);
  if (!datalist) {
    return;
  }
  datalist.innerHTML = "";
  const fragment = document.createDocumentFragment();
  [...CITIES].sort().forEach((city) => {
    const option = document.createElement("option");
    option.value = city;
    fragment.appendChild(option);
  });
  datalist.appendChild(fragment);
}

export function setupDistanceAutofill({
  originInput,
  destinationInput,
  distanceInput,
}) {
  const updateDistance = () => {
    if (!originInput.value || !destinationInput.value) {
      distanceInput.value = "";
      return;
    }

    const key = makeKey(originInput.value, destinationInput.value);
    const fromMap = ROUTE_MAP.get(key);
    const distance = fromMap ?? estimateDistance(originInput.value, destinationInput.value);
    distanceInput.value = Number(distance).toFixed(1);
  };

  originInput.addEventListener("input", updateDistance);
  destinationInput.addEventListener("input", updateDistance);
  originInput.addEventListener("change", updateDistance);
  destinationInput.addEventListener("change", updateDistance);

  return updateDistance;
}
