'use client';

import { useId, useMemo, useRef, useState } from 'react';

/**
 * Buscador con lista filtrada — usado para "inmobiliaria" (278 opciones,
 * demasiadas para un <select> nativo cómodo). No depende de librerías
 * externas: input de texto + lista filtrada en un <div> posicionado debajo.
 */
export default function Combobox({
  label,
  options,
  value,
  onChange,
  placeholder = 'Escribe para buscar…',
  emptyHint,
}) {
  const [texto, setTexto] = useState(value || '');
  const [abierto, setAbierto] = useState(false);
  const inputId = useId();
  const blurTimeout = useRef(null);

  const filtradas = useMemo(() => {
    const q = texto.trim().toLowerCase();
    if (!q) return options.slice(0, 50);
    return options.filter((o) => o.toLowerCase().includes(q)).slice(0, 50);
  }, [texto, options]);

  function seleccionar(opcion) {
    setTexto(opcion);
    onChange(opcion);
    setAbierto(false);
  }

  function limpiar() {
    setTexto('');
    onChange('');
    setAbierto(false);
  }

  return (
    <div className="campo campo-combobox">
      <label htmlFor={inputId}>{label}</label>
      <div className="combobox-caja">
        <input
          id={inputId}
          type="text"
          autoComplete="off"
          value={texto}
          placeholder={placeholder}
          onChange={(e) => {
            setTexto(e.target.value);
            onChange(e.target.value);
            setAbierto(true);
          }}
          onFocus={() => setAbierto(true)}
          onBlur={() => {
            // pequeño delay para permitir que el click en una opción registre
            blurTimeout.current = setTimeout(() => setAbierto(false), 120);
          }}
        />
        {texto && (
          <button
            type="button"
            className="combobox-limpiar"
            aria-label="Limpiar campo"
            onMouseDown={(e) => e.preventDefault()}
            onClick={limpiar}
          >
            ×
          </button>
        )}
        {abierto && filtradas.length > 0 && (
          <ul className="combobox-lista" role="listbox">
            {filtradas.map((opcion) => (
              <li key={opcion}>
                <button
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => seleccionar(opcion)}
                >
                  {opcion}
                </button>
              </li>
            ))}
          </ul>
        )}
        {abierto && texto && filtradas.length === 0 && (
          <ul className="combobox-lista">
            <li className="combobox-sin-resultados">Sin coincidencias</li>
          </ul>
        )}
      </div>
      {emptyHint && !texto && <p className="campo-hint">{emptyHint}</p>}
    </div>
  );
}
