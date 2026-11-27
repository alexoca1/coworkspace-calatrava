import { Routes, Route } from "react-router-dom";
import { Layout } from "./components/Layout";
import { HomeCowork } from "./pages/Home";
import { NotFoundPage } from "./pages/NotFoundPage";
import { LoginCowork } from "./pages/Acceso";
import { RegistroCowork } from "./pages/Registro";
import { ReservasCowork } from "./pages/Reservas";
import { DashboardCowork } from "./pages/Dashboard";


export default function App() {
  return (
    
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomeCowork />} />
          <Route path="reservas" element={<ReservasCowork />} />
          <Route path="dashboard" element={<DashboardCowork />} />
          <Route path="login" element={<LoginCowork />} />
          <Route path="registro" element={<RegistroCowork />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    
  );
}
