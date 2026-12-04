// Módulo dedicado exclusivamente a la comunicación HTTP (fetch) con la API Spring Boot

const API_BASE = (() => {
  if (typeof window !== 'undefined') {
    if (window.API_BASE_URL) {
      return String(window.API_BASE_URL).replace(/\/+$/, '');
    }
    if (window.location && window.location.port === '8081') {
      return window.location.origin;
    }
  }
  return 'http://localhost:8081';
})();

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

function extractErrorDetail(body, statusText) {
  if (body && typeof body === 'object') {
    if (body.error) {
      return body.error;
    }
    if (body.message) {
      return body.message;
    }
  }
  if (typeof body === 'string' && body.trim()) {
    return body.trim();
  }
  return statusText || 'Error HTTP';
}

function normalizeEndpoint(resource) {
  const clean = String(resource || '').replace(/^\/+/, '');
  if (!clean || clean === 'health') {
    return '/health';
  }
  if (clean.startsWith('api/')) {
    return `/${clean}`;
  }
  return `/api/${clean}`;
}

async function request(endpoint, method = 'GET', data = null) {
  const options = {
    method,
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json'
    }
  };

  if (data !== null && method !== 'GET' && method !== 'HEAD') {
    options.body = JSON.stringify(data);
  }

  let res;
  try {
    res = await fetch(`${API_BASE}${endpoint}`, options);
  } catch (networkErr) {
    throw new ApiError(
      `No se pudo conectar con la API Spring Boot (${API_BASE}). Verifica que el backend esté en ejecución y CORS habilitado.`,
      {
        status: 0,
        statusText: 'Network Error',
        method,
        endpoint,
        payload: networkErr.message
      }
    );
  }

  const statusText = resolveStatusText(res.status, res.statusText);
  const body = await parseResponseBody(res);

  if (!res.ok) {
    const serverDetail = extractErrorDetail(body, statusText);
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

  checkHealth() {
    return request('/health', 'GET');
  },

  async fetchAllCollections() {
    const [health, aprendices, programas] = await Promise.all([
      request('/health', 'GET'),
      request('/api/aprendices', 'GET'),
      request('/api/programas', 'GET')
    ]);

    return {
      ok: true,
      status: aprendices.status,
      statusText: aprendices.statusText,
      data: {
        health: health.data || null,
        aprendices: aprendices.data || [],
        programas: programas.data || []
      }
    };
  },

  searchAprendices(texto) {
    const encoded = encodeURIComponent(String(texto ?? '').trim());
    return request(`/api/aprendices/buscar?texto=${encoded}`, 'GET');
  },

  getCollection(resource, query = '') {
    const baseEndpoint = normalizeEndpoint(resource);
    const trimmedQuery = String(query || '').trim();
    if (!trimmedQuery) {
      return request(baseEndpoint, 'GET');
    }
    if (baseEndpoint === '/api/aprendices') {
      const cleanTexto = trimmedQuery.replace(/^\??texto=/i, '');
      return this.searchAprendices(cleanTexto);
    }
    const suffix = trimmedQuery.startsWith('?') ? trimmedQuery : `?${trimmedQuery}`;
    return request(`${baseEndpoint}${suffix}`, 'GET');
  },

  getById(resource, id) {
    const baseEndpoint = normalizeEndpoint(resource);
    return request(`${baseEndpoint}/${encodeURIComponent(id)}`, 'GET');
  },

  createRecord(resource, data) {
    const baseEndpoint = normalizeEndpoint(resource);
    return request(baseEndpoint, 'POST', data);
  },

  updateRecord(resource, id, data) {
    const baseEndpoint = normalizeEndpoint(resource);
    return request(`${baseEndpoint}/${encodeURIComponent(id)}`, 'PUT', data);
  },

  patchRecord(resource, id, data) {
    const baseEndpoint = normalizeEndpoint(resource);
    return request(`${baseEndpoint}/${encodeURIComponent(id)}`, 'PATCH', data);
  },

  deleteRecord(resource, id) {
    const baseEndpoint = normalizeEndpoint(resource);
    return request(`${baseEndpoint}/${encodeURIComponent(id)}`, 'DELETE');
  },

  testNotFound(endpoint = '/api/aprendices/999999') {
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
