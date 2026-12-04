import LogoCowork from "../components/Logo";
import BotonCowork from "../components/Boton";
import { registrarUsuario } from "../services/api";
import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";

export function RegistroCowork() {
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [planCodigo, setPlanCodigo] = useState("FREE");
  const [error, setError] = useState(null);
  const [cargando, setCargando] = useState(false);

  const navigate = useNavigate();

  const manejarRegistro = async (e) => {
    e.preventDefault();
    if (
      !nombre.trim() ||
      !email.trim() ||
      !password.trim() ||
      !planCodigo.trim()
    ) {
      alert("Por favor, rellena todos los campos para registrarte");
      setError("Todos los campos son requeridos");
      return;
    }
    if (password !== confirmPassword) {
      alert("Las contraseñas no coinciden");
      setError("Las contraseñas no coinciden");
      return;
    }

    if (password.length < 6) {
      alert("La contraseña debe tener al menos 6 caracteres");
      setError("La contraseña debe tener al menos 6 caracteres");
      return;
    }

    // Validación en Backend
    try {
      setCargando(true);

      await registrarUsuario(nombre, email, password, planCodigo);

      alert("¡Cuenta creada con éxito! Inicia sesión para continuar.");
      navigate("/login");
    } catch (err) {
      setError(err.message);
      alert(err.message);
    } finally {
      setCargando(false);
    }

   
    console.log("Creando cuenta con:", { nombre, email, password, planCodigo });
    setNombre("");
    setEmail("");
    setPassword("");
    setPlanCodigo("");
  };

  return (
    <div className="flex items-center justify-center py-4 px-4">
      <div className="w-full max-w-md px-8 py-6 text-left bg-superficie border border-divisor rounded-xl shadow-lg">
        <div className="flex flex-col items-center justify-center gap-2 mb-6">
          <LogoCowork className="w-15 h-15" />
          <h2 className="text-xl font-bold text-principal">
            Acceso a CoWorkSpace
          </h2>

          {/* Pestañas */}
          <div className="w-full grid grid-cols-2 border-b border-divisor mt-2 text-sm font-semibold">
            <NavLink
              to="/login"
              className={({ isActive }) =>
                `py-2 cursor-pointer transition-colors ${
                  isActive
                    ? "text-corporativo border-b-2 border-corporativo"
                    : "text-slate-500 hover:text-principal"
                }`
              }
            >
              Iniciar Sesión
            </NavLink>

            <NavLink
              to="/registro"
              className={({ isActive }) =>
                `py-2 cursor-pointer transition-colors ${
                  isActive
                    ? "text-corporativo border-b-2 border-corporativo"
                    : "text-slate-500 hover:text-principal"
                }`
              }
            >
              Crear Cuenta
            </NavLink>
          </div>
        </div>

        <form onSubmit={manejarRegistro} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="font-semibold text-xs text-principal">
              Nombre Completo:
            </label>
            <input
              type="text"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              className="border border-divisor rounded-lg px-3 py-2 text-sm w-full outline-none focus:border-corporativo"
              placeholder="juan Peréz"
            />

            <label className="font-semibold text-xs text-principal">
              Correo Electrónico:
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="border border-divisor rounded-lg px-3 py-2 text-sm w-full outline-none focus:border-corporativo"
              placeholder="juan.perez@cowork.com"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="font-semibold text-xs text-principal">
              Contraseña:
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="border border-divisor rounded-lg px-3 py-2 text-sm w-full outline-none focus:border-corporativo"
              placeholder="••••••••"
            />

            <label className="font-semibold text-xs text-principal">
              Repetir Contraseña:
            </label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="border border-divisor rounded-lg px-3 py-2 text-sm w-full outline-none focus:border-corporativo"
              placeholder="••••••••"
            />

            <label className="font-semibold text-xs text-principal">
              Membresía Inicial:
            </label>
            <select
              type="text"
              value={planCodigo}
              onChange={(e) => setPlanCodigo(e.target.value)}
              className="border border-divisor rounded-lg px-3 py-2 text-sm w-full outline-none focus:border-corporativo"
            >
              <option value="FREE">Plan Nómada (FREE - 0€/mes)</option>
              <option value="FLEX">Plan Coworker FLEX( 90€/mes - 20% Dto)</option>
              <option value="PRO">Plan Empresa/PRO(200€/mes)</option>
            </select>
          </div>

          <BotonCowork
            type="submit"
            variante="primario"
            className="w-full mt-2 py-2.5"
          >
            Completar Registro
          </BotonCowork>
        </form>
         {error && (<p className="text-ocupado m-2">{error}</p>)}
      </div>
    </div>
  );
}

export default RegistroCowork;
