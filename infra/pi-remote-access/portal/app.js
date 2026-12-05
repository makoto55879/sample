(function () {
  const cfg = window.AI_EAR_PORTAL || {};
  const links = cfg.links || {};

  const brand = document.getElementById("brand");
  const hostHint = document.getElementById("hostHint");
  const linkFiles = document.getElementById("linkFiles");
  const linkApi = document.getElementById("linkApi");
  const lanSsh = document.getElementById("lanSsh");
  const notes = document.getElementById("notes");

  if (brand && cfg.title) brand.textContent = cfg.title;
  if (hostHint && cfg.hostHint) hostHint.textContent = cfg.hostHint;

  if (linkFiles) {
    linkFiles.href = links.files || "#";
  }
  if (linkApi) {
    linkApi.href = links.apiPing || "#";
  }
  if (lanSsh && cfg.lanSsh) lanSsh.textContent = cfg.lanSsh;

  if (notes && Array.isArray(cfg.notes)) {
    notes.innerHTML = "";
    cfg.notes.forEach(function (text) {
      const li = document.createElement("li");
      li.textContent = text;
      notes.appendChild(li);
    });
  }

  // Local demo convenience: if opened on localhost, rewrite file link to :8089
  if (location.hostname === "127.0.0.1" || location.hostname === "localhost") {
    if (linkFiles) linkFiles.href = "http://127.0.0.1:8089";
  }
})();
