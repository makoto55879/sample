(async function () {
  const fileList = document.getElementById("fileList");
  const reader = document.getElementById("reader");
  const nav = document.querySelector(".file-nav");
  const docTitle = document.getElementById("docTitle");
  const docBody = document.getElementById("docBody");
  const backBtn = document.getElementById("backBtn");
  const metaLine = document.getElementById("metaLine");
  const workspaceTitle = document.getElementById("workspaceTitle");
  const linkRepo = document.getElementById("linkRepo");
  const linkPr = document.getElementById("linkPr");

  let manifest;

  try {
    const res = await fetch("./content/manifest.json", { cache: "no-store" });
    if (!res.ok) throw new Error("manifest missing — run scripts/sync-content.mjs");
    manifest = await res.json();
  } catch (err) {
    metaLine.textContent = String(err.message || err);
    return;
  }

  workspaceTitle.textContent = manifest.workspace || "workspace";
  metaLine.textContent = `${manifest.branch || "branch?"} · ${manifest.files.length} files · ${manifest.note || ""}`;
  if (manifest.repoUrl) linkRepo.href = manifest.repoUrl;
  if (manifest.prUrl) linkPr.href = manifest.prUrl;

  fileList.innerHTML = "";
  for (const file of manifest.files) {
    const li = document.createElement("li");
    const btn = document.createElement("button");
    btn.type = "button";
    btn.innerHTML = `<strong>${escapeHtml(file.title)}</strong><span class="path">${escapeHtml(file.path)}</span>`;
    btn.addEventListener("click", () => openFile(file.path, file.title));
    li.appendChild(btn);
    fileList.appendChild(li);
  }

  backBtn.addEventListener("click", () => {
    reader.hidden = true;
    nav.hidden = false;
    history.replaceState({}, "", location.pathname);
  });

  const initial = new URLSearchParams(location.search).get("f");
  if (initial) {
    const hit = manifest.files.find((f) => f.path === initial);
    if (hit) openFile(hit.path, hit.title);
  }

  async function openFile(path, title) {
    const res = await fetch("./content/" + path.split("/").map(encodeURIComponent).join("/"), {
      cache: "no-store",
    });
    if (!res.ok) {
      docTitle.textContent = title;
      docBody.textContent = "Failed to load " + path;
    } else {
      const text = await res.text();
      docTitle.textContent = title;
      docBody.innerHTML = window.renderMarkdown(text);
    }
    nav.hidden = true;
    reader.hidden = false;
    const url = new URL(location.href);
    url.searchParams.set("f", path);
    history.replaceState({}, "", url);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }
})();
