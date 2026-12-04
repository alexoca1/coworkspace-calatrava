import BotonCowork from "../components/Boton";
import { useAuth } from "../context/AuthContext";
import { Link } from "react-router-dom";
import { BuscadorCowork } from "../components/Buscador";

export function HomeCowork() {
  const { usuario, usuarioValido } = useAuth();
  console.log("usuario es: ", usuario, "es autenticado: ", usuarioValido);

  return (
    <div className="flex flex-col flex-wrap justify-between items-center ">
      <BuscadorCowork />
      <div>
        <h1 className="text-2xl font-bold text-principal">
          CoWorkSpace Calatrava
        </h1>
        <p className="text-slate-600 mt-2">Catálogo y plano interactivo</p>
      </div>

      <div>
        {usuario ? (
          <div className="flex  items-center gap-4">
            {/* Elemento que muestra el nombre del usuario autenticado */}
            usuario: <strong> {usuario.nombre}</strong>
          </div>
        ) : (
          <p>No has iniciado sesión</p>
        )}
      </div>
    </div>
  );
}
