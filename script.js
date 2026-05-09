const trucks = [
  { id: "CAMION 01", zone: "Norte", points: 35, efficiency: 98, km: 28, fuel: 34 },
  { id: "CAMION 04", zone: "Centro", points: 42, efficiency: 85, km: 36, fuel: 47 },
  { id: "CAMION 07", zone: "Sur", points: 29, efficiency: 94, km: 24, fuel: 29 },
  { id: "CAMION 12", zone: "Oeste", points: 31, efficiency: 89, km: 33, fuel: 41 },
  { id: "CAMION 18", zone: "Este", points: 39, efficiency: 87, km: 35, fuel: 44 }
];

const collectionPoints = [
  { zone: "Norte", neighborhood: "Equipetrol", level: "Alto", frequency: "Diaria" },
  { zone: "Centro", neighborhood: "Casco Viejo", level: "Alto", frequency: "Diaria" },
  { zone: "Sur", neighborhood: "Villa Primero de Mayo", level: "Medio", frequency: "Interdiaria" },
  { zone: "Este", neighborhood: "Plan 3000", level: "Alto", frequency: "Diaria" },
  { zone: "Oeste", neighborhood: "Pampa de la Isla", level: "Bajo", frequency: "Semanal" }
];

const neighborhoodCatalog = [
  { keys: ["equipetrol"], zone: "Norte", name: "Equipetrol", lat: -17.7546, lng: -63.1816 },
  { keys: ["sirari", "barrio sirari"], zone: "Norte", name: "Sirari", lat: -17.7482, lng: -63.1904 },
  { keys: ["urubo", "el urubo"], zone: "Oeste", name: "Urubo", lat: -17.7527, lng: -63.2217 },
  { keys: ["pampa de la isla", "pampa"], zone: "Oeste", name: "Pampa de la Isla", lat: -17.7674, lng: -63.1397 },
  { keys: ["km 9 doble via la guardia", "km 9", "doble via la guardia", "la guardia"], zone: "Oeste", name: "Km 9 Doble Via La Guardia", lat: -17.8252, lng: -63.2376 },
  { keys: ["casco viejo", "centro", "plaza 24 de septiembre"], zone: "Centro", name: "Casco Viejo", lat: -17.7836, lng: -63.1779 },
  { keys: ["mercado central", "los pozos"], zone: "Centro", name: "Mercado Central", lat: -17.7898, lng: -63.1732 },
  { keys: ["plan 3000", "plan tres mil"], zone: "Este", name: "Plan 3000", lat: -17.8267, lng: -63.1239 },
  { keys: ["villa primero de mayo", "la villa", "villa 1ro de mayo", "villa 1 de mayo"], zone: "Sur", name: "Villa Primero de Mayo", lat: -17.8179, lng: -63.1709 },
  { keys: ["radial 17", "radial 17 y medio"], zone: "Sur", name: "Radial 17", lat: -17.8219, lng: -63.1903 },
  { keys: ["parque industrial"], zone: "Este", name: "Parque Industrial", lat: -17.7622, lng: -63.1548 },
  { keys: ["norte integrado"], zone: "Norte", name: "Norte Integrado", lat: -17.7366, lng: -63.1651 }
];

const detailContent = {
  dashboard: {
    title: "Panel de Control",
    cards: [
      ["OPERACION", "842 puntos atendidos", "Avance diario del 84.2% sobre la meta programada."],
      ["FLOTA", "28 camiones activos", "Dos unidades en revision preventiva antes de reasignacion."],
      ["OBJETIVO", "1000 puntos", "Mayor cobertura sin aumentar la cantidad de camiones disponibles."]
    ]
  },
  map: {
    title: "Mapa de Puntos",
    cards: [
      ["NORTE", "35 puntos", "Zona estable con cumplimiento alto y baja demora."],
      ["CENTRO", "42 puntos", "Mayor carga operativa; se recomienda apoyo temporal."],
      ["SUR", "29 puntos", "Ruta fluida con eficiencia superior al promedio."]
    ]
  },
  routes: {
    title: "Rutas Inteligentes",
    cards: [
      ["RUTA A", "2.4 km menos", "Desvio sugerido para reducir retorno vacio del Camion 04."],
      ["RUTA B", "12 min ahorrados", "Secuencia de puntos reordenada por prioridad media."],
      ["RUTA C", "Riesgo critico", "Punto rojo requiere reasignacion en la siguiente ventana."]
    ]
  },
  analytics: {
    title: "Analisis Predictivo",
    cards: [
      ["CONSUMO", "-45.2 litros", "Ahorro estimado con agrupamiento por densidad."],
      ["DEMANDA", "+8% centro", "Incremento previsto durante la franja de mayor trafico."],
      ["RIESGO", "1 alerta critica", "La ruta central concentra el mayor costo operativo."]
    ]
  }
};

const kpis = [
  ["TIEMPO POR RUTA", "3h 18m", "Promedio diario estimado"],
  ["KM RECORRIDOS", "88 km", "Suma de rutas activas"],
  ["PUNTOS POR CAMION", "33.3", "Carga equilibrada esperada"],
  ["EFICIENCIA", "92%", "Cobertura y consumo optimizados"]
];

const mapRoutes = {
  norte: {
    truck: "CAMION 01",
    zone: "Norte",
    label: "Ruta Norte",
    color: "#10d39b",
    normal: {
      label: "Ruta normal Norte",
      km: 28,
      minutes: 74,
      fuel: 34,
      path: [
        [-17.7598, -63.1853],
        [-17.7564, -63.1838],
        [-17.7546, -63.1816],
        [-17.7521, -63.1847],
        [-17.7482, -63.1904],
        [-17.7447, -63.1842],
        [-17.7414, -63.1708]
      ],
      stops: [
        { lat: -17.7598, lng: -63.1853, title: "Base Norte - Inicio" },
        { lat: -17.7546, lng: -63.1816, title: "Equipetrol - Punto alto" },
        { lat: -17.7482, lng: -63.1904, title: "Sirari - Punto medio" },
        { lat: -17.7414, lng: -63.1708, title: "Norte Integrado - Fin" }
      ]
    },
    alternative: {
      label: "Ruta alternativa Norte",
      km: 24.6,
      minutes: 61,
      fuel: 29.1,
      saving: "-3.4 km, -13 min, -4.9 L diesel",
      path: [
        [-17.7598, -63.1853],
        [-17.7551, -63.1828],
        [-17.7546, -63.1816],
        [-17.7502, -63.1798],
        [-17.7455, -63.1785],
        [-17.7463, -63.1854],
        [-17.7482, -63.1904],
        [-17.7414, -63.1708]
      ],
      stops: [
        { lat: -17.7598, lng: -63.1853, title: "Base Norte - Inicio" },
        { lat: -17.7546, lng: -63.1816, title: "Equipetrol - Punto alto" },
        { lat: -17.7455, lng: -63.1785, title: "Norte Interno - Punto bajo" },
        { lat: -17.7482, lng: -63.1904, title: "Sirari - Retorno optimizado" },
        { lat: -17.7414, lng: -63.1708, title: "Norte Integrado - Fin" }
      ]
    }
  },
  centro: {
    truck: "CAMION 04",
    zone: "Centro",
    label: "Ruta Centro",
    color: "#ffc21b",
    normal: {
      label: "Ruta normal Centro",
      km: 36,
      minutes: 86,
      fuel: 47,
      path: [
        [-17.7863, -63.1812],
        [-17.7836, -63.1779],
        [-17.7861, -63.1747],
        [-17.7898, -63.1732],
        [-17.7854, -63.1682],
        [-17.7818, -63.1644],
        [-17.7795, -63.1696]
      ],
      stops: [
        { lat: -17.7863, lng: -63.1812, title: "Base Centro - Inicio" },
        { lat: -17.7836, lng: -63.1779, title: "Casco Viejo - Punto alto" },
        { lat: -17.7898, lng: -63.1732, title: "Mercado Central - Punto critico" },
        { lat: -17.7818, lng: -63.1644, title: "Centro Este - Punto medio" },
        { lat: -17.7795, lng: -63.1696, title: "Centro - Fin" }
      ]
    },
    alternative: {
      label: "Ruta alternativa Centro",
      km: 31,
      minutes: 68,
      fuel: 39,
      saving: "-5.0 km, -18 min, -8.0 L diesel",
      path: [
        [-17.7863, -63.1812],
        [-17.7836, -63.1779],
        [-17.7818, -63.1644],
        [-17.7848, -63.1666],
        [-17.7898, -63.1732],
        [-17.7843, -63.1712],
        [-17.7795, -63.1696]
      ],
      stops: [
        { lat: -17.7863, lng: -63.1812, title: "Base Centro - Inicio" },
        { lat: -17.7836, lng: -63.1779, title: "Casco Viejo - Punto alto" },
        { lat: -17.7818, lng: -63.1644, title: "Centro Este - Retorno reducido" },
        { lat: -17.7898, lng: -63.1732, title: "Mercado Central - Punto critico" },
        { lat: -17.7795, lng: -63.1696, title: "Centro - Fin" }
      ]
    }
  },
  sur: {
    truck: "CAMION 07",
    zone: "Sur",
    label: "Ruta Sur",
    color: "#4f94ff",
    normal: {
      label: "Ruta normal Sur",
      km: 24,
      minutes: 62,
      fuel: 29,
      path: [
        [-17.8122, -63.1766],
        [-17.8154, -63.1748],
        [-17.8179, -63.1709],
        [-17.8218, -63.1684],
        [-17.8233, -63.1651],
        [-17.8274, -63.1631],
        [-17.8318, -63.1603]
      ],
      stops: [
        { lat: -17.8122, lng: -63.1766, title: "Base Sur - Inicio" },
        { lat: -17.8179, lng: -63.1709, title: "Villa Primero de Mayo - Punto medio" },
        { lat: -17.8233, lng: -63.1651, title: "Zona Sur - Punto alto" },
        { lat: -17.8318, lng: -63.1603, title: "Sur - Fin" }
      ]
    },
    alternative: {
      label: "Ruta alternativa Sur",
      km: 21.5,
      minutes: 53,
      fuel: 25.4,
      saving: "-2.5 km, -9 min, -3.6 L diesel",
      path: [
        [-17.8122, -63.1766],
        [-17.8162, -63.1719],
        [-17.8233, -63.1651],
        [-17.8208, -63.1687],
        [-17.8179, -63.1709],
        [-17.8256, -63.1638],
        [-17.8318, -63.1603]
      ],
      stops: [
        { lat: -17.8122, lng: -63.1766, title: "Base Sur - Inicio" },
        { lat: -17.8233, lng: -63.1651, title: "Zona Sur - Punto alto" },
        { lat: -17.8179, lng: -63.1709, title: "Villa Primero de Mayo - Punto medio" },
        { lat: -17.8318, lng: -63.1603, title: "Sur - Fin" }
      ]
    }
  },
  oeste: {
    truck: "CAMION 12",
    zone: "Oeste",
    label: "Ruta Oeste",
    color: "#b36bff",
    normal: {
      label: "Ruta normal Oeste",
      km: 33,
      minutes: 79,
      fuel: 41,
      path: [
        [-17.7708, -63.2027],
        [-17.7614, -63.2098],
        [-17.7527, -63.2217],
        [-17.7787, -63.2296],
        [-17.8064, -63.2358],
        [-17.8252, -63.2376],
        [-17.8032, -63.2114]
      ],
      stops: [
        { lat: -17.7708, lng: -63.2027, title: "Base Oeste - Inicio" },
        { lat: -17.7527, lng: -63.2217, title: "Urubo - Punto medio" },
        { lat: -17.8252, lng: -63.2376, title: "Km 9 Doble Via La Guardia - Punto alto" },
        { lat: -17.8032, lng: -63.2114, title: "Oeste - Fin" }
      ]
    },
    alternative: {
      label: "Ruta alternativa Oeste",
      km: 28.4,
      minutes: 64,
      fuel: 34.8,
      saving: "-4.6 km, -15 min, -6.2 L diesel",
      path: [
        [-17.7708, -63.2027],
        [-17.7854, -63.2076],
        [-17.8032, -63.2114],
        [-17.8147, -63.2259],
        [-17.8252, -63.2376],
        [-17.7902, -63.2291],
        [-17.7527, -63.2217]
      ],
      stops: [
        { lat: -17.7708, lng: -63.2027, title: "Base Oeste - Inicio" },
        { lat: -17.8032, lng: -63.2114, title: "Oeste - Consolidacion" },
        { lat: -17.8252, lng: -63.2376, title: "Km 9 Doble Via La Guardia - Punto alto" },
        { lat: -17.7527, lng: -63.2217, title: "Urubo - Retorno optimizado" }
      ]
    }
  },
  este: {
    truck: "CAMION 18",
    zone: "Este",
    label: "Ruta Este",
    color: "#ff7a45",
    normal: {
      label: "Ruta normal Este",
      km: 35,
      minutes: 83,
      fuel: 44,
      path: [
        [-17.7622, -63.1548],
        [-17.7658, -63.1471],
        [-17.7674, -63.1397],
        [-17.7894, -63.1328],
        [-17.8107, -63.1276],
        [-17.8267, -63.1239],
        [-17.8025, -63.1386]
      ],
      stops: [
        { lat: -17.7622, lng: -63.1548, title: "Parque Industrial - Inicio" },
        { lat: -17.7674, lng: -63.1397, title: "Pampa de la Isla - Punto bajo" },
        { lat: -17.8267, lng: -63.1239, title: "Plan 3000 - Punto alto" },
        { lat: -17.8025, lng: -63.1386, title: "Este - Fin" }
      ]
    },
    alternative: {
      label: "Ruta alternativa Este",
      km: 29.7,
      minutes: 66,
      fuel: 36.9,
      saving: "-5.3 km, -17 min, -7.1 L diesel",
      path: [
        [-17.7622, -63.1548],
        [-17.7674, -63.1397],
        [-17.7829, -63.1361],
        [-17.8025, -63.1386],
        [-17.8153, -63.1314],
        [-17.8267, -63.1239]
      ],
      stops: [
        { lat: -17.7622, lng: -63.1548, title: "Parque Industrial - Inicio" },
        { lat: -17.7674, lng: -63.1397, title: "Pampa de la Isla - Punto bajo" },
        { lat: -17.8025, lng: -63.1386, title: "Este - Agrupamiento" },
        { lat: -17.8267, lng: -63.1239, title: "Plan 3000 - Punto alto" }
      ]
    }
  }
};

const truckList = document.querySelector("#truckList");
const navItems = document.querySelectorAll(".nav-item");
const detailView = document.querySelector("#detailView");
const detailTitle = document.querySelector("#detailTitle");
const detailGrid = document.querySelector("#detailGrid");
const closeDetail = document.querySelector("#closeDetail");
const toast = document.querySelector("#toast");
const mapMessage = document.querySelector("#mapMessage");
const pointsTable = document.querySelector("#pointsTable");
const planningList = document.querySelector("#planningList");
const kpiGrid = document.querySelector("#kpiGrid");
const fuelInput = document.querySelector("#fuelInput");
const fuelAvailable = document.querySelector("#fuelAvailable");
const zoneInput = document.querySelector("#zoneInput");
const neighborhoodInput = document.querySelector("#neighborhoodInput");
const wasteLevelInput = document.querySelector("#wasteLevelInput");
const frequencyInput = document.querySelector("#frequencyInput");
const leafletMapElement = document.querySelector("#leafletMap");
const mapCanvas = document.querySelector("#mapCanvas");
const routeModeBtn = document.querySelector("#routeModeBtn");
let leafletMap;
let mapLayerGroup;
let registeredPointsLayer;
let routeLine;
let routeShadowLine;
let routeBadge;
let activeRouteKey = "centro";
let routeMode = "normal";

function getPriority(level) {
  if (level === "Alto") return ["Alta", "high"];
  if (level === "Medio") return ["Media", "medium"];
  return ["Baja", "low"];
}

function normalizeText(value) {
  return value
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\s+/g, " ");
}

function findNeighborhood(value) {
  const normalized = normalizeText(value);
  if (!normalized) return null;

  return neighborhoodCatalog.find((item) =>
    item.keys.some((key) => normalized.includes(normalizeText(key)) || normalizeText(key).includes(normalized))
  );
}

function syncZoneFromNeighborhood(showFeedback = false) {
  const match = findNeighborhood(neighborhoodInput.value);

  if (!match) {
    if (showFeedback && neighborhoodInput.value.trim()) {
      showToast("Barrio o direccion no reconocida. Usa un lugar registrado del catalogo local.");
    }
    return null;
  }

  zoneInput.value = match.zone;
  if (showFeedback) {
    showToast(`${match.name} pertenece a la zona ${match.zone}. Zona actualizada automaticamente.`);
  }
  return match;
}

function renderTrucks() {
  truckList.innerHTML = trucks
    .map((truck) => `
      <article class="truck-card">
        <div class="truck-row">
          <small>${truck.id}</small>
          <em>${truck.efficiency}% Eficiencia</em>
        </div>
        <strong>${truck.zone}</strong>
        <div class="truck-row">
          <p>${truck.points} puntos asignados</p>
          <span class="bar" aria-label="${truck.efficiency}% de eficiencia">
            <span style="width:${truck.efficiency}%"></span>
          </span>
        </div>
      </article>
    `)
    .join("");
}

function renderPoints() {
  pointsTable.innerHTML = collectionPoints
    .slice(-6)
    .reverse()
    .map((point) => {
      const [priority, className] = getPriority(point.level);
      return `
        <tr>
          <td>${point.zone}</td>
          <td>${point.neighborhood}</td>
          <td>${point.level}</td>
          <td>${point.frequency}</td>
          <td><span class="priority ${className}">${priority}</span></td>
        </tr>
      `;
    })
    .join("");

  document.querySelector("#registeredCount").textContent = `${1000 + collectionPoints.length - 5} puntos cargados`;
}

function renderPlanning() {
  const scarceFuel = Number(fuelInput.value) < 260;
  planningList.innerHTML = trucks
    .map((truck, index) => {
      const adjustedPoints = scarceFuel ? Math.max(22, truck.points - (index + 2)) : truck.points;
      const status = scarceFuel && truck.zone !== "Centro" ? "Reducida" : "Prioritaria";
      return `
        <article class="plan-row">
          <small>${truck.id}</small>
          <div>
            <strong>Zona ${truck.zone} -> ${adjustedPoints} puntos</strong>
            <p>${truck.km} km estimados, ${truck.fuel} L diesel, carga balanceada por zona.</p>
          </div>
          <em>${status}</em>
        </article>
      `;
    })
    .join("");
}

function renderKpis() {
  kpiGrid.innerHTML = kpis
    .map(([label, value, detail]) => `
      <article class="kpi-card">
        <small>${label}</small>
        <strong>${value}</strong>
        <p>${detail}</p>
      </article>
    `)
    .join("");
}

function buildPointIcon(level) {
  const className = level === "Alto" ? "critical" : level === "Medio" ? "medium" : "";
  return L.divIcon({
    className: "",
    html: `<span class="route-marker ${className}">P</span>`,
    iconSize: [24, 24],
    iconAnchor: [12, 12],
    popupAnchor: [0, -12]
  });
}

function addRegisteredPointMarker(point) {
  if (!leafletMap || !registeredPointsLayer || !point.lat || !point.lng) {
    return;
  }

  L.marker([point.lat, point.lng], { icon: buildPointIcon(point.level) })
    .bindPopup(`
      <strong>${point.neighborhood}</strong><br>
      Zona ${point.zone}<br>
      Generacion: ${point.level}<br>
      Frecuencia: ${point.frequency}
    `)
    .addTo(registeredPointsLayer)
    .openPopup();

  leafletMap.setView([point.lat, point.lng], 14);
}

function clearActiveRoute() {
  mapLayerGroup.clearLayers();

  if (routeLine) {
    routeLine.remove();
    routeLine = null;
  }

  if (routeShadowLine) {
    routeShadowLine.remove();
    routeShadowLine = null;
  }

  if (routeBadge) {
    routeBadge.remove();
    routeBadge = null;
  }
}

function addRouteTimeBadge(routeVariant, latLngs, isAlternative) {
  const middlePoint = latLngs[Math.floor(latLngs.length / 2)];
  const icon = L.divIcon({
    className: "",
    html: `<span class="route-time-badge ${isAlternative ? "alt" : ""}">${routeVariant.minutes} min</span>`,
    iconSize: [70, 32],
    iconAnchor: [35, 16]
  });

  routeBadge = L.marker(middlePoint, { icon, interactive: false }).addTo(mapLayerGroup);
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("show"), 2800);
}

function openDetail(view) {
  const content = detailContent[view];
  detailTitle.textContent = content.title;
  detailGrid.innerHTML = content.cards
    .map(([label, value, text]) => `
      <article class="detail-card">
        <small>${label}</small>
        <strong>${value}</strong>
        <p>${text}</p>
      </article>
    `)
    .join("");
  detailView.hidden = false;
}

function optimizeRoutes() {
  trucks[0] = { ...trucks[0], efficiency: 99, km: 26, fuel: 31 };
  trucks[1] = { ...trucks[1], points: 38, efficiency: 91, km: 31, fuel: 39 };
  trucks[2] = { ...trucks[2], points: 33, efficiency: 96, km: 23, fuel: 27 };

  document.querySelector("#aiValue").textContent = "95%";
  document.querySelector("#fuelValue").textContent = "11.8 L/km";
  document.querySelector("#savingValue").textContent = "-52.6 Litros";
  document.querySelector("#balanceState").textContent = "Rebalanceado";
  document.querySelector("#coverageValue").textContent = "89.7%";

  kpis[0][1] = "2h 56m";
  kpis[1][1] = "80 km";
  kpis[2][1] = "34.6";
  kpis[3][1] = "95%";

  renderTrucks();
  renderPlanning();
  renderKpis();
  showToast("Plan diario generado: rutas agrupadas por zona, carga balanceada y menor consumo de diesel.");
}

function selectMapRoute(routeKey) {
  activeRouteKey = routeKey;
  document.querySelectorAll(".route-option").forEach((button) => {
    button.classList.toggle("active", button.dataset.route === routeKey);
  });

  const route = mapRoutes[routeKey];
  const routeVariant = route[routeMode];
  const modeLabel = routeMode === "normal" ? "Ruta normal" : "Ruta alternativa";
  const savingText = routeMode === "alternative" ? ` Ahorro: ${routeVariant.saving}.` : " Activa el boton de ruta alternativa para comparar ahorro.";
  mapMessage.textContent = `${route.truck} - ${modeLabel}: ${routeVariant.km} km, ${routeVariant.minutes} min, ${routeVariant.fuel} L diesel.${savingText}`;
  mapMessage.classList.add("show");

  if (!leafletMap) {
    return;
  }

  const points = routeVariant.stops;
  const latLngs = routeVariant.path || points.map((point) => [point.lat, point.lng]);

  clearActiveRoute();

  points.forEach((point, index) => {
    const className = point.title.toLowerCase().includes("critico")
      ? "critical"
      : point.title.toLowerCase().includes("medio")
        ? "medium"
        : "";
    const icon = L.divIcon({
      className: "",
      html: `<span class="route-marker ${className}">${index + 1}</span>`,
      iconSize: [24, 24],
      iconAnchor: [12, 12],
      popupAnchor: [0, -12]
    });

    L.marker([point.lat, point.lng], { icon })
      .bindPopup(`
        <strong>${point.title}</strong><br>
        ${route.truck} - ${routeVariant.label}<br>
        ${routeVariant.km} km / ${routeVariant.minutes} min / ${routeVariant.fuel} L
      `)
      .addTo(mapLayerGroup);
  });

  const routeColor = routeMode === "alternative" ? "#10d39b" : "#37a6ff";
  const routeWeight = routeMode === "alternative" ? 8 : 7;

  routeShadowLine = L.polyline(latLngs, {
    color: "#243244",
    weight: routeWeight + 6,
    opacity: 0.9,
    lineJoin: "round",
    lineCap: "round"
  }).addTo(leafletMap);

  routeLine = L.polyline(latLngs, {
    color: routeColor,
    weight: routeWeight,
    opacity: 0.98,
    lineJoin: "round",
    lineCap: "round"
  }).addTo(leafletMap);

  addRouteTimeBadge(routeVariant, latLngs, routeMode === "alternative");
  leafletMap.fitBounds(routeLine.getBounds(), { padding: [42, 42] });
}

function toggleRouteMode() {
  routeMode = routeMode === "normal" ? "alternative" : "normal";
  routeModeBtn.textContent = routeMode === "normal" ? "Ver ruta alternativa" : "Ver ruta normal";
  routeModeBtn.classList.toggle("active", routeMode === "alternative");
  selectMapRoute(activeRouteKey);
}

function initLeafletMap() {
  if (!window.L) {
    showToast("No se pudo cargar Leaflet. Revisa tu conexion a internet.");
    return;
  }

  leafletMapElement.hidden = false;
  mapCanvas.classList.add("map-active");

  leafletMap = L.map(leafletMapElement, {
    zoomControl: true,
    attributionControl: true
  }).setView([-17.7833, -63.1821], 12);

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
  }).addTo(leafletMap);

  mapLayerGroup = L.layerGroup().addTo(leafletMap);
  registeredPointsLayer = L.layerGroup().addTo(leafletMap);
  selectMapRoute("centro");
  setTimeout(() => leafletMap.invalidateSize(), 100);
  showToast("Leaflet activo: mapa, puntos y rutas cargados sin API key.");
}

navItems.forEach((item) => {
  item.addEventListener("click", () => {
    navItems.forEach((nav) => nav.classList.remove("active"));
    item.classList.add("active");
    openDetail(item.dataset.view);
  });
});

closeDetail.addEventListener("click", () => {
  detailView.hidden = true;
});

document.querySelectorAll(".chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    chip.classList.toggle("active");
    const filter = chip.dataset.filter;
    document.querySelectorAll(`.${filter}`).forEach((point) => {
      point.style.display = chip.classList.contains("active") ? "block" : "none";
    });
  });
});

document.querySelectorAll(".point").forEach((point) => {
  point.addEventListener("click", () => {
    mapMessage.textContent = point.dataset.point;
    mapMessage.classList.add("show");
  });
});

document.querySelectorAll(".route-option").forEach((button) => {
  button.addEventListener("click", () => {
    routeMode = "normal";
    routeModeBtn.textContent = "Ver ruta alternativa";
    routeModeBtn.classList.remove("active");
    selectMapRoute(button.dataset.route);
  });
});

routeModeBtn.addEventListener("click", toggleRouteMode);

neighborhoodInput.addEventListener("input", () => {
  syncZoneFromNeighborhood(false);
});

neighborhoodInput.addEventListener("blur", () => {
  syncZoneFromNeighborhood(true);
});

document.querySelector("#pointForm").addEventListener("submit", (event) => {
  event.preventDefault();

  const match = syncZoneFromNeighborhood(true);
  if (!match) {
    neighborhoodInput.focus();
    return;
  }

  const point = {
    zone: match.zone,
    neighborhood: match.name,
    level: wasteLevelInput.value,
    frequency: frequencyInput.value,
    lat: match.lat,
    lng: match.lng
  };

  collectionPoints.push(point);
  event.currentTarget.reset();
  zoneInput.value = match.zone;
  renderPoints();
  addRegisteredPointMarker(point);
  showToast("Punto registrado, zona validada y ubicacion reflejada en el mapa.");
});

fuelInput.addEventListener("input", () => {
  fuelAvailable.textContent = fuelInput.value;
  renderPlanning();
});

document.querySelector("#planBtn").addEventListener("click", optimizeRoutes);
document.querySelector("#optimizeBtn").addEventListener("click", optimizeRoutes);

document.querySelector("#reportsBtn").addEventListener("click", () => {
  openDetail("analytics");
  showToast("Reporte predictivo abierto con consumo, demanda y riesgo operativo.");
});

document.querySelector(".settings").addEventListener("click", () => {
  showToast("Configuracion lista para integrar Django, PostgreSQL y parametros de flota.");
});

renderTrucks();
renderPoints();
renderPlanning();
renderKpis();
initLeafletMap();
