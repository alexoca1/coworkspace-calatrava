function LogoCowork({ className = "w-15 h-15" }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`shrink-0 ${className}`}
      aria-label="Logotipo CoWorkSpace Calatrava"
    >
      {/* Icono de Edificio Colaborativo */}
      <path d="M16 8L6 14V34H16V8Z" fill="#0284c7" />
      <path d="M16 8L26 14V34H16V8Z" fill="#0369a1" />
      <path d="M26 18L32 21.5V34H26V18Z" fill="#cbd5e1" />

      {/* Ventanas */}
      <rect x="9" y="17" width="3" height="4" fill="white" />
      <rect x="9" y="25" width="3" height="4" fill="white" />
      <rect x="19" y="13" width="3" height="4" fill="white" />
      <rect x="19" y="21" width="3" height="4" fill="white" />
      <rect x="19" y="29" width="3" height="4" fill="white" />

      {/* Nodos de Conectividad (Red Digital) */}
      <circle cx="31" cy="11" r="3" fill="#0284c7" />
      <circle cx="35" cy="22" r="2.5" fill="#1e293b" />
      <line
        x1="26"
        y1="14"
        x2="28.5"
        y2="12"
        stroke="#0284c7"
        strokeWidth="1.5"
      />
      <line
        x1="31"
        y1="14"
        x2="33.5"
        y2="19.5"
        stroke="#1e293b"
        strokeWidth="1"
      />
      <line
        x1="26"
        y1="21"
        x2="32.5"
        y2="22"
        stroke="#cbd5e1"
        strokeWidth="1.5"
      />

      {/* Base */}
      <rect x="3" y="34" width="34" height="2" rx="1" fill="#1e293b" />
    </svg>
  );
}

export default LogoCowork;
