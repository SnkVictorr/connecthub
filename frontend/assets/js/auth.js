export function salvarAccessToken(token) {
  localStorage.setItem("accessToken", token);
}

export function obterAccessToken() {
  return localStorage.getItem("accessToken");
}

export function removerAccessToken() {
  localStorage.removeItem("accessToken");
}