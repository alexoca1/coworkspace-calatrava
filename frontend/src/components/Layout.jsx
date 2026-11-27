import { FooterCowork } from "./Footer";
import { HeaderCowork } from "./Header";

import { Outlet } from "react-router-dom";

export function Layout() {
  return (
    <div className="min-h-screen bg-fondo flex flex-col justify-between">
      <HeaderCowork />
      <main className="p-8 text-center flex-1">
        <Outlet />
      </main>

      {/* Footer */}
      <FooterCowork />
    </div>
  );
}
