// Módulo dedicado exclusivamente a la comunicación HTTP (fetch) con JSON Server (db.json)

const API_BASE =
  typeof window !== 'undefined' && window.location && window.location.origin
    ? window.location.origin
    : 'http://localhost:3000';

const HTTP_STATUS_TEXT = {
  200: 'OK',
  201: 'Created',
  204: 'No Content',
  400: 'Bad Request',
  404: 'Not Found',
  409: 'Conflict',
  500: 'Internal Server Error'
};

class ApiError extends Error {
  constructor(message, { status = 0, statusText = '', method = 'GET', endpoint = '', payload = null } = {}) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.statusText = statusText;
    this.method = method;
    this.endpoint = endpoint;
    this.payload = payload;
  }
}

function resolveStatusText(status, rawStatusText) {
  if (rawStatusText && rawStatusText.trim()) {
    return rawStatusText.trim();
  }
  return HTTP_STATUS_TEXT[status] || '';
}

function formatHttpLabel(status, statusText = '') {
  const label = resolveStatusText(status, statusText);
  return label ? `${status} ${label}` : `${status}`;
}

async function parseResponseBody(res) {
  const rawText = await res.text();
  if (!rawText) return null;
  try {
    return JSON.parse(rawText);
  } catch {
    return rawText;
  }
}

async function request(endpoint, method = 'GET', data = null) {
  const options = {
    method,
    headers: {
      'Content-Type': 'application/json'
    }
  };

  if (data !== null && method !== 'GET' && method !== 'HEAD') {
    options.body = JSON.stringify(data);
  }

  let res;
  try {
    res = await fetch(`${API_BASE}${endpoint}`, options);
  } catch (networkErr) {
    throw new ApiError('No se pudo conectar con el servidor JSON', {
      status: 0,
      statusText: 'Network Error',
      method,
      endpoint,
      payload: networkErr.message
    });
  }

  const statusText = resolveStatusText(res.status, res.statusText);
  const body = await parseResponseBody(res);

  if (!res.ok) {
    const serverDetail =
      body && typeof body === 'object' && body.error
        ? body.error
        : typeof body === 'string' && body.trim()
          ? body.trim()
          : statusText || 'Error HTTP';

    throw new ApiError(`${formatHttpLabel(res.status, statusText)}: ${serverDetail}`, {
      status: res.status,
      statusText,
      method,
      endpoint,
      payload: body
    });
  }

  return {
    ok: true,
    status: res.status,
    statusText,
    data: body
  };
}

const ApiService = {
  baseUrl: API_BASE,
  formatHttpLabel,

  async fetchAllCollections() {
    const [
      aprendices,
      programas,
      cursos,
      instructores,
      matriculas,
      calificaciones
    ] = await Promise.all([
      request('/aprendices', 'GET'),
      request('/programas', 'GET'),
      request('/cursos', 'GET'),
      request('/instructores', 'GET'),
      request('/matriculas', 'GET'),
      request('/calificaciones', 'GET')
    ]);

    return {
      ok: true,
      status: aprendices.status,
      statusText: aprendices.statusText,
      data: {
        aprendices: aprendices.data || [],
        programas: programas.data || [],
        cursos: cursos.data || [],
        instructores: instructores.data || [],
        matriculas: matriculas.data || [],
        calificaciones: calificaciones.data || []
      }
    };
  },

  getCollection(resource, query = '') {
    const cleanResource = String(resource).replace(/^\/+/, '');
    const suffix = query ? (query.startsWith('?') ? query : `?${query}`) : '';
    return request(`/${cleanResource}${suffix}`, 'GET');
  },

  getById(resource, id) {
    const cleanResource = String(resource).replace(/^\/+/, '');
    return request(`/${cleanResource}/${encodeURIComponent(id)}`, 'GET');
  },

  createRecord(resource, data) {
    const cleanResource = String(resource).replace(/^\/+/, '');
    return request(`/${cleanResource}`, 'POST', data);
  },

  updateRecord(resource, id, data) {
    const cleanResource = String(resource).replace(/^\/+/, '');
    return request(`/${cleanResource}/${encodeURIComponent(id)}`, 'PUT', data);
  },

  patchRecord(resource, id, data) {
    const cleanResource = String(resource).replace(/^\/+/, '');
    return request(`/${cleanResource}/${encodeURIComponent(id)}`, 'PATCH', data);
  },

  deleteRecord(resource, id) {
    const cleanResource = String(resource).replace(/^\/+/, '');
    return request(`/${cleanResource}/${encodeURIComponent(id)}`, 'DELETE');
  },

  testNotFound(endpoint = '/aprendices/id-inexistente-404') {
    const normalized = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
    return request(normalized, 'GET');
  }
};

if (typeof window !== 'undefined') {
  window.ApiService = ApiService;
  window.ApiError = ApiError;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { ApiService, ApiError };
}
