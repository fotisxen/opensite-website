/* Fairytale · απλό διαχειριστικό: βίντεο (κοινό για site και διαχείριση) */
const EZ = (() => {
  const DB = "ft-easy";
  const open = () => new Promise((res, rej) => { const r = indexedDB.open(DB, 1); r.onupgradeneeded = () => r.result.createObjectStore("vids", {keyPath: "id"}); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
  const tx = async (mode, fn) => { const d = await open(); return new Promise((res, rej) => { const t = d.transaction("vids", mode), s = t.objectStore("vids"), out = fn(s); t.oncomplete = () => res(out && out.result !== undefined ? out.result : out); t.onerror = () => rej(t.error); }); };
  const all = async () => { try { const d = await open(); return await new Promise(res => { const r = d.transaction("vids").objectStore("vids").getAll(); r.onsuccess = () => res((r.result || []).sort((a, b) => b.at - a.at)); r.onerror = () => res([]); }); } catch (e) { return []; } };
  const put = v => tx("readwrite", s => s.put(v));
  const del = id => tx("readwrite", s => s.delete(id));
  /* από link σε embed */
  const parse = u => {
    u = (u || "").trim(); let m;
    if ((m = u.match(/tiktok\.com\/.*\/video\/(\d+)/)) || (m = u.match(/tiktok\.com\/(?:embed\/v2|v)\/(\d+)/))) return {src: "tiktok", vid: m[1], url: u};
    if (/(vm|vt)\.tiktok\.com\/|tiktok\.com\/t\//.test(u)) return {src: "tiktok", vid: "", url: u};
    if ((m = u.match(/instagram\.com\/(?:[^\/]+\/)?(?:reel|reels|p|tv)\/([\w-]+)/))) return {src: "instagram", vid: m[1], url: u};
    if ((m = u.match(/(?:youtube\.com\/(?:shorts\/|watch\?v=)|youtu\.be\/)([\w-]{6,})/))) return {src: "youtube", vid: m[1], url: u};
    return null;
  };
  const embed = v => v.src === "tiktok" ? `https://www.tiktok.com/embed/v2/${v.vid}` : v.src === "instagram" ? `https://www.instagram.com/reel/${v.vid}/embed/` : v.src === "youtube" ? `https://www.youtube.com/embed/${v.vid}` : "";
  /* τα σύντομα links του TikTok (vm.tiktok.com) τα λύνει το oEmbed */
  const resolve = async v => {
    if (v.src !== "tiktok" || v.vid) return v;
    try { const j = await (await fetch("https://www.tiktok.com/oembed?url=" + encodeURIComponent(v.url))).json(); const m = (j.html || "").match(/data-video-id="(\d+)"/); if (m) v.vid = m[1]; if (j.thumbnail_url) v.thumb = j.thumbnail_url; } catch (e) {}
    return v;
  };
  return {all, put, del, parse, embed, resolve};
})();

/* ---------- στο site ---------- */
(async () => {
  if (document.body.dataset.page === "easy") return;
  const list = await EZ.all(); if (!list.length) return;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;"}[c]));
  const custom = JSON.parse(localStorage.getItem("ft-custom") || "[]"), base = (typeof S !== "undefined" ? S.BASE : []), P = [...custom, ...base];
  const name = id => (P.find(p => p.id === id) || {}).n;
  const media = v => {
    if (v.src === "file" && v.blob) return `<video src="${URL.createObjectURL(v.blob)}" playsinline muted loop controls preload="metadata"></video>`;
    const e = EZ.embed(v); if (e && v.vid) return `<iframe src="${e}" loading="lazy" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen title="${esc(v.t || "Βίντεο")}"></iframe>`;
    return `<a class="ezL" href="${esc(v.url)}" target="_blank" rel="noopener">${v.thumb ? `<img src="${esc(v.thumb)}" alt="">` : ""}<span>▶ Δες το βίντεο</span></a>`;
  };
  const card = v => `<figure class="ezV">${media(v)}<figcaption>${v.t ? `<b>${esc(v.t)}</b>` : ""}${(v.items || []).filter(name).map(id => `<a href="product.html?id=${id}">${esc(name(id))} →</a>`).join("")}</figcaption></figure>`;
  const css = document.createElement("style");
  css.textContent = `.ezS{padding:60px 0 10px}.ezG{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:18px;margin-top:22px}
  .ezV{margin:0;background:var(--card,#f6e4e6);border-radius:14px;overflow:hidden}.ezV video,.ezV iframe,.ezL{display:block;width:100%;aspect-ratio:9/16;border:0;background:#000;object-fit:cover}
  .ezL{position:relative;display:grid;place-items:center;color:#fff;font-weight:600}.ezL img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.75}.ezL span{position:relative}
  .ezV figcaption{padding:12px 14px;display:grid;gap:6px;font-size:14px}.ezV figcaption a{color:var(--rose,#b3182f);font-weight:600}
  #gal .ezV{grid-column:1/-1;max-width:420px}`;
  document.head.appendChild(css);
  const pid = new URLSearchParams(location.search).get("id");
  if (document.body.dataset.page === "product" && pid) {
    const mine = list.filter(v => (v.items || []).includes(pid)); if (!mine.length) return;
    const put = () => { const g = document.getElementById("gal"); if (!g || g.querySelector(".ezV")) return; g.insertAdjacentHTML("beforeend", mine.map(card).join("")); };
    put(); setTimeout(put, 600); return;
  }
  const anchor = document.getElementById("reels"); if (!anchor) return;
  const sec = anchor.closest("section");
  sec.insertAdjacentHTML("beforebegin", `<section class="sec ezS"><div class="wrap"><div class="sh"><div><p class="up" style="color:var(--mute)">Νέα βίντεο</p><h2 class="h2" style="margin-top:10px">Τα βίντεό μας</h2></div><p>Πάτα στο ρούχο κάτω από κάθε βίντεο για να το πάρεις.</p></div><div class="ezG">${list.map(card).join("")}</div></div></section>`);
})();
