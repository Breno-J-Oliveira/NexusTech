export const introSessionKey = "nexustech-film-v3";

// Executado no HTML inicial, para a marca não aparecer antes do primeiro quadro.
export const introBootScript = `
try {
  var requested = new URLSearchParams(location.search).has("abertura");
  var seen = sessionStorage.getItem("${introSessionKey}");
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches && (requested || (!seen && !location.hash))) {
    document.documentElement.setAttribute("data-intro-pending", "");
    setTimeout(function () { document.documentElement.removeAttribute("data-intro-pending"); }, 1400);
  }
} catch (_) {}
`;
