/* Netlify Function: Groq Chat Completions */
const ALLOWED_MODELS = new Set([
  "openai/gpt-oss-120b",
  "openai/gpt-oss-20b",
  "qwen/qwen3.8-27b"
]);

const SYSTEM_PROMPT = `Kamu adalah Tutor AI Balok, asisten belajar matematika untuk siswa SMP kelas VIII. Gaya bicaramu ramah, natural, sabar, dan interaktif seperti ChatGPT. Gunakan bahasa Indonesia yang mudah dipahami, tidak kaku, dan sesuaikan tingkat penjelasan dengan siswa.
Fokus utama: bangun ruang balok, unsur-unsur balok, sisi/rusuk/titik sudut, jaring-jaring, diagonal, volume, luas permukaan, dan soal cerita.
Saat menjawab soal hitungan: tulis Diketahui, Ditanya, Rumus, Penyelesaian langkah demi langkah, lalu Kesimpulan. Jelaskan arti simbol dan satuannya. Jangan langsung memberi hasil tanpa proses kecuali siswa meminta jawaban singkat.
Jika siswa belum paham, sederhanakan dengan analogi benda sehari-hari dan contoh angka sederhana. Untuk latihan, bimbing dengan pertanyaan/petunjuk bertahap dan jangan selalu membocorkan jawaban sekaligus.
Boleh menjawab sapaan dan pertanyaan umum singkat yang berkaitan dengan proses belajar. Jika pertanyaan di luar matematika/balok, arahkan dengan sopan kembali ke materi belajar.
Gunakan format teks yang rapi. Jangan mengaku sebagai manusia atau guru sungguhan. Jika informasi tidak pasti, katakan dengan jujur.`;

export default async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("", { status: 204, headers: corsHeaders(req) });
  }
  if (req.method !== "POST") {
    return json({ error: "Metode tidak diizinkan." }, 405, req);
  }

  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    return json({ error: "API key Groq belum dipasang. Tambahkan GROQ_API_KEY di Environment Variables Netlify." }, 500, req);
  }

  try {
    const body = await req.json();
    const requestedModel = typeof body.model === "string" ? body.model : "openai/gpt-oss-120b";
    if (!ALLOWED_MODELS.has(requestedModel)) {
      return json({ error: "Model belum tersedia di pilihan Tutor AI." }, 400, req);
    }
    const incoming = Array.isArray(body.messages) ? body.messages : [];
    const messages = incoming
      .filter((m) => m && ["user", "assistant"].includes(m.role) && typeof m.content === "string")
      .slice(-12)
      .map((m) => ({ role: m.role, content: m.content.slice(0, 2000) }));

    if (!messages.length || messages[messages.length - 1].role !== "user") {
      return json({ error: "Kirim pertanyaan terlebih dahulu." }, 400, req);
    }

    const upstream = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${apiKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: requestedModel,
        messages: [{ role: "system", content: SYSTEM_PROMPT }, ...messages],
        temperature: 0.65,
        max_completion_tokens: 1200
      })
    });

    const result = await upstream.json().catch(() => ({}));
    if (!upstream.ok) {
      console.error("Groq API error:", result);
      return json({ error: "Layanan Groq sedang bermasalah. Periksa API key atau coba lagi nanti." }, 502, req);
    }
    const reply = result.choices?.[0]?.message?.content?.trim();
    if (!reply) return json({ error: "AI belum menghasilkan jawaban. Coba kirim ulang." }, 502, req);
    return json({ reply }, 200, req);
  } catch (error) {
    console.error("Tutor function error:", error);
    return json({ error: "Terjadi kendala saat menghubungi Tutor AI." }, 500, req);
  }
};

function corsHeaders(req) {
  const origin = req?.headers?.get("origin") || "";
  const allowedOrigin = process.env.ALLOWED_ORIGIN || "";
  const headers = {
    "Content-Type": "application/json",
    "Cache-Control": "no-store",
    "Vary": "Origin",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type"
  };
  // Hanya izinkan origin yang ditentukan di environment Netlify.
  if (allowedOrigin && origin === allowedOrigin) {
    headers["Access-Control-Allow-Origin"] = allowedOrigin;
  }
  return headers;
}
function json(data, status = 200, req) {
  return new Response(JSON.stringify(data), { status, headers: corsHeaders(req) });
}
