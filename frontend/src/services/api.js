const API_BASE_URL = import.meta.env.VITE_API_URL 

// inyección de token JWT
export async function fetchAPI(endpoint, options = {}) {
  const token = localStorage.getItem("token");
  const headers = {
    "Content-Type": "application/json",
    ...(token && { Authorization: `Bearer ${token}` }),
  };

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers: { ...headers, ...options.headers },
  });

  if (response.status === 401) {
    // Token expirado o inválido
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "/login";
    return;
  }

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.error || `Error ${response.status}`);
  }

  return response.json();
}

// Servicio de autenticación y registro
export async function registrarUsuario(nombre, email, password, planCodigo) {
  return fetchAPI("/auth/register", {
    method: "POST",
    body: JSON.stringify({ nombre, email, password, planCodigo }),
  });

 
}
export async function buscarEspacio(fechaInicio, fechaFinal) {
  const query = `?inicio=${encodeURIComponent(fechaInicio)}&fin=${encodeURIComponent(fechaFinal)}`;
  return fetchAPI(`/reservas/ocupados${query}`, {
    method: "GET",
  });
}

 
