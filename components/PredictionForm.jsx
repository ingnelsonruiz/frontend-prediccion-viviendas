'use client';

import { useEffect, useState } from 'react';
import Combobox from './Combobox';
import { ApiError, obtenerOpciones, predecirPrecio } from '../lib/api';
import {
  IconHome,
  IconDroplet,
  IconRuler,
  IconMap,
  IconCar,
  IconPin,
  IconBuilding,
  IconSparkle,
  IconAlert,
  IconAlertCircle,
  IconClock,
  IconChart,
} from './Icons';

const VALORES_INICIALES = {
  habitaciones: 3,
  banos: 2,
  area_construida: 85,
  area_total: 90,
  parqueaderos: 1,
  municipio: '',
  inmobiliaria: '',
};

const formateadorCLP = new Intl.NumberFormat('es-CL', { maximumFractionDigits: 0 });

export default function PredictionForm() {
  const [form, setForm] = useState(VALORES_INICIALES);
  const [municipios, setMunicipios] = useState([]);
  const [inmobiliarias, setInmobiliarias] = useState([]);
  const [cargandoOpciones, setCargandoOpciones] = useState(true);
  const [errorOpciones, setErrorOpciones] = useState(null);

  const [enviando, setEnviando] = useState(false);
  const [despertando, setDespertando] = useState(false);
  const [resultado, setResultado] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    let vivo = true;
    obtenerOpciones()
      .then(({ municipios, inmobiliarias }) => {
        if (!vivo) return;
        setMunicipios(municipios);
        setInmobiliarias(inmobiliarias);
      })
      .catch((err) => {
        if (!vivo) return;
        setErrorOpciones(
          err instanceof ApiError
            ? err.message
            : 'No se pudieron cargar los municipios e inmobiliarias.'
        );
      })
      .finally(() => vivo && setCargandoOpciones(false));
    return () => {
      vivo = false;
    };
  }, []);

  function actualizarCampo(campo, valor) {
    setForm((prev) => ({ ...prev, [campo]: valor }));
  }

  function actualizarNumero(campo) {
    return (e) => {
      const v = e.target.value;
      actualizarCampo(campo, v === '' ? '' : Number(v));
    };
  }

  async function enviarFormulario(e) {
    e.preventDefault();
    setError(null);
    setResultado(null);

    if (!form.municipio) {
      setError('Selecciona un municipio.');
      return;
    }

    const payload = {
      habitaciones: Number(form.habitaciones),
      banos: Number(form.banos),
      area_construida: Number(form.area_construida),
      area_total: Number(form.area_total),
      parqueaderos: Number(form.parqueaderos),
      municipio: form.municipio,
      inmobiliaria: form.inmobiliaria || 'Desconocido',
    };

    setEnviando(true);
    // Si tras 4s no hay respuesta, es probable que Render esté "despertando"
    // el servicio (plan free) — se lo indicamos al usuario en vez de dejarlo
    // pensando que el formulario está congelado.
    const avisoDespertar = setTimeout(() => setDespertando(true), 4000);

    try {
      const data = await predecirPrecio(payload);
      setResultado({ ...data, _entrada: payload });
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Ocurrió un error inesperado.');
    } finally {
      clearTimeout(avisoDespertar);
      setDespertando(false);
      setEnviando(false);
    }
  }

  return (
    <div className="tarjeta">
      <form onSubmit={enviarFormulario} className="formulario">
        <p className="seccion-titulo">
          <IconBuilding />
          Características del inmueble
        </p>

        <div className="grid-2">
          <div className="campo">
            <label htmlFor="habitaciones">
              <IconHome />
              Habitaciones
            </label>
            <input
              id="habitaciones"
              type="number"
              min="0"
              step="1"
              required
              value={form.habitaciones}
              onChange={actualizarNumero('habitaciones')}
            />
          </div>
          <div className="campo">
            <label htmlFor="banos">
              <IconDroplet />
              Baños
            </label>
            <input
              id="banos"
              type="number"
              min="0"
              step="0.5"
              required
              value={form.banos}
              onChange={actualizarNumero('banos')}
            />
          </div>
          <div className="campo">
            <label htmlFor="area_construida">
              <IconRuler />
              Área construida
            </label>
            <div className="campo-envoltura">
              <input
                id="area_construida"
                type="number"
                min="0"
                step="0.1"
                required
                value={form.area_construida}
                onChange={actualizarNumero('area_construida')}
              />
              <span className="campo-unidad">m²</span>
            </div>
          </div>
          <div className="campo">
            <label htmlFor="area_total">
              <IconMap />
              Área total del predio
            </label>
            <div className="campo-envoltura">
              <input
                id="area_total"
                type="number"
                min="0"
                step="0.1"
                required
                value={form.area_total}
                onChange={actualizarNumero('area_total')}
              />
              <span className="campo-unidad">m²</span>
            </div>
          </div>
          <div className="campo">
            <label htmlFor="parqueaderos">
              <IconCar />
              Parqueaderos
            </label>
            <input
              id="parqueaderos"
              type="number"
              min="0"
              step="1"
              required
              value={form.parqueaderos}
              onChange={actualizarNumero('parqueaderos')}
            />
          </div>
          <div className="campo">
            <label htmlFor="municipio">
              <IconPin />
              Municipio
            </label>
            <select
              id="municipio"
              required
              value={form.municipio}
              disabled={cargandoOpciones}
              onChange={(e) => actualizarCampo('municipio', e.target.value)}
            >
              <option value="" disabled>
                {cargandoOpciones ? 'Cargando…' : 'Selecciona un municipio'}
              </option>
              {municipios.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>
          </div>
        </div>

        <p className="seccion-titulo" style={{ marginTop: 4 }}>
          <IconBuilding />
          Inmobiliaria
        </p>

        <Combobox
          label="Inmobiliaria (opcional)"
          options={inmobiliarias}
          value={form.inmobiliaria}
          onChange={(v) => actualizarCampo('inmobiliaria', v)}
          placeholder={cargandoOpciones ? 'Cargando…' : 'Busca una inmobiliaria…'}
          emptyHint='Si no la conoces o no aparece en la lista, se usará "Desconocido".'
        />

        {errorOpciones && (
          <p className="mensaje mensaje-advertencia">
            <IconAlert />
            {errorOpciones}
          </p>
        )}

        <button type="submit" className="boton-principal" disabled={enviando || cargandoOpciones}>
          {enviando ? (
            <>
              <span className="spinner" />
              Calculando…
            </>
          ) : (
            <>
              <IconSparkle width="17" height="17" />
              Estimar precio
            </>
          )}
        </button>

        {despertando && (
          <p className="mensaje mensaje-info">
            <IconClock />
            El servidor estaba inactivo y se está reactivando (plan gratuito de Render) — puede
            tardar hasta un minuto. No cierres esta página.
          </p>
        )}
      </form>

      {error && (
        <p className="mensaje mensaje-error" style={{ marginTop: 16 }}>
          <IconAlertCircle />
          {error}
        </p>
      )}

      {resultado && (
        <div className="resultado" role="status">
          <p className="resultado-etiqueta">
            <IconChart width="14" height="14" />
            Precio estimado
          </p>
          <p className="resultado-valor">
            ${formateadorCLP.format(resultado.precio_estimado_cop)}{' '}
            <span className="resultado-moneda">{resultado.moneda}</span>
          </p>

          <div className="resultado-chips">
            <span className="resultado-chip">
              <strong>{resultado._entrada.habitaciones}</strong> hab.
            </span>
            <span className="resultado-chip">
              <strong>{resultado._entrada.banos}</strong> baños
            </span>
            <span className="resultado-chip">
              <strong>{resultado._entrada.area_construida}</strong> m² construidos
            </span>
            <span className="resultado-chip">
              <strong>{resultado._entrada.area_total}</strong> m² totales
            </span>
            <span className="resultado-chip">{resultado._entrada.municipio}</span>
          </div>

          <details className="resultado-detalle">
            <summary>Ver datos enviados al modelo</summary>
            <pre>{JSON.stringify(resultado.datos_recibidos, null, 2)}</pre>
          </details>
        </div>
      )}
    </div>
  );
}
