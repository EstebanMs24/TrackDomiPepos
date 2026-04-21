'use strict';

/* ═══════════════════════════════════════════════════════════════
   TRACKDOMICILIOS - LÓGICA PRINCIPAL
   Sistema completo de monitoreo y gestión de domicilios
═══════════════════════════════════════════════════════════════ */

/* ──────────────────────────────────────────────────────
   MOCK USERS (8 usuarios de prueba)
────────────────────────────────────────────────────── */
const MOCK_USERS = {
  // ADMIN
  'admin@track.com': { 
    id: 'admin_01', 
    email: 'admin@track.com', 
    name: 'Carlos Rodríguez', 
    role: 'admin', 
    password: 'admin123' 
  },
  
  // DRIVERS (7 domiciliarios para testing)
  'juan.perez@track.com': { 
    id: 'driver_001', 
    email: 'juan.perez@track.com', 
    name: 'Juan Pérez', 
    role: 'driver', 
    password: 'driver123',
    phone: '3001234567',
    vehicle: 'Moto - ABC123'
  },
  'maria.gomez@track.com': { 
    id: 'driver_002', 
    email: 'maria.gomez@track.com', 
    name: 'María Gómez', 
    role: 'driver', 
    password: 'driver123',
    phone: '3002345678',
    vehicle: 'Bicicleta - XYZ789'
  },
  'carlos.ruiz@track.com': { 
    id: 'driver_003', 
    email: 'carlos.ruiz@track.com', 
    name: 'Carlos Ruiz', 
    role: 'driver', 
    password: 'driver123',
    phone: '3003456789',
    vehicle: 'Moto - DEF456'
  },
  'ana.martinez@track.com': { 
    id: 'driver_004', 
    email: 'ana.martinez@track.com', 
    name: 'Ana Martínez', 
    role: 'driver', 
    password: 'driver123',
    phone: '3004567890',
    vehicle: 'Carro - GHI789'
  },
  'pedro.ramirez@track.com': { 
    id: 'driver_005', 
    email: 'pedro.ramirez@track.com', 
    name: 'Pedro Ramírez', 
    role: 'driver', 
    password: 'driver123',
    phone: '3005678901',
    vehicle: 'Moto - JKL012'
  },
  'laura.torres@track.com': { 
    id: 'driver_006', 
    email: 'laura.torres@track.com', 
    name: 'Laura Torres', 
    role: 'driver', 
    password: 'driver123',
    phone: '3006789012',
    vehicle: 'Bicicleta - MNO345'
  },
  'diego.herrera@track.com': { 
    id: 'driver_007', 
    email: 'diego.herrera@track.com', 
    name: 'Diego Herrera', 
    role: 'driver', 
    password: 'driver123',
    phone: '3007890123',
    vehicle: 'Moto - PQR678'
  }
};

/* ──────────────────────────────────────────────────────
   MOCK DATABASE - Drivers con ubicaciones en Medellín
────────────────────────────────────────────────────── */
const INITIAL_DRIVERS = {
  driver_001: { 
    id: 'driver_001', name: 'Juan Pérez', email: 'juan.perez@track.com', 
    lat: 6.2530, lng: -75.5689, isActive: true, lastUpdate: new Date(), 
    updates: 45, rating: 4.8, deliveries: 28, avgTime: 18,
    zone: 'El Poblado'
  },
  driver_002: { 
    id: 'driver_002', name: 'María Gómez', email: 'maria.gomez@track.com', 
    lat: 6.2087, lng: -75.5695, isActive: false, lastUpdate: new Date(Date.now()-312000), 
    updates: 12, rating: 4.9, deliveries: 35, avgTime: 15,
    zone: 'Envigado'
  },
  driver_003: { 
    id: 'driver_003', name: 'Carlos Ruiz', email: 'carlos.ruiz@track.com', 
    lat: 6.2390, lng: -75.6006, isActive: true, lastUpdate: new Date(), 
    updates: 67, rating: 4.7, deliveries: 42, avgTime: 20,
    zone: 'Laureles'
  },
  driver_004: { 
    id: 'driver_004', name: 'Ana Martínez', email: 'ana.martinez@track.com', 
    lat: 6.1746, lng: -75.5906, isActive: true, lastUpdate: new Date(), 
    updates: 23, rating: 4.6, deliveries: 19, avgTime: 22,
    zone: 'Sabaneta'
  },
  driver_005: { 
    id: 'driver_005', name: 'Pedro Ramírez', email: 'pedro.ramirez@track.com', 
    lat: 6.3365, lng: -75.5555, isActive: false, lastUpdate: new Date(Date.now()-601000), 
    updates: 8, rating: 4.5, deliveries: 15, avgTime: 25,
    zone: 'Bello'
  },
  driver_006: { 
    id: 'driver_006', name: 'Laura Torres', email: 'laura.torres@track.com', 
    lat: 6.2650, lng: -75.5780, isActive: true, lastUpdate: new Date(), 
    updates: 34, rating: 5.0, deliveries: 31, avgTime: 14,
    zone: 'El Poblado'
  },
  driver_007: { 
    id: 'driver_007', name: 'Diego Herrera', email: 'diego.herrera@track.com', 
    lat: 6.2200, lng: -75.5950, isActive: false, lastUpdate: new Date(Date.now()-900000), 
    updates: 5, rating: 4.4, deliveries: 8, avgTime: 28,
    zone: 'Itagüí'
  }
};

/* ──────────────────────────────────────────────────────
   MOCK PEDIDOS (Para resumen y rendimiento)
────────────────────────────────────────────────────── */
const MOCK_ORDERS = [
  { id: 'ORD001', driverId: 'driver_001', status: 'entregado', time: 18, onTime: true, zone: 'El Poblado', amount: 45000 },
  { id: 'ORD002', driverId: 'driver_003', status: 'entregado', time: 22, onTime: true, zone: 'Laureles', amount: 32000 },
  { id: 'ORD003', driverId: 'driver_006', status: 'entregado', time: 14, onTime: true, zone: 'El Poblado', amount: 67000 },
  { id: 'ORD004', driverId: 'driver_001', status: 'en_curso', time: 0, onTime: null, zone: 'El Poblado', amount: 28000 },
  { id: 'ORD005', driverId: 'driver_004', status: 'entregado', time: 25, onTime: false, zone: 'Sabaneta', amount: 51000 },
  { id: 'ORD006', driverId: 'driver_002', status: 'entregado', time: 15, onTime: true, zone: 'Envigado', amount: 39000 },
  { id: 'ORD007', driverId: 'driver_003', status: 'pendiente', time: 0, onTime: null, zone: 'Laureles', amount: 44000 },
  { id: 'ORD008', driverId: 'driver_006', status: 'entregado', time: 16, onTime: true, zone: 'El Poblado', amount: 73000 },
  { id: 'ORD009', driverId: 'driver_001', status: 'entregado', time: 19, onTime: true, zone: 'El Poblado', amount: 36000 },
  { id: 'ORD010', driverId: 'driver_004', status: 'entregado', time: 30, onTime: false, zone: 'Sabaneta', amount: 58000 },
  { id: 'ORD011', driverId: 'driver_007', status: 'entregado', time: 28, onTime: false, zone: 'Itagüí', amount: 41000 },
  { id: 'ORD012', driverId: 'driver_005', status: 'entregado', time: 24, onTime: false, zone: 'Bello', amount: 47000 }
];

/* ──────────────────────────────────────────────────────
   ESTADO GLOBAL
────────────────────────────────────────────────────── */
const state = {
  currentUser: null,
  drivers: JSON.parse(JSON.stringify(INITIAL_DRIVERS)),
  orders: JSON.parse(JSON.stringify(MOCK_ORDERS)),
  map: null,
  heatmapLayer: null,
  markers: {},
  simulationInterval: null,
  driverInterval: null,
  clockInterval: null,
  alertCheckInterval: null,
  selectedDriverId: null,
  usingSimGeo: false,
  charts: {},
  alerts: [],
  routeStartTime: null,
  currentTab: 'monitoreo'
};

/* ──────────────────────────────────────────────────────
   ROUTER Y NAVEGACIÓN
────────────────────────────────────────────────────── */
function showPage(id) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

function switchTab(tabId) {
  state.currentTab = tabId;
  
  document.querySelectorAll('.nav-tab').forEach(tab => {
    tab.classList.remove('active');
  });
  document.querySelector(`[data-tab="${tabId}"]`).classList.add('active');
  
  document.querySelectorAll('.tab-content').forEach(content => {
    content.classList.remove('active');
  });
  document.getElementById(`tab-${tabId}`).classList.add('active');
  
  if (tabId === 'resumen') {
    updateResumenDashboard();
  } else if (tabId === 'rendimiento') {
    renderRendimientoTable();
  }
}

/* ──────────────────────────────────────────────────────
   AUTENTICACIÓN
────────────────────────────────────────────────────── */
function handleLogin() {
  const email = (document.getElementById('email-input').value || '').trim().toLowerCase();
  const password = document.getElementById('password-input').value;
  const errorEl = document.getElementById('login-error');
  const btn = document.getElementById('login-btn');
  
  const user = MOCK_USERS[email];
  
  if (!user || user.password !== password) {
    errorEl.style.display = 'block';
    document.getElementById('password-input').value = '';
    document.getElementById('password-input').focus();
    return;
  }
  
  errorEl.style.display = 'none';
  btn.disabled = true;
  document.querySelector('.btn-text').textContent = 'Verificando...';
  document.querySelector('.btn-loader').style.display = 'inline-block';
  
  setTimeout(() => {
    state.currentUser = user;
    
    if (user.role === 'admin') {
      initAdminDashboard();
      showPage('admin-page');
    } else {
      initDriverApp();
      showPage('driver-page');
    }
    
    btn.disabled = false;
    document.querySelector('.btn-text').textContent = 'Ingresar';
    document.querySelector('.btn-loader').style.display = 'none';
  }, 500);
}

function handleLogout() {
  clearInterval(state.simulationInterval);
  clearInterval(state.driverInterval);
  clearInterval(state.clockInterval);
  clearInterval(state.alertCheckInterval);
  
  if (state.currentUser?.role === 'driver') {
    const d = state.drivers[state.currentUser.id];
    if (d) d.isActive = false;
  }
  
  if (state.map) { 
    state.map.remove(); 
    state.map = null; 
  }
  
  state.markers = {};
  state.selectedDriverId = null;
  state.currentUser = null;
  
  document.getElementById('email-input').value = '';
  document.getElementById('password-input').value = '';
  
  showPage('login-page');
}

/* ──────────────────────────────────────────────────────
   ADMIN DASHBOARD - INICIALIZACIÓN
────────────────────────────────────────────────────── */
function initAdminDashboard() {
  document.getElementById('admin-user-name').textContent = state.currentUser.name;
  
  document.querySelectorAll('.nav-tab').forEach(tab => {
    tab.addEventListener('click', () => switchTab(tab.dataset.tab));
  });
  
  setTimeout(() => {
    state.map = L.map('map', { 
      zoomControl: true, 
      attributionControl: true,
      zoomControlOptions: { position: 'bottomright' }
    }).setView([6.2442, -75.5812], 13);
    
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap',
      maxZoom: 19,
    }).addTo(state.map);
    
    Object.values(state.drivers).forEach(d => addMarkerToMap(d));
    
    renderDriverList();
    updateMapOverlay();
    startSimulation();
    startClock();
    startAlertCheck();
    
    document.getElementById('toggle-heatmap').addEventListener('click', toggleHeatmap);
    document.getElementById('driver-search').addEventListener('input', filterDrivers);
  }, 80);
}

/* ──────────────────────────────────────────────────────
   MARCADORES Y MAPA
────────────────────────────────────────────────────── */
function getInitials(name) {
  return name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
}

function createDriverIcon(driver) {
  const bg = driver.isActive ? '#16a34a' : '#94a3b8';
  const shadow = driver.isActive ? '0 4px 16px rgba(22,163,74,0.4)' : '0 2px 8px rgba(0,0,0,0.18)';
  const ini = getInitials(driver.name);
  
  return L.divIcon({
    className: '',
    html: `<div style="
      width:44px;height:44px;
      background:${bg};
      border:3px solid white;
      border-radius:50%;
      display:flex;align-items:center;justify-content:center;
      color:white;font-weight:700;font-size:14px;
      box-shadow:${shadow};
      transition:all 0.3s;
    ">${ini}</div>`,
    iconSize: [44, 44],
    iconAnchor: [22, 22],
    popupAnchor: [0, -24],
  });
}

function createPopupContent(d) {
  const ago = formatTimeAgo(d.lastUpdate);
  const status = d.isActive
    ? '<span style="color:#16a34a;font-weight:600;">● En ruta</span>'
    : '<span style="color:#94a3b8;font-weight:600;">● Inactivo</span>';
  
  return `<div style="padding:14px 16px;min-width:220px;">
    <h3 style="margin-bottom:8px;font-size:1rem;">${d.name}</h3>
    <p style="margin:4px 0;">${status}</p>
    <p style="margin:4px 0;color:#64748b;">📧 ${d.email}</p>
    <p style="margin:4px 0;color:#64748b;">📍 ${d.lat.toFixed(5)}, ${d.lng.toFixed(5)}</p>
    <p style="margin:4px 0;color:#64748b;">⭐ ${d.rating || 'N/A'} (${d.deliveries || 0} pedidos)</p>
    <p style="margin:4px 0;color:#64748b;">🕐 ${ago}</p>
  </div>`;
}

function addMarkerToMap(driver) {
  const marker = L.marker([driver.lat, driver.lng], {
    icon: createDriverIcon(driver),
    title: driver.name,
    zIndexOffset: driver.isActive ? 100 : 0,
  });
  marker.bindPopup(createPopupContent(driver), { maxWidth: 260 });
  marker.on('click', () => selectDriver(driver.id));
  marker.addTo(state.map);
  state.markers[driver.id] = marker;
}

function updateMarker(driver) {
  const m = state.markers[driver.id];
  if (!m) return;
  m.setLatLng([driver.lat, driver.lng]);
  m.setIcon(createDriverIcon(driver));
  if (m.isPopupOpen()) m.setPopupContent(createPopupContent(driver));
}

function selectDriver(id) {
  state.selectedDriverId = id;
  renderDriverList();
  
  const d = state.drivers[id];
  if (d && state.map) {
    state.map.panTo([d.lat, d.lng], { animate: true, duration: 0.5 });
    state.markers[id]?.openPopup();
  }
}

/* ──────────────────────────────────────────────────────
   MAPA DE CALOR
────────────────────────────────────────────────────── */
function toggleHeatmap() {
  const btn = document.getElementById('toggle-heatmap');
  
  if (state.heatmapLayer) {
    state.map.removeLayer(state.heatmapLayer);
    state.heatmapLayer = null;
    btn.textContent = '🔥 Mostrar mapa de calor';
    btn.classList.remove('active');
  } else {
    const heatData = generateHeatmapData();
    state.heatmapLayer = L.heatLayer(heatData, {
      radius: 25,
      blur: 15,
      maxZoom: 17,
      gradient: { 0.4: 'blue', 0.6: 'lime', 0.8: 'yellow', 1.0: 'red' }
    }).addTo(state.map);
    btn.textContent = '🗺️ Ocultar mapa de calor';
    btn.classList.add('active');
  }
}

function generateHeatmapData() {
  const points = [];
  
  // Zonas calientes basadas en pedidos
  const zonasCount = {};
  state.orders.filter(o => o.status === 'entregado').forEach(order => {
    zonasCount[order.zone] = (zonasCount[order.zone] || 0) + 1;
  });
  
  const zonasCoords = {
    'El Poblado': [6.2100, -75.5700],
    'Laureles': [6.2450, -75.5900],
    'Envigado': [6.1750, -75.5800],
    'Sabaneta': [6.1500, -75.6100],
    'Bello': [6.3300, -75.5600],
    'Itagüí': [6.1700, -75.6200]
  };
  
  Object.entries(zonasCount).forEach(([zona, count]) => {
    if (zonasCoords[zona]) {
      const intensity = Math.min(count / 10, 1.0);
      for (let i = 0; i < count * 2; i++) {
        points.push([
          zonasCoords[zona][0] + (Math.random() - 0.5) * 0.03,
          zonasCoords[zona][1] + (Math.random() - 0.5) * 0.03,
          intensity
        ]);
      }
    }
  });
  
  return points;
}

/* ──────────────────────────────────────────────────────
   SIDEBAR Y LISTA DE DRIVERS
────────────────────────────────────────────────────── */
function renderDriverList() {
  const el = document.getElementById('driver-list');
  const searchTerm = document.getElementById('driver-search')?.value.toLowerCase() || '';
  
  const filtered = Object.values(state.drivers).filter(d => 
    d.name.toLowerCase().includes(searchTerm) || 
    d.email.toLowerCase().includes(searchTerm)
  );
  
  const sorted = filtered.sort((a, b) => b.isActive - a.isActive || a.name.localeCompare(b.name));
  
  el.innerHTML = sorted.map(d => {
    const sel = d.id === state.selectedDriverId;
    const ago = formatTimeAgo(d.lastUpdate);
    const initials = getInitials(d.name);
    
    return `<div class="driver-card ${sel ? 'selected' : ''}" onclick="selectDriver('${d.id}')">
      <div class="driver-card-header">
        <div class="driver-avatar ${d.isActive ? 'avatar-active' : 'avatar-inactive'}">${initials}</div>
        <div class="driver-info">
          <h3>${d.name}</h3>
          <p>${d.isActive ? '🟢 En ruta · ' + ago : '⚫ Inactivo · ' + ago}</p>
        </div>
        <div class="status-dot ${d.isActive ? 'dot-active' : 'dot-inactive'}"></div>
      </div>
      <div class="driver-coords">
        ${d.lat.toFixed(5)}, ${d.lng.toFixed(5)} · ⭐ ${d.rating || 'N/A'}
      </div>
    </div>`;
  }).join('');
  
  const active = Object.values(state.drivers).filter(d => d.isActive).length;
  document.getElementById('active-count').textContent = `${active} activo${active !== 1 ? 's' : ''}`;
  document.getElementById('inactive-count').textContent = `${state.drivers.length - active} inactivo${state.drivers.length - active !== 1 ? 's' : ''}`;
}

function filterDrivers() {
  renderDriverList();
}

function updateMapOverlay() {
  const active = Object.values(state.drivers).filter(d => d.isActive).length;
  const overlayText = document.getElementById('overlay-text');
  const overlayCount = document.getElementById('overlay-count');
  const dot = document.querySelector('#map-overlay-status .live-dot');
  
  if (active > 0) {
    overlayText.textContent = 'Rutas Activas';
    overlayCount.textContent = `(${active})`;
    dot.style.background = 'var(--success)';
    dot.style.animation = 'blink 1.2s ease-in-out infinite';
  } else {
    overlayText.textContent = 'Sin actividad';
    overlayCount.textContent = '';
    dot.style.background = 'var(--muted)';
    dot.style.animation = 'none';
  }
}

/* ──────────────────────────────────────────────────────
   SIMULACIÓN Y ACTUALIZACIONES
────────────────────────────────────────────────────── */
function startSimulation() {
  state.simulationInterval = setInterval(() => {
    Object.values(state.drivers).forEach(d => {
      if (state.currentUser?.role === 'driver' && d.id === state.currentUser.id) return;
      if (!d.isActive) return;
      
      d.lat = clamp(d.lat + (Math.random() - 0.5) * 0.002, 6.15, 6.36);
      d.lng = clamp(d.lng + (Math.random() - 0.5) * 0.002, -75.68, -75.53);
      d.lastUpdate = new Date();
      d.updates++;
      updateMarker(d);
    });
    
    if (state.currentUser?.role === 'admin') {
      renderDriverList();
      updateMapOverlay();
    }
  }, 5000);
}

function startClock() {
  state.clockInterval = setInterval(() => {
    if (state.currentUser?.role === 'admin') {
      renderDriverList();
    }
  }, 10000);
}

/* ──────────────────────────────────────────────────────
   SISTEMA DE ALERTAS
────────────────────────────────────────────────────── */
function startAlertCheck() {
  state.alertCheckInterval = setInterval(() => {
    checkForDelays();
  }, 30000);
}

function checkForDelays() {
  const now = Date.now();
  const THRESHOLD = 30 * 60 * 1000; // 30 minutos
  
  Object.values(state.drivers).forEach(driver => {
    if (driver.isActive) {
      const timeSinceUpdate = now - new Date(driver.lastUpdate).getTime();
      
      if (timeSinceUpdate > THRESHOLD) {
        const existingAlert = state.alerts.find(a => a.driverId === driver.id && !a.resolved);
        
        if (!existingAlert) {
          const alert = {
            id: Date.now() + Math.random(),
            driverId: driver.id,
            driverName: driver.name,
            message: `${driver.name} lleva más de 30 minutos sin actualizar ubicación`,
            timestamp: new Date(),
            resolved: false
          };
          
          state.alerts.push(alert);
          showAlert(alert);
          updateNotificationBadge();
        }
      }
    }
  });
}

function showAlert(alert) {
  const panel = document.getElementById('alerts-panel');
  const list = document.getElementById('alerts-list');
  
  panel.style.display = 'block';
  
  const alertEl = document.createElement('div');
  alertEl.className = 'alert-item';
  alertEl.dataset.alertId = alert.id;
  alertEl.innerHTML = `
    <div><strong>⚠️ ${alert.driverName}</strong></div>
    <div>${alert.message}</div>
    <div class="alert-time">${formatTimeAgo(alert.timestamp)}</div>
  `;
  
  list.insertBefore(alertEl, list.firstChild);
  
  if (list.children.length > 5) {
    list.removeChild(list.lastChild);
  }
}

function updateNotificationBadge() {
  const badge = document.getElementById('notification-count');
  const activeAlerts = state.alerts.filter(a => !a.resolved).length;
  
  if (activeAlerts > 0) {
    badge.textContent = activeAlerts;
    badge.style.display = 'inline-block';
  } else {
    badge.style.display = 'none';
  }
}

function clearAllAlerts() {
  state.alerts.forEach(a => a.resolved = true);
  document.getElementById('alerts-list').innerHTML = '';
  document.getElementById('alerts-panel').style.display = 'none';
  updateNotificationBadge();
}

/* ──────────────────────────────────────────────────────
   RESUMEN DEL DÍA
────────────────────────────────────────────────────── */
function updateResumenDashboard() {
  const totalPedidos = state.orders.length;
  const entregados = state.orders.filter(o => o.status === 'entregado').length;
  const pendientes = state.orders.filter(o => o.status === 'pendiente' || o.status === 'en_curso').length;
  
  const tiempos = state.orders.filter(o => o.status === 'entregado').map(o => o.time);
  const tiempoPromedio = tiempos.length > 0 
    ? Math.round(tiempos.reduce((a, b) => a + b, 0) / tiempos.length) 
    : 0;
  
  const aTiempo = state.orders.filter(o => o.status === 'entregado' && o.onTime).length;
  const tasaTiempo = entregados > 0 ? Math.round((aTiempo / entregados) * 100) : 0;
  
  document.getElementById('kpi-total-pedidos').textContent = totalPedidos;
  document.getElementById('kpi-entregados').textContent = entregados;
  document.getElementById('kpi-pendientes').textContent = pendientes;
  document.getElementById('kpi-tiempo-promedio').textContent = `${tiempoPromedio}min`;
  document.getElementById('kpi-tasa-tiempo').textContent = `${tasaTiempo}%`;
  document.getElementById('progress-tasa-tiempo').style.width = `${tasaTiempo}%`;
  
  renderCharts();
  renderZonasCalor();
}

function renderCharts() {
  // Gráfico de distribución de pedidos
  const ctx1 = document.getElementById('chart-pedidos')?.getContext('2d');
  if (ctx1) {
    if (state.charts.pedidos) state.charts.pedidos.destroy();
    
    state.charts.pedidos = new Chart(ctx1, {
      type: 'doughnut',
      data: {
        labels: ['Entregados', 'En Curso', 'Pendientes'],
        datasets: [{
          data: [
            state.orders.filter(o => o.status === 'entregado').length,
            state.orders.filter(o => o.status === 'en_curso').length,
            state.orders.filter(o => o.status === 'pendiente').length
          ],
          backgroundColor: ['#16a34a', '#d97706', '#64748b']
        }]
      }
    });
  }
  
  // Gráfico de entregas por hora
  const ctx2 = document.getElementById('chart-horario')?.getContext('2d');
  if (ctx2) {
    if (state.charts.horario) state.charts.horario.destroy();
    
    const horas = [8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20];
    const entregasPorHora = horas.map(() => Math.floor(Math.random() * 15) + 5);
    
    state.charts.horario = new Chart(ctx2, {
      type: 'bar',
      data: {
        labels: horas.map(h => `${h}:00`),
        datasets: [{
          label: 'Entregas',
          data: entregasPorHora,
          backgroundColor: '#2563eb'
        }]
      }
    });
  }
}

function renderZonasCalor() {
  const zonasCount = {};
  state.orders.filter(o => o.status === 'entregado').forEach(order => {
    zonasCount[order.zone] = (zonasCount[order.zone] || 0) + 1;
  });
  
  const sorted = Object.entries(zonasCount).sort((a, b) => b[1] - a[1]);
  
  const listEl = document.getElementById('zonas-calor-list');
  listEl.innerHTML = sorted.map(([zona, count]) => `
    <div class="zona-item">
      <span class="zona-nombre">${zona}</span>
      <span class="zona-valor">${count} pedidos</span>
    </div>
  `).join('');
}

/* ──────────────────────────────────────────────────────
   RENDIMIENTO POR DOMICILIARIO
────────────────────────────────────────────────────── */
function renderRendimientoTable() {
  const tbody = document.getElementById('rendimiento-table-body');
  
  const driverStats = Object.values(state.drivers).map(driver => {
    const driverOrders = state.orders.filter(o => o.driverId === driver.id && o.status === 'entregado');
    const completados = driverOrders.length;
    const tiempoProm = driverOrders.length > 0 
      ? Math.round(driverOrders.reduce((sum, o) => sum + o.time, 0) / driverOrders.length)
      : 0;
    const rating = driver.rating || (4.0 + Math.random() * 1.0);
    const bonificacion = calcularBonificacion(completados, rating);
    
    return { ...driver, completados, tiempoProm, rating, bonificacion };
  });
  
  const sorted = driverStats.sort((a, b) => b.completados - a.completados);
  
  tbody.innerHTML = sorted.map(d => `
    <tr>
      <td><strong>${d.name}</strong><br><small>${d.zone || 'N/A'}</small></td>
      <td>${d.completados}</td>
      <td>${d.tiempoProm} min</td>
      <td class="rating-stars">${'★'.repeat(Math.round(d.rating))}${'☆'.repeat(5 - Math.round(d.rating))} ${d.rating.toFixed(1)}</td>
      <td class="bonificacion">$${d.bonificacion.toLocaleString()}</td>
      <td>${d.isActive ? '🟢 Activo' : '⚫ Inactivo'}</td>
    </tr>
  `).join('');
  
  renderTopPerformers(sorted.slice(0, 3));
}

function calcularBonificacion(pedidos, rating) {
  let base = pedidos * 5000;
  if (rating >= 4.8) base *= 1.5;
  else if (rating >= 4.5) base *= 1.25;
  return Math.round(base);
}

function renderTopPerformers(topDrivers) {
  const container = document.getElementById('top-performers');
  if (!container) return;
  
  container.innerHTML = topDrivers.map((d, i) => `
    <div class="top-performer-card">
      <div class="top-performer-rank">${i + 1}</div>
      <div class="top-performer-info">
        <h4>${d.name}</h4>
        <div class="top-performer-stats">
          ${d.completados} pedidos · ⭐ ${d.rating.toFixed(1)}
        </div>
      </div>
    </div>
  `).join('');
}

/* ──────────────────────────────────────────────────────
   DRIVER APP
────────────────────────────────────────────────────── */
function initDriverApp() {
  const user = state.currentUser;
  document.getElementById('driver-name-nav').textContent = user.name;
  
  if (!state.drivers[user.id]) {
    state.drivers[user.id] = {
      id: user.id,
      name: user.name,
      email: user.email,
      lat: 6.2442 + (Math.random() - 0.5) * 0.06,
      lng: -75.5812 + (Math.random() - 0.5) * 0.06,
      isActive: false,
      lastUpdate: new Date(),
      updates: 0,
      rating: 4.5 + Math.random() * 0.5,
      deliveries: Math.floor(Math.random() * 20)
    };
  }
  
  const driver = state.drivers[user.id];
  document.getElementById('driver-rating').textContent = driver.rating?.toFixed(1) || '4.5';
  document.getElementById('driver-today-deliveries').textContent = 
    state.orders.filter(o => o.driverId === user.id && o.status === 'entregado').length;
  
  renderDriverUI();
  
  document.getElementById('toggle-btn').addEventListener('click', handleToggleRoute);
}

function renderDriverUI() {
  const d = state.drivers[state.currentUser.id];
  if (!d) return;
  
  const active = d.isActive;
  
  const iconWrap = document.getElementById('status-icon-wrap');
  iconWrap.className = `status-icon-wrap ${active ? 'icon-active pulsing' : 'icon-inactive'}`;
  document.getElementById('status-icon').textContent = active ? '📡' : '🚴';
  document.getElementById('status-title').textContent = active ? 'En Ruta' : 'Inactivo';
  document.getElementById('status-subtitle').textContent = active
    ? 'Enviando ubicación cada 5 segundos'
    : 'Presiona el botón para iniciar tu ruta';
  
  const btn = document.getElementById('toggle-btn');
  if (active) {
    btn.textContent = '⏹ Detener ruta';
    btn.className = 'toggle-btn toggle-active';
  } else {
    btn.textContent = '🚀 Iniciar ruta';
    btn.className = 'toggle-btn toggle-inactive';
  }
  
  document.getElementById('updates-count').textContent = d.updates || 0;
  document.getElementById('driver-deliveries-today').textContent = 
    state.orders.filter(o => o.driverId === d.id && o.status === 'entregado').length;
  document.getElementById('last-update-time').textContent = active ? formatTimeAgo(d.lastUpdate) : '—';
  document.getElementById('driver-lat').textContent = d.lat.toFixed(6);
  document.getElementById('driver-lng').textContent = d.lng.toFixed(6);
  document.getElementById('driver-status-text').textContent = active ? '✅ Transmitiendo' : '⏸ Pausado';
  
  // Actualizar intensidad de señal (simulada)
  const signalBars = document.querySelectorAll('.signal-bar');
  const signalStrength = active ? Math.floor(Math.random() * 3) + 3 : 0;
  signalBars.forEach((bar, i) => {
    bar.classList.toggle('active', i < signalStrength);
  });
  
  const strengthText = document.getElementById('signal-strength-value');
  if (strengthText) {
    if (signalStrength >= 4) strengthText.textContent = 'Excelente';
    else if (signalStrength >= 3) strengthText.textContent = 'Buena';
    else strengthText.textContent = 'Débil';
  }
}

function handleToggleRoute() {
  const d = state.drivers[state.currentUser.id];
  if (!d) return;
  
  d.isActive = !d.isActive;
  
  if (d.isActive) {
    state.routeStartTime = Date.now();
    startDriverTracking(d);
    showNextDelivery();
  } else {
    stopDriverTracking();
    document.getElementById('next-delivery').style.display = 'none';
  }
  
  renderDriverUI();
}

function startDriverTracking(driver) {
  if ('geolocation' in navigator) {
    navigator.geolocation.getCurrentPosition(
      pos => {
        driver.lat = pos.coords.latitude;
        driver.lng = pos.coords.longitude;
        document.getElementById('geo-warning').style.display = 'none';
        renderDriverUI();
      },
      () => {
        document.getElementById('geo-warning').style.display = 'block';
        state.usingSimGeo = true;
      },
      { timeout: 4000 }
    );
  } else {
    document.getElementById('geo-warning').style.display = 'block';
    state.usingSimGeo = true;
  }
  
  state.driverInterval = setInterval(() => {
    if (!driver.isActive) return;
    
    driver.lat = clamp(driver.lat + (Math.random() - 0.5) * 0.002, 6.15, 6.36);
    driver.lng = clamp(driver.lng + (Math.random() - 0.5) * 0.002, -75.68, -75.53);
    driver.lastUpdate = new Date();
    driver.updates = (driver.updates || 0) + 1;
    
    renderDriverUI();
    updateRouteTime();
  }, 5000);
}

function stopDriverTracking() {
  clearInterval(state.driverInterval);
  state.driverInterval = null;
  state.routeStartTime = null;
  document.getElementById('geo-warning').style.display = 'none';
}

function updateRouteTime() {
  if (state.routeStartTime) {
    const elapsed = Math.floor((Date.now() - state.routeStartTime) / 1000);
    const minutes = Math.floor(elapsed / 60);
    const seconds = elapsed % 60;
    document.getElementById('route-time').textContent = 
      `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  }
}

function showNextDelivery() {
  const pendingOrder = state.orders.find(o => 
    o.driverId === state.currentUser.id && 
    (o.status === 'pendiente' || o.status === 'en_curso')
  );
  
  if (pendingOrder) {
    const card = document.getElementById('next-delivery');
    card.style.display = 'block';
    
    // Simular direcciones
    document.getElementById('pickup-address').textContent = 'Calle 10 #43E-25, El Poblado';
    document.getElementById('dropoff-address').textContent = 'Carrera 80 #32-15, Laureles';
    
    // Timer simulado
    let timeLeft = 15 * 60;
    const timerEl = document.getElementById('delivery-timer');
    
    const timerInterval = setInterval(() => {
      if (!state.drivers[state.currentUser.id]?.isActive) {
        clearInterval(timerInterval);
        return;
      }
      
      timeLeft--;
      const mins = Math.floor(timeLeft / 60);
      const secs = timeLeft % 60;
      timerEl.textContent = `${mins}:${secs.toString().padStart(2, '0')}`;
      
      if (timeLeft <= 0) {
        clearInterval(timerInterval);
        card.style.display = 'none';
      }
    }, 1000);
  }
}

/* ──────────────────────────────────────────────────────
   UTILIDADES
────────────────────────────────────────────────────── */
function formatTimeAgo(date) {
  const s = Math.floor((Date.now() - new Date(date)) / 1000);
  if (s < 10) return 'ahora';
  if (s < 60) return `hace ${s}s`;
  if (s < 3600) return `hace ${Math.floor(s / 60)}min`;
  return `hace ${Math.floor(s / 3600)}h`;
}

function clamp(val, min, max) {
  return Math.min(Math.max(val, min), max);
}

function fillLoginForm(email) {
  const user = MOCK_USERS[email];
  document.getElementById('email-input').value = email;
  document.getElementById('password-input').value = user.password;
  document.querySelector('details').removeAttribute('open');
  document.getElementById('login-error').style.display = 'none';
}

/* ──────────────────────────────────────────────────────
   INICIALIZACIÓN
────────────────────────────────────────────────────── */
document.getElementById('email-input').addEventListener('keydown', e => {
  if (e.key === 'Enter') document.getElementById('password-input').focus();
});

document.getElementById('password-input').addEventListener('keydown', e => {
  if (e.key === 'Enter') handleLogin();
});

document.getElementById('login-btn').addEventListener('click', handleLogin);

// Poblar cuentas de prueba
(function populateAccounts() {
  const el = document.getElementById('accounts-list');
  const users = Object.values(MOCK_USERS);
  
  // Admin primero
  const admin = users.find(u => u.role === 'admin');
  el.innerHTML += `
    <div class="account-item">
      <div>
        <strong>${admin.email}</strong>
        <span style="color:#94a3b8;"> / ${admin.password}</span>
      </div>
      <div style="display:flex;align-items:center;gap:6px;">
        <span class="badge badge-admin">Admin</span>
        <button class="fill-btn" onclick="fillLoginForm('${admin.email}')">↑ Usar</button>
      </div>
    </div>
  `;
  
  // Drivers
  users.filter(u => u.role === 'driver').slice(0, 6).forEach(u => {
    el.innerHTML += `
      <div class="account-item">
        <div>
          <strong>${u.email}</strong>
          <span style="color:#94a3b8;"> / ${u.password}</span>
        </div>
        <div style="display:flex;align-items:center;gap:6px;">
          <span class="badge badge-driver">Driver</span>
          <button class="fill-btn" onclick="fillLoginForm('${u.email}')">↑ Usar</button>
        </div>
      </div>
    `;
  });
})();

// Exponer funciones globales
window.handleLogin = handleLogin;
window.handleLogout = handleLogout;
window.handleToggleRoute = handleToggleRoute;
window.selectDriver = selectDriver;
window.fillLoginForm = fillLoginForm;
window.switchTab = switchTab;
window.clearAllAlerts = clearAllAlerts;

console.log('✅ TrackDomicilios inicializado - 8 usuarios de prueba disponibles');