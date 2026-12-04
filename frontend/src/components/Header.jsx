import { useNavigate, NavLink, Link } from "react-router-dom";
import { BotonCowork } from "./Boton";
import LogoCowork from "./Logo";
import { useAuth } from "../context/AuthContext";

export function HeaderCowork() {
  const {  usuario, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <header className="bg-superficie border-b border-divisor ">
      <div className="max-w-7xl mx-auto py-4 px-6 flex flex-col sm:flex-row justify-between items-center gap-4">
        {/*Logo */}
        <Link
          onClick={() => navigate("/")}
          className="flex items-center gap-3.5 cursor-pointer"
        >
          <LogoCowork className="w-11 h-11 sm:w-15 sm:h-15" />

          <div className="flex flex-col">
            <span className="text-2xl sm:text-3xl font-extrabold text-principal leading-tight tracking-tight">
              CoWork<span className="text-corporativo">Space</span>
            </span>
            <span className="text-xs sm:text-sm tracking-[0.25em] font-bold text-slate-500 uppercase mt-0.5">
              Calatrava
            </span>
          </div>
        </Link>

        <div className="flex flex-wrap  items-center gap-3 ">
          {usuario ? (
            <>
              <p className="shrink-0 truncate max-w-30 sm:max-w-37.5 md:max-w-50">
                {usuario.nombre} | Plan: {usuario.planCodigo}
              </p>
              <BotonCowork variante="peligro" onClick={handleLogout}>
                Salir
              </BotonCowork>
            </>
          ) : (
            <>
              {" "}
              {/*Botones de crear cuenta y login */}
              <BotonCowork
                variante="secundario"
                onClick={() => navigate("/login")}
              >
                Iniciar Sesión
              </BotonCowork>
              <BotonCowork
                variante="primario"
                onClick={() => navigate("/registro")}
              >
                Registrar
              </BotonCowork>
            </>
          )}
        </div>
      </div>
      <div className="bg-principal text-white px-6">
        <nav className="max-w-7xl mx-auto flex flex-wrap justify-center sm:justify-start items-center gap-4 sm:gap-8 py-3 text-sm font-medium">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `pb-0.5 transition-colors ${
                isActive
                  ? "text-sky-400 font-bold border-b-2 border-sky-400"
                  : "text-divisor hover:text-sky-400 hover:underline"
              }`
            }
          >
            Home
          </NavLink>

          {usuario && (
            <>
              {/*Enlace para ver los detalles de las reservas */}
              <NavLink
                to="/reservas"
                className={({ isActive }) =>
                  `pb-0.5 transition-colors ${
                    isActive
                      ? "text-sky-400 font-bold border-b-2 border-sky-400"
                      : "text-divisor hover:text-sky-400 hover:underline"
                  }`
                }
              >
                Mis Reservas
              </NavLink>
            </>
          )}

          {usuario?.rol === "ADMIN" && (
            <NavLink
              to="/dashboard"
              className={({ isActive }) =>
                `pb-0.5 transition-colors ${
                  isActive
                    ? "text-sky-400 font-bold border-b-2 border-sky-400"
                    : "text-divisor hover:text-sky-400 hover:underline"
                }`
              }
            >
              Panel Administrador
            </NavLink>
          )}
        </nav>
      </div>
    </header>
  );
}
