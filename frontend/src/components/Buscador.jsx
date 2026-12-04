import { useNavigate, NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useState, useEffect } from "react";
import { buscarEspacio } from "../services/api";

function formatearFechaLocal(date) {
  const yyyy = date.getFullYear();
  const mm = String(date.getMonth() + 1).padStart(2, "0");
  const dd = String(date.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}

function sumarDiasLocal(fechaStr, diasASumar) {
  const [yyyy, mm, dd] = fechaStr.split("-").map(Number);
  const d = new Date(yyyy, mm - 1, dd + diasASumar);
  return formatearFechaLocal(d);
}

function sumarUnMesLocal(fechaStr) {
  const [yyyy, mm, dd] = fechaStr.split("-").map(Number);
  const ultimoDiaMesSiguiente = new Date(yyyy, mm + 1, 0).getDate();
  const diaAjustado = Math.min(dd, ultimoDiaMesSiguiente);
  const finMes = new Date(yyyy, mm, diaAjustado);
  finMes.setDate(finMes.getDate() - 1);
  return formatearFechaLocal(finMes);
}

function calcularRangoFechas(filtros) {
  const { fecha, horaInicial, horaFinal, modalidad, numDias, numSemanas } =
    filtros;
  if (!fecha) return null;

  if (modalidad === "hora") {
    if (!horaInicial || !horaFinal) return null;
    const inicio = `${fecha}T${horaInicial}:00`;
    const fin = `${fecha}T${horaFinal}:00`;
    if (fin <= inicio) return null;
    return { fechaInicio: inicio, fechaFinal: fin };
  }

  let fechaFinStr = fecha;

  if (modalidad === "dias") {
    const dias = Math.max(1, Number(numDias) || 1);
    fechaFinStr = sumarDiasLocal(fecha, dias - 1);
  } else if (modalidad === "semana") {
    const semanas = Math.max(1, Number(numSemanas) || 1);
    fechaFinStr = sumarDiasLocal(fecha, semanas * 7 - 1);
  } else if (modalidad === "mes") {
    fechaFinStr = sumarUnMesLocal(fecha);
  }

  const fechaInicio = `${fecha}T00:00:00`;
  const fechaFinal = `${fechaFinStr}T23:59:59`;

  if (fechaFinal <= fechaInicio) return null;
  return { fechaInicio, fechaFinal };
}

export function BuscadorCowork() {
  const { token, usuario, login, logout, usuarioValido } = useAuth();

  const obtenerFechaHoy = () => {
    const hoy = new Date();
    const offset = hoy.getTimezoneOffset();
    const fechaLocal = new Date(hoy.getTime() - offset * 60 * 1000);
    return fechaLocal.toISOString().split("T")[0];
  };

  const obtenerHoraMasDos = () => {
    const ahora = new Date();

    // Sumamos 2 horas a la hora actual por regla de no poder hacer reservas 2 horas antes.
    ahora.setHours(ahora.getHours() + 2);

    const horas = String(ahora.getHours()).padStart(2, "0");
    const minutos = String(ahora.getMinutes()).padStart(2, "0");

    return `${horas}:${minutos}`;
  };

  const obtenerHoraMasTres = () => {
    const ahora = new Date();

    // Sumamos 3 horas para que la reserva tenga como minimo una hora respecto a la hora inicial.
    ahora.setHours(ahora.getHours() + 3);

    const horas = String(ahora.getHours()).padStart(2, "0");
    const minutos = String(ahora.getMinutes()).padStart(2, "0");

    return `${horas}:${minutos}`;
  };

  const [filtros, setFiltros] = useState({
    fecha: obtenerFechaHoy(),
    horaInicial: obtenerHoraMasDos(),
    horaFinal: obtenerHoraMasTres(),
    modalidad: "hora",
    tipo: "todos",
    conMonitor: false,
    numDias: 1,
    numSemanas: 1,
  });

  const manejarCambio = (e) => {
    const { name, type, value, checked, id } = e.target;
    setFiltros((prev) => ({
      ...prev,
      [id]: type === "checkbox" ? checked : value,
    }));
  };

  useEffect(() => {
    const consultarEspacios = async () => {
      const rango = calcularRangoFechas(filtros);
      if (!rango) return;

      try {
        const resultado = await buscarEspacio(
          rango.fechaInicio,
          rango.fechaFinal,
        );
        console.log("Rango:", rango, "Ocupados:", resultado);
      } catch (err) {
        console.error(err.message);
      }
    };

    consultarEspacios();
  }, [filtros]);

  const navigate = useNavigate();
  return (
    <form className="bg-white w-full flex flex-wrap justify-center sm:justify-start items-center gap-4 px-4 sm:gap-8 py-3 text-sm font-medium rounded">
      <div className="flex flex-col gap-1">
        <label htmlFor="modalidad" className="font-semibold text-principal">
          Modalidad
        </label>
        <select
          id="modalidad"
          value={filtros.modalidad}
          onChange={manejarCambio}
          className="border border-divisor rounded-lg px-3 py-2 text-sm w-full outline-none focus:border-corporativo"
        >
          <option value="hora">Por Horas (mismo día)</option>
          <option value="dias">Por Días (1 a 6 días)</option>
          <option value="semana">Semana Completa</option>
          <option value="mes">Mes Completo</option>
        </select>
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="fecha" className="font-semibold text-principal">
          {filtros.modalidad === "hora" ? "Fecha" : "Fecha de Inicio"}
        </label>
        <input
          id="fecha"
          type="date"
          min={obtenerFechaHoy()}
          value={filtros.fecha}
          onChange={manejarCambio}
          className="border border-divisor rounded-lg px-3 py-2 text-sm w-full outline-none focus:border-corporativo"
        />
      </div>

      {filtros.modalidad === "hora" && (
        <>
          <div className="flex flex-col gap-1">
            <label
              htmlFor="horaInicial"
              className="font-semibold text-principal"
            >
              Hora Inicial
            </label>
            <input
              id="horaInicial"
              type="time"
              value={filtros.horaInicial}
              onChange={manejarCambio}
              className="border border-divisor rounded-lg px-3 py-2 text-sm w-full outline-none focus:border-corporativo"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="horaFinal" className="font-semibold text-principal">
              Hora Final
            </label>
            <input
              id="horaFinal"
              type="time"
              min={filtros.horaInicial}
              value={filtros.horaFinal}
              onChange={manejarCambio}
              className="border border-divisor rounded-lg px-3 py-2 text-sm w-full outline-none focus:border-corporativo"
            />
          </div>
        </>
      )}

      {filtros.modalidad === "dias" && (
        <div className="flex flex-col gap-1">
          <label htmlFor="numDias" className="font-semibold text-principal">
            Duración
          </label>
          <select
            id="numDias"
            value={filtros.numDias}
            onChange={manejarCambio}
            className="border border-divisor rounded-lg px-3 py-2 text-sm w-full outline-none focus:border-corporativo"
          >
            <option value={1}>1 día</option>
            <option value={2}>2 días</option>
            <option value={3}>3 días</option>
            <option value={4}>4 días</option>
            <option value={5}>5 días</option>
            <option value={6}>6 días</option>
          </select>
        </div>
      )}

      {filtros.modalidad === "semana" && (
        <div className="flex flex-col gap-1">
          <label htmlFor="numSemanas" className="font-semibold text-principal">
            Duración
          </label>
          <select
            id="numSemanas"
            value={filtros.numSemanas}
            onChange={manejarCambio}
            className="border border-divisor rounded-lg px-3 py-2 text-sm w-full outline-none focus:border-corporativo"
          >
            <option value={1}>1 semana</option>
            <option value={2}>2 semanas</option>
            <option value={3}>3 semanas</option>
          </select>
        </div>
      )}

       <div className="flex flex-col gap-1">
        <label htmlFor="tipo" className="font-semibold text-principal">
          Tipo de Espacio
        </label>
        <select
          id="tipo"
          value={filtros.tipo}
          onChange={manejarCambio}
          className="border border-divisor rounded-lg px-3 py-2 text-sm w-full outline-none focus:border-corporativo"
        >
          <option value="todos">Todos los Tipos</option>
          <option value="PUESTO_FLEX">Mesas FLEX</option>
          <option value="CABINA_ZOOM">Cabinas Zoom</option>
          <option value="SALA_REUNIONES">Salas Reuniones</option>
        </select>
      </div>

      <label htmlFor="conMonitor" className="peer font-semibold text-principal">
        <input
          id="conMonitor"
          type="checkbox"
          checked={filtros.conMonitor}
          onChange={manejarCambio}
          className="border border-divisor rounded-lg px-3 py-2 text-sm outline-none"
        />
        Con Monitor Extra
      </label>
    </form>
  );
}
