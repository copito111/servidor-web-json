// Lógica de presentación e interfaz conectada a Spring Boot mediante ApiService (api.js)
const state = {
  aprendices: [],
  programas: [],
  health: null,
  serverOnline: false
};

let lastViewedData = null;
let searchDebounceTimer = null;
let searchRequestSeq = 0;

// ==================== INICIALIZACIÓN ====================
document.addEventListener('DOMContentLoaded', () => {
  setupNavigation();
  setupInstantFieldValidation();
  startClock();
  updateEndpointLabels();
  fetchAllData({ showHttpToast: true });
  initDefaultEditorTemplate();

  const btnRefresh = document.getElementById('btnRefreshAll');
  if (btnRefresh) {
    btnRefresh.addEventListener('click', () => {
      fetchAllData({ showHttpToast: true });
    });
  }
});

function updateEndpointLabels() {
  const subtitle = document.getElementById('brandSubtitle');
  if (subtitle) {
    subtitle.textContent = `API Spring Boot + PostgreSQL · ${ApiService.baseUrl}`;
  }
}

// ==================== NAVEGACIÓN ====================
function setupNavigation() {
  document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', () => {
      const tabName = item.getAttribute('data-tab');
      switchTab(tabName);
      closeMobileSidebar();
    });
  });

  const btnToggle = document.getElementById('btnToggleSidebar');
  const btnClose = document.getElementById('btnCloseSidebar');
  const overlay = document.getElementById('sidebarOverlay');

  if (btnToggle) {
    btnToggle.addEventListener('click', () => {
      document.querySelector('.sidebar')?.classList.toggle('open');
      overlay?.classList.toggle('open');
    });
  }

  if (btnClose) {
    btnClose.addEventListener('click', closeMobileSidebar);
  }

  if (overlay) {
    overlay.addEventListener('click', closeMobileSidebar);
  }
}

function closeMobileSidebar() {
  document.querySelector('.sidebar')?.classList.remove('open');
  document.getElementById('sidebarOverlay')?.classList.remove('open');
}

function switchTab(tabName) {
  document.querySelectorAll('.nav-item').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-tab') === tabName);
  });
  document.querySelectorAll('.tab-pane').forEach(pane => {
    pane.classList.toggle('active', pane.id === `tab-${tabName}`);
  });
}

// ==================== COMUNICACIÓN CON SPRING BOOT ====================
async function fetchAllData({ showHttpToast = false } = {}) {
  updateServerStatus(null, 'Comprobando /health...');
  try {
    const result = await ApiService.fetchAllCollections();
    const collections = result.data;

    state.health = collections.health;
    state.aprendices = collections.aprendices;
    state.programas = collections.programas;
    state.serverOnline = true;

    updateServerStatus(true, `Conectado · ${ApiService.baseUrl}`);
    renderAll();

    const currentQuery = document.getElementById('searchAprendiz')?.value.trim();
    if (currentQuery) {
      await executeServerSearchAprendices(currentQuery);
    }

    if (showHttpToast) {
      notifyHttpSuccess(result, 'Datos sincronizados con Spring Boot y PostgreSQL');
    }
  } catch (err) {
    console.error('Error cargando datos de Spring Boot:', err);
    state.serverOnline = false;
    state.health = null;
    updateServerStatus(false, 'Backend desconectado');
    renderDashboard();
    notifyHttpError(err, `No se pudo conectar con ${ApiService.baseUrl}`);
  }
}

function updateServerStatus(online, text) {
  const badge = document.getElementById('serverStatus');
  if (badge) {
    badge.className = 'status-badge';
    if (online === true) {
      badge.classList.add('online');
    } else if (online === false) {
      badge.classList.add('offline');
    } else {
      badge.classList.add('checking');
    }
    const statusText = badge.querySelector('.status-text');
    if (statusText) statusText.textContent = text;
  }

  const sidebarStatus = document.getElementById('sidebarStatusText');
  if (sidebarStatus) {
    sidebarStatus.textContent = online === true ? 'En línea · PostgreSQL UP' : text;
  }
}

function notifyHttpSuccess(result, message) {
  const httpLabel = ApiService.formatHttpLabel(result?.status || 200, result?.statusText || 'OK');
  showToast(`${httpLabel} — ${message}`, 'success');
}

function notifyHttpError(err, fallbackPrefix = 'Error en la petición') {
  if (err && typeof err.status === 'number' && err.status > 0) {
    const httpLabel = ApiService.formatHttpLabel(err.status, err.statusText);
    const type = err.status === 404 ? 'warning' : 'error';
    const detail = err.message ? err.message.replace(`${httpLabel}: `, '') : 'Error inesperado';
    showToast(`${httpLabel} — ${detail}`, type);
    return;
  }
  showToast(`${fallbackPrefix}: ${err?.message || 'Error de red o CORS'}`, 'error');
}

// ==================== RENDERIZADO ====================
function renderAll() {
  updateBadges();
  renderDashboard();
  renderAprendices();
  renderProgramas();
  fetchViewerData();
}

function updateBadges() {
  const badgeAprendices = document.getElementById('countBadgeAprendices');
  const badgeProgramas = document.getElementById('countBadgeProgramas');
  if (badgeAprendices) badgeAprendices.textContent = state.aprendices.length;
  if (badgeProgramas) badgeProgramas.textContent = state.programas.length;

  const statAp = document.getElementById('statAprendices');
  const statProg = document.getElementById('statProgramas');
  const statActivos = document.getElementById('statAprendicesActivos');
  const statHealth = document.getElementById('statHealthStatus');

  if (statAp) statAp.textContent = state.aprendices.length;
  if (statProg) statProg.textContent = state.programas.length;
  if (statActivos) {
    statActivos.textContent = state.aprendices.filter(a => a.estado === 'Activo').length;
  }
  if (statHealth) {
    statHealth.textContent = state.health?.status || (state.serverOnline ? 'UP' : 'DOWN');
  }
}

function renderDashboard() {
  const statHealth = document.getElementById('statHealthStatus');
  if (statHealth) {
    statHealth.textContent = state.health?.status || (state.serverOnline ? 'UP' : 'DOWN');
  }

  const recentAprendices = document.getElementById('dashboardRecentAprendices');
  if (recentAprendices) {
    const items = [...state.aprendices].slice(-4).reverse();
    recentAprendices.innerHTML = items.length === 0
      ? '<p class="text-muted">No hay aprendices registrados.</p>'
      : items.map(ap => `
        <div class="list-item">
          <div>
            <div class="list-item-title">${escapeHtml(ap.nombres)} ${escapeHtml(ap.apellidos)}</div>
            <div class="list-item-subtitle">${escapeHtml(ap.documento)} &bull; ${escapeHtml(ap.correo)}</div>
          </div>
          <span class="chip ${ap.estado === 'Activo' ? 'chip-active' : 'chip-inactivo'}">${escapeHtml(ap.estado)}</span>
        </div>
      `).join('');
  }

  const recentProgramas = document.getElementById('dashboardRecentProgramas');
  if (recentProgramas) {
    const items = [...state.programas].slice(-4).reverse();
    recentProgramas.innerHTML = items.length === 0
      ? '<p class="text-muted">No hay programas registrados.</p>'
      : items.map(prog => `
        <div class="list-item">
          <div>
            <div class="list-item-title">${escapeHtml(prog.nombre)}</div>
            <div class="list-item-subtitle">${escapeHtml(prog.codigo)} &bull; ${escapeHtml(prog.nivel)} (${escapeHtml(String(prog.duracion))} meses)</div>
          </div>
          <span class="chip ${prog.estado ? 'chip-active' : 'chip-inactivo'}">${prog.estado ? 'Activo' : 'Inactivo'}</span>
        </div>
      `).join('');
  }
}

function renderAprendices(list = state.aprendices) {
  const tbody = document.getElementById('tbodyAprendices');
  if (!tbody) return;

  if (!list || list.length === 0) {
    tbody.innerHTML = '<tr><td colspan="6" class="text-center text-muted">No se encontraron aprendices.</td></tr>';
    return;
  }

  tbody.innerHTML = list.map(ap => `
    <tr>
      <td><strong>${escapeHtml(ap.documento)}</strong></td>
      <td>
        <div>${escapeHtml(ap.nombres)} ${escapeHtml(ap.apellidos)}</div>
        <small class="text-muted">Nacimiento: ${escapeHtml(ap.fechaNacimiento || 'N/A')}</small>
      </td>
      <td>
        <div>${escapeHtml(ap.correo)}</div>
        <small class="text-muted">${escapeHtml(ap.telefono || 'Sin tel')}</small>
      </td>
      <td>${escapeHtml(ap.ciudad || 'No especificada')}</td>
      <td>
        <span class="chip ${ap.estado === 'Activo' ? 'chip-active' : 'chip-inactivo'}">${escapeHtml(ap.estado)}</span>
      </td>
      <td>
        <div class="actions-cell">
          <button
            class="btn ${ap.estado === 'Activo' ? 'btn-warning' : 'btn-success-outline'} btn-sm"
            onclick="toggleAprendizEstado('${escapeHtml(String(ap.id))}')"
            title="${ap.estado === 'Activo' ? 'Desactivar aprendiz mediante PATCH' : 'Activar aprendiz mediante PATCH'}"
          >
            ${ap.estado === 'Activo' ? 'Desactivar' : 'Activar'}
          </button>
          <button class="btn btn-secondary btn-sm" onclick="editAprendiz('${escapeHtml(String(ap.id))}')">Editar</button>
          <button class="btn btn-danger btn-sm" onclick="deleteRecord('aprendices', '${escapeHtml(String(ap.id))}')">Eliminar</button>
        </div>
      </td>
    </tr>
  `).join('');
}

// Búsqueda conectada al endpoint /api/aprendices/buscar?texto=... (@Query en Spring Boot)
function filterAprendices() {
  const query = document.getElementById('searchAprendiz')?.value.trim() || '';
  const estadoFilter = document.getElementById('filterEstadoAprendiz')?.value || '';

  if (searchDebounceTimer) {
    clearTimeout(searchDebounceTimer);
  }

  if (!query) {
    searchRequestSeq++;
    const filtered = estadoFilter
      ? state.aprendices.filter(ap => ap.estado === estadoFilter)
      : state.aprendices;
    renderAprendices(filtered);
    return;
  }

  searchDebounceTimer = setTimeout(() => {
    executeServerSearchAprendices(query);
  }, 200);
}

async function executeServerSearchAprendices(query) {
  const reqId = ++searchRequestSeq;
  const estadoFilter = document.getElementById('filterEstadoAprendiz')?.value || '';

  try {
    const result = await ApiService.searchAprendices(query);
    if (reqId !== searchRequestSeq) return;

    const list = Array.isArray(result.data) ? result.data : [];
    const filtered = estadoFilter ? list.filter(ap => ap.estado === estadoFilter) : list;
    renderAprendices(filtered);
  } catch (err) {
    if (reqId !== searchRequestSeq) return;
    notifyHttpError(err, 'Error al buscar aprendices en el servidor');
  }
}

function renderProgramas() {
  const grid = document.getElementById('gridProgramas');
  if (!grid) return;

  if (state.programas.length === 0) {
    grid.innerHTML = '<p class="text-muted">No hay programas de formación disponibles.</p>';
    return;
  }

  grid.innerHTML = state.programas.map(prog => `
    <div class="program-card">
      <div>
        <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 8px;">
          <span class="program-badge">${escapeHtml(prog.codigo)}</span>
          <span class="chip ${prog.estado ? 'chip-active' : 'chip-inactivo'}">${prog.estado ? 'Activo' : 'Inactivo'}</span>
        </div>
        <h3 style="font-size: 1.1rem; margin-bottom: 6px;">${escapeHtml(prog.nombre)}</h3>
        <p class="text-muted" style="font-size: 0.85rem;">Nivel: <strong>${escapeHtml(prog.nivel)}</strong></p>
        <p class="text-muted" style="font-size: 0.85rem;">Duración: ${escapeHtml(String(prog.duracion))} meses</p>
      </div>
      <div style="display: flex; justify-content: flex-end; gap: 8px; border-top: 1px solid var(--border); padding-top: 12px;">
        <button class="btn btn-secondary btn-sm" onclick="editPrograma('${escapeHtml(String(prog.id))}')">Editar</button>
        <button class="btn btn-danger btn-sm" onclick="deleteRecord('programas', '${escapeHtml(String(prog.id))}')">Eliminar</button>
      </div>
    </div>
  `).join('');
}

// ==================== VALIDACIÓN EN CLIENTE ====================
const VALIDATION_RULES = {
  documento: { min: 3, max: 11 },
  telefono: { min: 7, max: 15 },
  nombrePersona: { min: 2, max: 80 },
  ciudad: { min: 2, max: 80 },
  nombrePrograma: { min: 3, max: 120 },
  codigoPrograma: { min: 2, max: 20 },
  duracionMeses: { min: 1, max: 120 }
};

function getTodayIsoLocal() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function isValidIsoDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(value || ''))) return false;
  const [y, m, d] = value.split('-').map(Number);
  const date = new Date(Date.UTC(y, m - 1, d));
  return date.getUTCFullYear() === y && date.getUTCMonth() === m - 1 && date.getUTCDate() === d;
}

function parseStrictInteger(raw) {
  const str = String(raw ?? '').trim();
  if (!/^\d+$/.test(str)) return NaN;
  return Number.parseInt(str, 10);
}

const FIELD_VALIDATORS = {
  aprendices: {
    documento: (v, { currentId, targetState }) => {
      const doc = String(v ?? '').trim();
      if (!doc) return 'El documento del aprendiz es obligatorio.';
      if (/\D/.test(doc)) return 'El documento solo admite dígitos numéricos.';
      if (doc.length < VALIDATION_RULES.documento.min || doc.length > VALIDATION_RULES.documento.max) {
        return `El documento debe tener entre ${VALIDATION_RULES.documento.min} y ${VALIDATION_RULES.documento.max} dígitos.`;
      }
      const duplicate = (targetState.aprendices || []).find(
        a => String(a.documento).trim() === doc && String(a.id) !== String(currentId)
      );
      return duplicate ? `Documento duplicado: ya existe un aprendiz con documento ${doc}.` : null;
    },
    nombres: (v) => {
      const val = String(v ?? '').trim();
      if (!val) return 'Los nombres son obligatorios.';
      if (val.length < VALIDATION_RULES.nombrePersona.min || val.length > VALIDATION_RULES.nombrePersona.max) {
        return `Los nombres deben tener entre ${VALIDATION_RULES.nombrePersona.min} y ${VALIDATION_RULES.nombrePersona.max} caracteres.`;
      }
      return null;
    },
    apellidos: (v) => {
      const val = String(v ?? '').trim();
      if (!val) return 'Los apellidos son obligatorios.';
      if (val.length < VALIDATION_RULES.nombrePersona.min || val.length > VALIDATION_RULES.nombrePersona.max) {
        return `Los apellidos deben tener entre ${VALIDATION_RULES.nombrePersona.min} y ${VALIDATION_RULES.nombrePersona.max} caracteres.`;
      }
      return null;
    },
    correo: (v) => {
      const val = String(v ?? '').trim();
      if (!val) return 'El correo electrónico es obligatorio.';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) return 'Ingresa un correo electrónico válido.';
      return null;
    },
    telefono: (v) => {
      const val = String(v ?? '').trim();
      if (!val) return null;
      if (/\D/.test(val)) return 'El teléfono solo admite números.';
      if (val.length < VALIDATION_RULES.telefono.min || val.length > VALIDATION_RULES.telefono.max) {
        return `El teléfono debe tener entre ${VALIDATION_RULES.telefono.min} y ${VALIDATION_RULES.telefono.max} dígitos.`;
      }
      return null;
    },
    ciudad: (v) => {
      const val = String(v ?? '').trim();
      if (!val) return null;
      if (val.length < VALIDATION_RULES.ciudad.min || val.length > VALIDATION_RULES.ciudad.max) {
        return `La ciudad debe tener entre ${VALIDATION_RULES.ciudad.min} y ${VALIDATION_RULES.ciudad.max} caracteres.`;
      }
      return null;
    },
    fechaNacimiento: (v) => {
      const val = String(v ?? '').trim();
      if (!val) return null;
      if (!isValidIsoDate(val)) return 'Fecha de nacimiento inválida (AAAA-MM-DD).';
      if (val >= getTodayIsoLocal()) return 'La fecha de nacimiento debe ser anterior a hoy.';
      return null;
    },
    estado: (v) => (['Activo', 'Inactivo'].includes(v) ? null : 'El estado debe ser Activo o Inactivo.')
  },
  programas: {
    nombre: (v) => {
      const val = String(v ?? '').trim();
      if (!val) return 'El nombre del programa es obligatorio.';
      if (val.length < VALIDATION_RULES.nombrePrograma.min || val.length > VALIDATION_RULES.nombrePrograma.max) {
        return `El nombre debe tener entre ${VALIDATION_RULES.nombrePrograma.min} y ${VALIDATION_RULES.nombrePrograma.max} caracteres.`;
      }
      return null;
    },
    codigo: (v, { currentId, targetState }) => {
      const code = String(v ?? '').trim();
      if (!code) return 'El código del programa es obligatorio.';
      if (code.length < VALIDATION_RULES.codigoPrograma.min || code.length > VALIDATION_RULES.codigoPrograma.max) {
        return `El código debe tener entre ${VALIDATION_RULES.codigoPrograma.min} y ${VALIDATION_RULES.codigoPrograma.max} caracteres.`;
      }
      const duplicate = (targetState.programas || []).find(
        p => String(p.codigo).trim().toLowerCase() === code.toLowerCase() && String(p.id) !== String(currentId)
      );
      return duplicate ? `Código duplicado: ya existe un programa con el código ${code}.` : null;
    },
    nivel: (v) => (['Técnico', 'Tecnólogo'].includes(v) ? null : 'El nivel debe ser Técnico o Tecnólogo.'),
    duracion: (v) => {
      if (typeof v !== 'number' || !Number.isInteger(v) || Number.isNaN(v)) {
        return 'La duración debe ser un número entero de meses.';
      }
      if (v < VALIDATION_RULES.duracionMeses.min || v > VALIDATION_RULES.duracionMeses.max) {
        return `La duración debe estar entre ${VALIDATION_RULES.duracionMeses.min} y ${VALIDATION_RULES.duracionMeses.max} meses.`;
      }
      return null;
    },
    estado: (v) => (typeof v === 'boolean' ? null : 'El estado del programa debe ser Activo o Inactivo.')
  }
};

const FORM_CONFIGS = {
  formAprendiz: {
    collection: 'aprendices',
    getId: () => document.getElementById('aprendizId')?.value || '',
    getData: () => ({
      documento: document.getElementById('aprendizDoc')?.value.trim() || '',
      nombres: document.getElementById('aprendizNombres')?.value.trim() || '',
      apellidos: document.getElementById('aprendizApellidos')?.value.trim() || '',
      correo: document.getElementById('aprendizCorreo')?.value.trim() || '',
      telefono: document.getElementById('aprendizTelefono')?.value.trim() || '',
      ciudad: document.getElementById('aprendizCiudad')?.value.trim() || '',
      fechaNacimiento: document.getElementById('aprendizFechaNac')?.value || '',
      estado: document.getElementById('aprendizEstado')?.value || 'Activo'
    }),
    inputs: {
      aprendizDoc: 'documento',
      aprendizNombres: 'nombres',
      aprendizApellidos: 'apellidos',
      aprendizCorreo: 'correo',
      aprendizTelefono: 'telefono',
      aprendizCiudad: 'ciudad',
      aprendizFechaNac: 'fechaNacimiento',
      aprendizEstado: 'estado'
    }
  },
  formPrograma: {
    collection: 'programas',
    getId: () => document.getElementById('programaId')?.value || '',
    getData: () => ({
      nombre: document.getElementById('programaNombre')?.value.trim() || '',
      codigo: document.getElementById('programaCodigo')?.value.trim() || '',
      nivel: document.getElementById('programaNivel')?.value || '',
      duracion: parseStrictInteger(document.getElementById('programaDuracion')?.value),
      estado: document.getElementById('programaEstado')?.value === 'true'
    }),
    inputs: {
      programaNombre: 'nombre',
      programaCodigo: 'codigo',
      programaNivel: 'nivel',
      programaDuracion: 'duracion',
      programaEstado: 'estado'
    }
  }
};

function getOrCreateFieldErrorElement(inputEl) {
  const formGroup = inputEl.closest('.form-group');
  if (!formGroup) return null;
  let errorEl = formGroup.querySelector(`.field-error[data-for="${inputEl.id}"]`);
  if (!errorEl) {
    errorEl = document.createElement('small');
    errorEl.className = 'field-error';
    errorEl.dataset.for = inputEl.id;
    formGroup.appendChild(errorEl);
  }
  return errorEl;
}

function setFieldError(inputId, message) {
  const inputEl = document.getElementById(inputId);
  if (!inputEl) return;
  const formGroup = inputEl.closest('.form-group');
  const errorEl = getOrCreateFieldErrorElement(inputEl);

  if (message) {
    inputEl.classList.add('input-invalid');
    inputEl.setAttribute('aria-invalid', 'true');
    if (formGroup) formGroup.classList.add('has-error');
    if (errorEl) errorEl.textContent = message;
  } else {
    inputEl.classList.remove('input-invalid');
    inputEl.removeAttribute('aria-invalid');
    if (formGroup) formGroup.classList.remove('has-error');
    if (errorEl) errorEl.textContent = '';
  }
}

function clearFormValidationErrors(formId) {
  const cfg = FORM_CONFIGS[formId];
  if (!cfg) return;
  Object.keys(cfg.inputs).forEach(inputId => setFieldError(inputId, ''));
}

function validateFormFieldElement(formId, inputId, targetState = state) {
  const cfg = FORM_CONFIGS[formId];
  if (!cfg) return null;
  const fieldName = cfg.inputs[inputId];
  if (!fieldName) return null;

  const data = cfg.getData();
  const currentId = cfg.getId();
  const validator = FIELD_VALIDATORS[cfg.collection]?.[fieldName];
  const error = validator ? validator(data[fieldName], { data, currentId, targetState }) : null;
  setFieldError(inputId, error || '');
  return error;
}

function validateAndDisplayFormErrors(formId, targetState = state) {
  const cfg = FORM_CONFIGS[formId];
  if (!cfg) return null;
  let firstError = null;
  let firstInvalidInputId = null;

  for (const inputId of Object.keys(cfg.inputs)) {
    const err = validateFormFieldElement(formId, inputId, targetState);
    if (err && !firstError) {
      firstError = err;
      firstInvalidInputId = inputId;
    }
  }

  if (firstInvalidInputId) {
    document.getElementById(firstInvalidInputId)?.focus();
  }
  return firstError;
}

function setupInstantFieldValidation() {
  Object.entries(FORM_CONFIGS).forEach(([formId, cfg]) => {
    Object.keys(cfg.inputs).forEach(inputId => {
      const inputEl = document.getElementById(inputId);
      if (!inputEl) return;
      const eventName = inputEl.tagName === 'SELECT' || inputEl.type === 'date' ? 'change' : 'input';
      inputEl.addEventListener(eventName, () => validateFormFieldElement(formId, inputId, state));
      if (eventName === 'input') {
        inputEl.addEventListener('blur', () => validateFormFieldElement(formId, inputId, state));
      }
    });
  });
}

// ==================== OPERACIONES CRUD ====================
async function saveAprendiz(e) {
  e.preventDefault();
  const id = document.getElementById('aprendizId').value;
  const rawTel = document.getElementById('aprendizTelefono').value.trim();
  const rawCiudad = document.getElementById('aprendizCiudad').value.trim();
  const rawFecha = document.getElementById('aprendizFechaNac').value.trim();

  const data = {
    documento: document.getElementById('aprendizDoc').value.trim(),
    nombres: document.getElementById('aprendizNombres').value.trim(),
    apellidos: document.getElementById('aprendizApellidos').value.trim(),
    correo: document.getElementById('aprendizCorreo').value.trim(),
    telefono: rawTel || null,
    ciudad: rawCiudad || null,
    fechaNacimiento: rawFecha || null,
    estado: document.getElementById('aprendizEstado').value
  };

  const validationError = validateAndDisplayFormErrors('formAprendiz', state);
  if (validationError) {
    showToast(validationError, 'error');
    return;
  }

  try {
    if (id) {
      const res = await ApiService.updateRecord('aprendices', id, data);
      notifyHttpSuccess(res, 'Aprendiz actualizado en PostgreSQL');
    } else {
      const res = await ApiService.createRecord('aprendices', data);
      notifyHttpSuccess(res, 'Aprendiz creado en PostgreSQL');
    }
    closeModal('modalAprendiz');
    await fetchAllData();
  } catch (err) {
    notifyHttpError(err, 'No se pudo guardar el aprendiz');
  }
}

async function toggleAprendizEstado(id) {
  const aprendiz = state.aprendices.find(a => String(a.id) === String(id));
  if (!aprendiz) {
    showToast('No se encontró el aprendiz seleccionado', 'error');
    return;
  }

  const nextEstado = aprendiz.estado === 'Activo' ? 'Inactivo' : 'Activo';

  try {
    const res = await ApiService.patchRecord('aprendices', id, { estado: nextEstado });
    notifyHttpSuccess(res, `${aprendiz.nombres} ${aprendiz.apellidos} ahora está ${nextEstado}`);
    await fetchAllData();
  } catch (err) {
    notifyHttpError(err, 'No se pudo cambiar el estado del aprendiz');
  }
}

function editAprendiz(id) {
  const item = state.aprendices.find(a => String(a.id) === String(id));
  if (!item) return;

  document.getElementById('modalAprendizTitle').textContent = 'Editar Aprendiz';
  document.getElementById('aprendizId').value = item.id;
  document.getElementById('aprendizDoc').value = item.documento || '';
  document.getElementById('aprendizNombres').value = item.nombres || '';
  document.getElementById('aprendizApellidos').value = item.apellidos || '';
  document.getElementById('aprendizCorreo').value = item.correo || '';
  document.getElementById('aprendizTelefono').value = item.telefono || '';
  document.getElementById('aprendizCiudad').value = item.ciudad || '';
  document.getElementById('aprendizFechaNac').value = item.fechaNacimiento || '';
  document.getElementById('aprendizEstado').value = item.estado || 'Activo';

  openModal('modalAprendiz');
}

async function savePrograma(e) {
  e.preventDefault();
  const id = document.getElementById('programaId').value;
  const data = {
    nombre: document.getElementById('programaNombre').value.trim(),
    codigo: document.getElementById('programaCodigo').value.trim(),
    nivel: document.getElementById('programaNivel').value,
    duracion: parseStrictInteger(document.getElementById('programaDuracion').value),
    estado: document.getElementById('programaEstado').value === 'true'
  };

  const validationError = validateAndDisplayFormErrors('formPrograma', state);
  if (validationError) {
    showToast(validationError, 'error');
    return;
  }

  try {
    if (id) {
      const res = await ApiService.updateRecord('programas', id, data);
      notifyHttpSuccess(res, 'Programa actualizado en PostgreSQL');
    } else {
      const res = await ApiService.createRecord('programas', data);
      notifyHttpSuccess(res, 'Programa creado en PostgreSQL');
    }
    closeModal('modalPrograma');
    await fetchAllData();
  } catch (err) {
    notifyHttpError(err, 'No se pudo guardar el programa');
  }
}

function editPrograma(id) {
  const item = state.programas.find(p => String(p.id) === String(id));
  if (!item) return;

  document.getElementById('modalProgramaTitle').textContent = 'Editar Programa';
  document.getElementById('programaId').value = item.id;
  document.getElementById('programaNombre').value = item.nombre || '';
  document.getElementById('programaCodigo').value = item.codigo || '';
  document.getElementById('programaNivel').value = item.nivel || 'Tecnólogo';
  document.getElementById('programaDuracion').value = item.duracion || 24;
  document.getElementById('programaEstado').value = item.estado ? 'true' : 'false';

  openModal('modalPrograma');
}

async function deleteRecord(resource, id) {
  const label = resource === 'aprendices' ? 'aprendiz' : 'programa';
  if (!confirm(`¿Estás seguro de eliminar el ${label} #${id}?`)) {
    return;
  }

  try {
    const res = await ApiService.deleteRecord(resource, id);
    notifyHttpSuccess(res, `Registro #${id} eliminado de ${resource}`);
    await fetchAllData();
  } catch (err) {
    notifyHttpError(err, `Error al eliminar ${label}`);
  }
}

async function runNotFoundTest() {
  const endpointInexistente = '/api/aprendices/999999';
  const displayEl = document.getElementById('jsonViewerDisplay');

  try {
    await ApiService.testNotFound(endpointInexistente);
    showToast('200 OK — El recurso de prueba existía inesperadamente', 'info');
  } catch (err) {
    const httpLabel = err.status ? ApiService.formatHttpLabel(err.status, err.statusText) : 'Error de red';
    showToast(
      `${httpLabel} — Prueba controlada capturada (${endpointInexistente}). La aplicación sigue operativa.`,
      err.status === 404 ? 'warning' : 'error'
    );

    if (displayEl) {
      const diagnosticPayload = {
        pruebaControlada: 'Simulación 404 Not Found',
        endpointConsultado: endpointInexistente,
        codigoHttp: err.status || 0,
        estadoHttp: err.statusText || 'Error',
        respuestaServidor: err.payload || { error: 'Not Found' }
      };
      lastViewedData = diagnosticPayload;
      displayEl.innerHTML = syntaxHighlightJson(diagnosticPayload);
    }
  }
}

// ==================== MODALES & TOASTS ====================
function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (!modal) return;
  const form = modal.querySelector('form');
  if (form && form.id) {
    clearFormValidationErrors(form.id);
  }
  modal.classList.add('open');
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (!modal) return;
  modal.classList.remove('open');

  const form = modal.querySelector('form');
  if (form) {
    form.reset();
    if (form.id) clearFormValidationErrors(form.id);
    const hiddenId = form.querySelector('input[type="hidden"]');
    if (hiddenId) hiddenId.value = '';
  }

  if (modalId === 'modalAprendiz') {
    document.getElementById('modalAprendizTitle').textContent = 'Registrar Nuevo Aprendiz';
  } else if (modalId === 'modalPrograma') {
    document.getElementById('modalProgramaTitle').textContent = 'Nuevo Programa';
  }
}

window.addEventListener('click', (e) => {
  if (e.target.classList.contains('modal-overlay')) {
    closeModal(e.target.id);
  }
});

function showToast(message, type = 'info') {
  const container = document.getElementById('toastContainer');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.textContent = message;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(20px)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 3800);
}

// ==================== CENTRO JSON (INSPECCIÓN REST) ====================
function startClock() {
  const clockEl = document.getElementById('clockUpdated');
  if (!clockEl) return;

  const updateTime = () => {
    const now = new Date();
    clockEl.textContent = `Actualizado ${now.toLocaleTimeString('es-CO')}`;
  };
  updateTime();
  setInterval(updateTime, 1000);
}

function reloadJsonCenter() {
  fetchAllData({ showHttpToast: true });
}

async function fetchViewerData(showHttpToast = false) {
  const endpointEl = document.getElementById('viewerEndpoint');
  const filterEl = document.getElementById('viewerFilter');
  const displayEl = document.getElementById('jsonViewerDisplay');
  if (!endpointEl || !displayEl) return;

  const endpoint = endpointEl.value;
  const filter = filterEl ? filterEl.value.trim() : '';

  try {
    let data;
    if (endpoint === 'all') {
      data = {
        health: state.health,
        programas: state.programas,
        aprendices: state.aprendices
      };
      if (showHttpToast && state.serverOnline) {
        showToast('200 OK — Vista combinada de Spring Boot actualizada', 'success');
      }
    } else if (endpoint === 'health') {
      const result = await ApiService.checkHealth();
      data = result.data;
      if (showHttpToast) {
        notifyHttpSuccess(result, 'Consulta a /health completada');
      }
    } else {
      const result = await ApiService.getCollection(endpoint, filter);
      data = result.data;
      if (showHttpToast) {
        notifyHttpSuccess(result, `Consulta a /api/${endpoint} completada`);
      }
    }

    lastViewedData = data;
    displayEl.innerHTML = syntaxHighlightJson(data);
  } catch (err) {
    const httpLabel = err.status ? ApiService.formatHttpLabel(err.status, err.statusText) : 'Error';
    displayEl.textContent = `// ${httpLabel} al consultar ${endpoint}: ${err.message}`;
    notifyHttpError(err, `Error al consultar ${endpoint}`);
  }
}

function syntaxHighlightJson(json) {
  if (typeof json !== 'string') {
    json = JSON.stringify(json, null, 2);
  }
  json = escapeHtml(json);
  return json.replace(/("(\\u[a-zA-Z0-9]{4}|\\[^u]|[^\\"])*"(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d*)?(?:[eE][+\-]?\d+)?)/g, match => {
    let cls = 'json-number';
    if (/^"/.test(match)) {
      cls = /:$/.test(match) ? 'json-key' : 'json-string';
    } else if (/true|false/.test(match)) {
      cls = 'json-boolean';
    } else if (/null/.test(match)) {
      cls = 'json-null';
    }
    return `<span class="${cls}">${match}</span>`;
  });
}

function copyViewerJson() {
  if (!lastViewedData) return;
  navigator.clipboard.writeText(JSON.stringify(lastViewedData, null, 2))
    .then(() => showToast('JSON copiado al portapapeles', 'success'))
    .catch(() => showToast('No se pudo copiar al portapapeles', 'error'));
}

function downloadViewerJson() {
  if (!lastViewedData) return;
  const endpoint = document.getElementById('viewerEndpoint')?.value || 'datos';
  triggerDownload(lastViewedData, `${endpoint}-api.json`);
}

function downloadCurrentJson() {
  triggerDownload({
    health: state.health,
    programas: state.programas,
    aprendices: state.aprendices
  }, 'gestion-academica-backup.json');
  showToast('Descargando respaldo JSON desde Spring Boot', 'success');
}

function triggerDownload(data, filename) {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function loadDbIntoEditor() {
  const target = document.getElementById('feedTarget')?.value || 'aprendices';
  const editor = document.getElementById('jsonEditor');
  if (!editor) return;

  const list = target === 'programas' ? state.programas : state.aprendices;
  editor.value = JSON.stringify(list, null, 2);
  showToast(`Registros actuales de ${target} cargados en el editor`, 'info');
}

function formatEditorJson() {
  const editor = document.getElementById('jsonEditor');
  if (!editor) return;
  try {
    const parsed = JSON.parse(editor.value);
    editor.value = JSON.stringify(parsed, null, 2);
    showToast('JSON formateado correctamente', 'success');
  } catch (err) {
    showToast(`JSON inválido: ${err.message}`, 'error');
  }
}

function clearEditorJson() {
  const editor = document.getElementById('jsonEditor');
  if (editor) editor.value = '';
}

function handleFileUpload(event) {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = e => {
    const editor = document.getElementById('jsonEditor');
    if (editor) editor.value = e.target.result;
    showToast(`Archivo "${file.name}" cargado`, 'success');
  };
  reader.readAsText(file);
}

const TEMPLATES = {
  aprendices: {
    documento: '1009998877',
    nombres: 'Laura Sofía',
    apellidos: 'Méndez Rojas',
    correo: 'laura.mendez@example.com',
    telefono: '3159876543',
    fechaNacimiento: '2003-09-12',
    ciudad: 'Neiva',
    estado: 'Activo'
  },
  programas: {
    nombre: 'Ingeniería de Datos e IA',
    codigo: '228199',
    nivel: 'Tecnólogo',
    duracion: 24,
    estado: true
  }
};

function loadTemplate(type) {
  const template = TEMPLATES[type];
  if (!template) return;
  const feedTarget = document.getElementById('feedTarget');
  if (feedTarget) feedTarget.value = type;
  const editor = document.getElementById('jsonEditor');
  if (editor) editor.value = JSON.stringify(template, null, 2);
  showToast(`Plantilla de ${type} cargada`, 'info');
}

function initDefaultEditorTemplate() {
  const editor = document.getElementById('jsonEditor');
  if (editor && !editor.value.trim()) {
    editor.value = JSON.stringify(TEMPLATES.aprendices, null, 2);
  }
}

async function submitFeedJson() {
  const raw = document.getElementById('jsonEditor')?.value.trim();
  const target = document.getElementById('feedTarget')?.value || 'aprendices';
  if (!raw) {
    showToast('El editor JSON está vacío', 'error');
    return;
  }

  let parsed;
  try {
    parsed = JSON.parse(raw);
  } catch (err) {
    showToast(`Error de sintaxis JSON: ${err.message}`, 'error');
    return;
  }

  const items = Array.isArray(parsed) ? parsed : [parsed];
  let createdCount = 0;

  try {
    for (const item of items) {
      const payload = { ...item };
      delete payload.id;
      await ApiService.createRecord(target, payload);
      createdCount++;
    }
    showToast(`201 Created — Se crearon ${createdCount} registro(s) en /api/${target}`, 'success');
    await fetchAllData();
  } catch (err) {
    notifyHttpError(err, `Error enviando JSON a /api/${target}`);
  }
}

// ==================== UTILIDADES ====================
function escapeHtml(text) {
  if (text === null || text === undefined) return '';
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
