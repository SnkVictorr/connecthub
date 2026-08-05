import { logout } from "./logout.js";
import { removerAccessToken, salvarAccessToken } from "./auth.js";
export async function apiFetch(url, options = {}) {
  const BaseUrl = `http://localhost:8080`;
  let response = await fetch(BaseUrl + url, {
    ...options,
    credentials: "include",
  });
  console.log("Resposta da requisição:", response);
  console.log("BaseUrl da requisição:", BaseUrl);

  if (response.status === 401) {
    console.log("Token expirado. Tentando atualizar o token...");
    const refresh = await fetch(`${BaseUrl}/auth/refresh`, {
      method: "POST",
      credentials: "include",
    });
    console.log("Resposta da requisição de refresh:", refresh);
    if (refresh.ok) {
      const data = await refresh.json();
      const headers = { ...options.headers };

      if (data.accessToken) {
        headers["Authorization"] = `Bearer ${data.accessToken}`;
        headers["Content-Type"] = "application/json";
      }
      salvarAccessToken(data.accessToken, data.usuarioId);

      response = await fetch(`${BaseUrl}${url}`, {
        ...options,
        credentials: "include",
        headers,
      });
      console.log("Resposta final da requisição:", response);
    } else {
      console.log("Falha ao atualizar o token. Redirecionando para login...");
      removerAccessToken();
      // window.location.href = "/frontend/index.html";
    }
  }

  return response;
}
