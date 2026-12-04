export function BotonCowork({
  children,
  onClick,
  type = "button",
  variante = "primario",
  disabled = false,
  className = "",
}) {
  const estilosBase =
    "px-4 py-2 rounded-md text-sm font-semibold transition-colors whitespace-nowrap";

  const estilosVariante = {
    primario: "bg-corporativo text-white hover:bg-sky-700",
    secundario:
      "bg-superficie text-principal border border-divisor hover:bg-slate-50",
    peligro: "bg-ocupado text-white hover:bg-red-700",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${estilosBase} ${estilosVariante[variante]} ${
        disabled ? "opacity-50 cursor-not-allowed pointer-events-none" : "cursor-pointer"
      } ${className}`}
    >
      {children}
    </button>
  );
}

export default BotonCowork;
