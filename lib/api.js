// Capa de acceso a la API de predicción de viviendas (FastAPI en Render).
// Centraliza la URL base, el manejo de errores y el timeout — el plan free
// de Render "duerme" el servicio tras ~15 min de inactividad, así que la
// primera petición después de eso puede tardar 20-50s en responder mientras
// el contenedor arranca. Por eso el timeout es generoso (45s) y los
// consumidores (ver components/PredictionForm.jsx) muestran un mensaje
// distinto para ese caso ("despertando el servidor") en vez de un error genérico.

export const API_URL = (
  process.env.NEXT_PUBLIC_API_URL || 'https://api-prediccion-viviendas.onrender.com'
).replace(/\/+$/, '');

const COLD_START_TIMEOUT_MS = 45_000;

class ApiError extends Error {
  constructor(message, { status, detail, isTimeout = false, isNetwork = false } = {}) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.detail = detail;
    this.isTimeout = isTimeout;
    this.isNetwork = isNetwork;
  }
}

async function fetchConTimeout(path, options = {}, timeoutMs = COLD_START_TIMEOUT_MS) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(`${API_URL}${path}`, { ...options, signal: controller.signal });
    return res;
  } catch (err) {
    if (err.name === 'AbortError') {
      throw new ApiError(
        'El servidor no respondió a tiempo. Si llevaba un rato sin uso, Render puede tardar hasta un minuto en reactivarlo — intenta de nuevo.',
        { isTimeout: true }
      );
    }
    throw new ApiError(
      'No se pudo contactar la API. Verifica tu conexión o que el servicio esté desplegado.',
      { isNetwork: true }
    );
  } finally {
    clearTimeout(timer);
  }
}

/**
 * GET /opciones — municipios e inmobiliarias válidas para los selectores.
 */
export async function obtenerOpciones() {
  const res = await fetchConTimeout('/opciones');
  if (!res.ok) {
    throw new ApiError('No se pudieron cargar las opciones de municipio/inmobiliaria.', {
      status: res.status,
    });
  }
  const data = await res.json();
  return {
    municipios: Array.isArray(data.municipios) ? data.municipios : [],
    inmobiliarias: Array.isArray(data.inmobiliarias) ? data.inmobiliarias : [],
  };
}

/**
 * POST /predict — envía las características de la vivienda y devuelve la
 * predicción. Lanza ApiError con `detail` poblado desde el cuerpo de FastAPI
 * (422 de validación Pydantic, o 400/500 con el detail estructurado que
 * define main.py) para que el formulario pueda mostrar un mensaje útil.
 */
export async function predecirPrecio(payload) {
  const res = await fetchConTimeout('/predict', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  let body = null;
  try {
    body = await res.json();
  } catch {
    // respuesta sin cuerpo JSON (poco probable, pero no debe romper el flujo)
  }

  if (!res.ok) {
    throw new ApiError(mensajeDeError(res.status, body), { status: res.status, detail: body });
  }

  return body;
}

function mensajeDeError(status, body) {
  if (status === 422) {
    const errores = body?.detail;
    if (Array.isArray(errores) && errores.length) {
      const primero = errores[0];
      const campo = Array.isArray(primero.loc) ? primero.loc.at(-1) : 'campo';
      return `Dato inválido en "${campo}": ${primero.msg}`;
    }
    return 'Alguno de los datos ingresados no es válido.';
  }
  if (body?.detail?.error) {
    // Formato usado por los HTTPException de main.py: { error, causa/sugerencia/detalle_tecnico }
    const extra = body.detail.sugerencia || body.detail.causa || body.detail.detalle_tecnico;
    return extra ? `${body.detail.error} ${extra}` : body.detail.error;
  }
  return `La API respondió con un error (HTTP ${status}).`;
}

export { ApiError };
