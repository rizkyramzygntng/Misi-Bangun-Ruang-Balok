/* Tutor AI Balok — frontend chat, API key tetap di server */
(function () {
  const $ = (id) => document.getElementById(id);
  const panel = $("aiTutorPanel");
  const toggle = $("aiTutorToggle");
  const close = $("aiTutorClose");
  const form = $("aiTutorForm");
  const input = $("aiTutorInput");
  const messagesEl = $("aiTutorMessages");
  if (!panel || !form) return;

  const history = [];
  let busy = false;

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

  toggle.addEventListener("click", () => {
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
