import LogoCowork from "../components/Logo";
import BotonCowork from "../components/Boton";
import { useState } from "react";
import { useNavigate, NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export function LoginCowork() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useAuth();
  const [error, setError] = useState(null);
  const [cargando, setCargando] = useState(false);

  const navigate = useNavigate();

  const manejarLogin = async (e) => {
    e.preventDefault();
    setError(null);

    if (!email.trim() || !password.trim()) {
      setError("Por favor, rellena ambos campos");
      return;
    }

    // Validación en Backend
    try {
      setCargando(true);

      await login(email, password);

      setEmail("");
      setPassword("");

      alert("¡Bienvenido a CoWorkSpace!");
      navigate("/", { replace: true });
    } catch (err) {
      setError("Email o contraseña incorrectos");
      alert(err.message);
    } finally {
      setCargando(false);
    }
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

        <form onSubmit={manejarLogin} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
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
          </div>

          <BotonCowork
            type="submit"
            variante="primario"
            className="w-full mt-2 py-2.5"
          >
            Entrar a mi Cuenta
          </BotonCowork>
        </form>
              {error && (<p className="text-ocupado m-2">{error}</p>)}
        <div className="bg-green-100 border border-green-300 rounded-lg p-3 mt-5">
          <p className="text-green-800 text-xs leading-relaxed">
            <span className="font-semibold">🔒 Seguridad:</span> Autenticación
            sin localStorage. El backend emite una Cookie HttpOnly segura con
            validez de 24 horas.
          </p>
        </div>
      </div>
    </div>
  );
}
