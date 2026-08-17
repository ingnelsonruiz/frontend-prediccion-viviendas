// Íconos SVG inline — sin dependencias externas (mismo criterio que Combobox.jsx).
// Basados en trazos estilo Lucide/Feather, redibujados a mano para no depender de un paquete.

function Base(props) {
  const { children, ...rest } = props;
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...rest}
    >
      {children}
    </svg>
  );
}

export function IconHome(props) {
  return (
    <Base {...props}>
      <path d="M3 9.5 12 3l9 6.5" />
      <path d="M5 10v10a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V10" />
    </Base>
  );
}

export function IconDroplet(props) {
  return (
    <Base {...props}>
      <path d="M12 3s6 6.5 6 10.5A6 6 0 0 1 6 13.5C6 9.5 12 3 12 3Z" />
    </Base>
  );
}

export function IconRuler(props) {
  return (
    <Base {...props}>
      <rect x="3" y="8" width="18" height="8" rx="1.5" />
      <path d="M7 8v3M11 8v3M15 8v3" />
    </Base>
  );
}

export function IconMap(props) {
  return (
    <Base {...props}>
      <path d="M9 20 3 17V6l6 3 6-3 6 3v11l-6-3-6 3Z" />
      <path d="M9 6v14M15 9v14" />
    </Base>
  );
}

export function IconCar(props) {
  return (
    <Base {...props}>
      <path d="M4 16V11l2-5h12l2 5v5" />
      <path d="M2 16h20" />
      <circle cx="7" cy="17.5" r="1.6" />
      <circle cx="17" cy="17.5" r="1.6" />
    </Base>
  );
}

export function IconPin(props) {
  return (
    <Base {...props}>
      <path d="M12 21s7-6.4 7-11.5A7 7 0 0 0 5 9.5C5 14.6 12 21 12 21Z" />
      <circle cx="12" cy="9.5" r="2.3" />
    </Base>
  );
}

export function IconBuilding(props) {
  return (
    <Base {...props}>
      <rect x="4" y="3" width="10" height="18" />
      <path d="M14 8h6v13h-6" />
      <path d="M7 7h1M11 7h1M7 11h1M11 11h1M7 15h1M11 15h1" />
    </Base>
  );
}

export function IconSparkle(props) {
  return (
    <Base {...props}>
      <path d="M12 3v3M12 18v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M3 12h3M18 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1" />
      <circle cx="12" cy="12" r="3.2" />
    </Base>
  );
}

export function IconAlert(props) {
  return (
    <Base {...props}>
      <path d="M12 9v4M12 17h.01" />
      <path d="M10.6 3.9 2.4 18a1.4 1.4 0 0 0 1.2 2.1h16.8a1.4 1.4 0 0 0 1.2-2.1L13.4 3.9a1.4 1.4 0 0 0-2.8 0Z" />
    </Base>
  );
}

export function IconAlertCircle(props) {
  return (
    <Base {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 8v5M12 16h.01" />
    </Base>
  );
}

export function IconClock(props) {
  return (
    <Base {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3.5 2" />
    </Base>
  );
}

export function IconChart(props) {
  return (
    <Base {...props}>
      <path d="M4 20V10M12 20V4M20 20v-7" />
      <path d="M2 20h20" />
    </Base>
  );
}
