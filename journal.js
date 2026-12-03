/* Journal pages, text, and photos are saved in this browser. */
const Journal = (() => {
  const KEY = "anniv-journal-v1";
  const $ = s => document.querySelector(s);
  const stage = $("#page"), indicator = $("#indicator");
  const prevBtn = $("#prev"), nextBtn = $("#next");
  let pages = [], i = 0, busy = false, saveTimer, toastTimer;

  function load() {
    try {
      const s = JSON.parse(localStorage.getItem(KEY));
      if (Array.isArray(s)) return s;
    } catch (_) {}
    return CONFIG.defaultPages.map(p => ({ ...p }));
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(pages)); toast("Saved 💾"); }
    catch (_) { toast("Storage is full. Try using a smaller image."); }
  }
  function saveSoon() { clearTimeout(saveTimer); saveTimer = setTimeout(save, 500); }
  function toast(msg) {
    const t = $("#toast"); t.textContent = msg; t.classList.add("show");
    clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove("show"), 1400);
  }

  function coverHTML() {
    return `
      <div class="cover">
        <div class="polaroid tilt-l" id="coverPolaroid"><div class="photo"><img id="coverImg" alt="Picture namin"></div></div>
        <div class="cover-text">
          <h2>Happy Anniversary!</h2>
          <p class="names">${CONFIG.coupleNames}</p>
          <p class="days" id="days"></p>
          <p class="msg">${CONFIG.coverMessage}</p>
          <button class="btn" id="open">Open the first page ✨</button>
        </div>
      </div>`;
  }
  function entryHTML() {
    return `
      <div class="entry">
        <div class="polaroid tilt-r" id="polaroid">
          <button type="button" class="photo" id="photoBtn" aria-label="Add or change photo">
            <img id="img" alt="">
            <span class="ph">📷<br>Click to add a photo</span>
          </button>
          <input type="file" id="file" accept="image/*" hidden>
        </div>
        <div class="writing">
          <input id="title" class="title" maxlength="60" placeholder="Page title...">
          <textarea id="text" placeholder="Write your story here..."></textarea>
          <button type="button" class="link-btn" id="del">Delete this page</button>
        </div>
      </div>`;
  }

  function showImage(imgEl, wrap, src) {
    imgEl.onerror = () => { imgEl.removeAttribute("src"); wrap.classList.remove("has-photo"); };
    imgEl.onload = () => wrap.classList.add("has-photo");
    if (src) imgEl.src = src; else wrap.classList.remove("has-photo");
  }

  function resize(file) {
    return new Promise((res, rej) => {
      const r = new FileReader();
      r.onerror = rej;
      r.onload = () => {
        const im = new Image();
        im.onerror = rej;
        im.onload = () => {
          const k = Math.min(1, 900 / Math.max(im.width, im.height));
          const c = document.createElement("canvas");
          c.width = im.width * k; c.height = im.height * k;
          c.getContext("2d").drawImage(im, 0, 0, c.width, c.height);
          res(c.toDataURL("image/jpeg", 0.8));
        };
        im.src = r.result;
      };
      r.readAsDataURL(file);
    });
  }

  function bind() {
    if (i === 0) {
      const days = Math.max(0, Math.floor((Date.now() - new Date(CONFIG.startDate)) / 864e5));
      $("#days").textContent = `${days.toLocaleString()} days together 💗`;
      showImage($("#coverImg"), $("#coverPolaroid"), CONFIG.coverPhoto);
      $("#open").onclick = () => go(1);
      return;
    }
    const p = pages[i - 1];
    const title = $("#title"), text = $("#text"), file = $("#file");
    title.value = p.title || ""; text.value = p.text || "";
    showImage($("#img"), $("#polaroid"), p.photo);
    title.oninput = () => { p.title = title.value; saveSoon(); };
    text.oninput = () => { p.text = text.value; saveSoon(); };
    $("#photoBtn").onclick = () => file.click();
    file.onchange = async () => {
      if (!file.files[0]) return;
      try { p.photo = await resize(file.files[0]); showImage($("#img"), $("#polaroid"), p.photo); save(); }
      catch (_) { toast("Could not open that image."); }
    };
    $("#del").onclick = () => {
      if (!confirm("Are you sure you want to delete this page?")) return;
      pages.splice(i - 1, 1); save(); i = Math.max(0, i - 1); render();
    };
  }

  function render(dir) {
    const last = pages.length;
    stage.className = "page" + (dir ? " in-" + dir : "");
    stage.innerHTML = i === 0 ? coverHTML() : entryHTML();
    indicator.textContent = i === 0 ? "Cover" : `Page ${i} / ${last}`;
    prevBtn.disabled = i === 0; nextBtn.disabled = i === last;
    bind();
  }

  function go(to) {
    if (busy || to < 0 || to > pages.length || to === i) return;
    busy = true;
    const dir = to > i ? "next" : "prev";
    stage.classList.add("out-" + dir);
    setTimeout(() => { i = to; render(dir); busy = false; }, 220);
  }

  prevBtn.onclick = () => go(i - 1);
  nextBtn.onclick = () => go(i + 1);
  $("#add").onclick = () => {
    pages.push({ title: "", text: "", photo: "" }); save();
    go(pages.length);
  };
  document.addEventListener("keydown", e => {
    if (e.target.matches("input, textarea")) return;
    if (e.key === "ArrowRight") go(i + 1);
    if (e.key === "ArrowLeft") go(i - 1);
  });

  return {
    open(name) {
      pages = load(); i = 0;
      $("#greeting").textContent = `Welcome, ${name}! 💕`;
      $("#journal").classList.remove("hidden");
      render();
    }
  };
})();
