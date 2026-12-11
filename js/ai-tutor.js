/* Tutor AI Balok — frontend chat + tombol yang bisa digeser. API key tetap di server. */
(function () {
  const $ = (id) => document.getElementById(id);
  const wrap = $("aiTutor");
  const panel = $("aiTutorPanel");
  const toggle = $("aiTutorToggle");
  const close = $("aiTutorClose");
  const form = $("aiTutorForm");
  const input = $("aiTutorInput");
  const messagesEl = $("aiTutorMessages");
  if (!wrap || !panel || !toggle || !form) return;

  const history = [];
  let busy = false;
  const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
  const isSmall = () => window.innerWidth <= 600;

  function addMessage(role, content, typing = false) {
    const row = document.createElement("div");
    row.className = "ai-msg ai-msg--" + (role === "user" ? "user" : "bot");
    const bubble = document.createElement("div");
    bubble.className = "ai-msg__bubble" + (typing ? " is-typing" : "");
    bubble.textContent = content;
    row.appendChild(bubble);
    messagesEl.appendChild(row);
    messagesEl.scrollTop = messagesEl.scrollHeight;
    return row;
  }

  function setBusy(value) {
    busy = value;
    $("aiTutorSend").disabled = value;
    input.disabled = value;
    $("aiTutorSend").innerHTML = value
      ? '<i class="fa-solid fa-circle-notch fa-spin"></i>'
      : '<i class="fa-solid fa-paper-plane"></i>';
  }

  async function sendMessage(raw) {
    const message = String(raw || "").trim();
    if (!message || busy) return;
    input.value = "";
    input.style.height = "auto";
    addMessage("user", message);
    history.push({ role: "user", content: message });
    const typing = addMessage("assistant", "Sedang menyusun penjelasan...", true);
    setBusy(true);
    try {
      const apiUrl = (window.TUTOR_API_URL || "").trim() || "/.netlify/functions/tutor";
      const response = await fetch(apiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: $("aiTutorModel")?.value || "openai/gpt-oss-120b",
          messages: history.slice(-12)
        })
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.error || "Tutor AI belum bisa menjawab. Coba lagi sebentar.");
      const answer = data.reply || "Maaf, aku belum mendapatkan jawaban. Coba kirim ulang pertanyaanmu.";
      typing.querySelector(".ai-msg__bubble").textContent = answer;
      typing.querySelector(".ai-msg__bubble").classList.remove("is-typing");
      history.push({ role: "assistant", content: answer });
    } catch (err) {
      typing.querySelector(".ai-msg__bubble").textContent = err.message || "Koneksi bermasalah. Coba lagi.";
      typing.querySelector(".ai-msg__bubble").classList.remove("is-typing");
      history.pop();
    } finally {
      setBusy(false);
      input.focus();
      messagesEl.scrollTop = messagesEl.scrollHeight;
    }
  }

  /* ----- Panel menyesuaikan posisi tombol ----- */
  function placePanel() {
    wrap.classList.remove("ai-tutor--below", "ai-tutor--left");
    if (isSmall()) return;
    const r = wrap.getBoundingClientRect();
    if (r.top < 620) wrap.classList.add("ai-tutor--below"); // tombol dekat atas: panel ke bawah
    if (r.right < 400) wrap.classList.add("ai-tutor--left"); // tombol dekat kiri: panel rata kiri
  }

  /* ----- Tombol bisa digeser ----- */
  let drag = null;
  let moved = false;

  toggle.addEventListener("pointerdown", (e) => {
    if (e.button > 0) return;
    const r = wrap.getBoundingClientRect();
    drag = { id: e.pointerId, x: e.clientX, y: e.clientY, left: r.left, top: r.top };
    moved = false;
    // tangkap pointer agar gerakan jari/mouse tetap terbaca walau keluar dari tombol (penting di HP)
    try { toggle.setPointerCapture(e.pointerId); } catch (_) {}
  });

  window.addEventListener("pointermove", (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const dx = e.clientX - drag.x;
    const dy = e.clientY - drag.y;
    if (!moved && Math.hypot(dx, dy) < 6) return; // anggap klik biasa jika gerakannya kecil
    if (!moved) {
      moved = true;
      wrap.classList.add("is-dragging");
    }
    const w = wrap.offsetWidth;
    const h = wrap.offsetHeight;
    wrap.style.left = clamp(drag.left + dx, 6, window.innerWidth - w - 6) + "px";
    wrap.style.top = clamp(drag.top + dy, 6, window.innerHeight - h - 6) + "px";
    wrap.style.right = "auto";
    wrap.style.bottom = "auto";
    placePanel();
  });

  function endDrag(e) {
    if (!drag || (e && e.pointerId !== drag.id)) return;
    drag = null;
    wrap.classList.remove("is-dragging");
    placePanel();
  }
  window.addEventListener("pointerup", endDrag);
  window.addEventListener("pointercancel", endDrag);

  // Jika layar diubah ukurannya, tombol dijaga tetap di dalam layar
  window.addEventListener("resize", () => {
    if (!wrap.style.left) return;
    const w = wrap.offsetWidth;
    const h = wrap.offsetHeight;
    wrap.style.left = clamp(parseFloat(wrap.style.left), 6, window.innerWidth - w - 6) + "px";
    wrap.style.top = clamp(parseFloat(wrap.style.top), 6, window.innerHeight - h - 6) + "px";
    placePanel();
  });

  toggle.addEventListener("click", () => {
    if (moved) { // setelah digeser, jangan langsung membuka panel
      moved = false;
      return;
    }
    panel.classList.toggle("hidden");
    if (!panel.classList.contains("hidden")) input.focus();
  });

  close.addEventListener("click", () => panel.classList.add("hidden"));

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    sendMessage(input.value);
  });
  input.addEventListener("input", () => {
    input.style.height = "auto";
    input.style.height = Math.min(input.scrollHeight, 100) + "px";
  });
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      form.requestSubmit();
    }
  });
  document.querySelectorAll("[data-ai-prompt]").forEach((button) => {
    button.addEventListener("click", () => {
      panel.classList.remove("hidden");
      sendMessage(button.dataset.aiPrompt);
    });
  });
})();
