import { createServer } from "node:http";
import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(fileURLToPath(import.meta.url));
const audioCache = path.join(root, ".audio-cache");
const submissionsFile = path.join(root, "submissions.json");
const port = Number(process.env.PORT || 4173);
const host = process.env.HOST || "127.0.0.1";
const mimeTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".pdf": "application/pdf",
  ".json": "application/json; charset=utf-8"
};

function sendJson(response, status, value) {
  response.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff"
  });
  response.end(JSON.stringify(value));
}

function sendAudio(response, audio) {
  response.writeHead(200, {
    "Content-Type": "audio/mpeg",
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff"
  });
  response.end(audio);
}

async function readJson(request) {
  const chunks = [];
  let size = 0;
  for await (const chunk of request) {
    size += chunk.length;
    if (size > 12_000) throw new Error("Request body terlalu besar.");
    chunks.push(chunk);
  }
  return JSON.parse(Buffer.concat(chunks).toString("utf8"));
}

async function serveAudio(request, response) {
  if (request.method !== "POST") {
    response.setHeader("Allow", "POST");
    return sendJson(response, 405, { error: "Metode tidak diizinkan." });
  }
  let payload;
  try {
    payload = await readJson(request);
  } catch (error) {
    return sendJson(response, 400, { error: error.message === "Request body terlalu besar." ? error.message : "Format permintaan audio tidak valid." });
  }
  if (typeof payload.text !== "string" || payload.text.trim().length === 0 || payload.text.length > 2500) {
    return sendJson(response, 400, { error: "Narasi harus berisi 1 sampai 2.500 karakter." });
  }
  const apiKey = process.env.ELEVENLABS_API_KEY;
  const voiceId = process.env.ELEVENLABS_VOICE_ID;
  if (!apiKey || !voiceId) {
    return sendJson(response, 503, { error: "ElevenLabs belum dikonfigurasi. Tetapkan ELEVENLABS_API_KEY dan ELEVENLABS_VOICE_ID di lingkungan server." });
  }
  const text = payload.text.trim();
  const cacheKey = createHash("sha256").update(`eleven_multilingual_v2|${voiceId}|${text}`).digest("hex");
  const cachePath = path.join(audioCache, `${cacheKey}.mp3`);
  try {
    const cached = await readFile(cachePath);
    return sendAudio(response, cached);
  } catch (error) {
    if (error.code !== "ENOENT") {
      console.error("Gagal membaca cache audio:", error);
      return sendJson(response, 500, { error: "Cache audio tidak dapat dibaca." });
    }
  }

  let upstream;
  try {
    upstream = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${encodeURIComponent(voiceId)}?output_format=mp3_44100_128`, {
      method: "POST",
      headers: {
        "xi-api-key": apiKey,
        "Content-Type": "application/json",
        "Accept": "audio/mpeg"
      },
      body: JSON.stringify({
        text: payload.text.trim(),
        model_id: "eleven_multilingual_v2",
        voice_settings: { stability: 0.48, similarity_boost: 0.78, style: 0.35, use_speaker_boost: true }
      })
    });
  } catch {
    return sendJson(response, 502, { error: "Layanan ElevenLabs tidak dapat dihubungi." });
  }
  if (!upstream.ok) {
    const detail = await upstream.text();
    console.error(`ElevenLabs merespons ${upstream.status}: ${detail.slice(0, 500)}`);
    return sendJson(response, 502, { error: `ElevenLabs gagal membuat audio (HTTP ${upstream.status}). Periksa konfigurasi server.` });
  }
  const audio = Buffer.from(await upstream.arrayBuffer());
  try {
    await mkdir(audioCache, { recursive: true });
    await writeFile(cachePath, audio, { flag: "wx" });
  } catch (error) {
    if (error.code !== "EEXIST") console.error("Gagal menyimpan cache MP3:", error);
  }
  return sendAudio(response, audio);
}

const submissionAnswerKey = [
  { answer: "B", explanation: "Simbol bentuk rumah di sisi atas papan menandakan posisi awal atau lokasi Rumah." },
  { answer: "A", explanation: "Urutan simbol Rumah, Universitas, Supermarket, Taman, lalu Pasar sesuai rute yang ditelusuri." },
  { answer: "C", explanation: "Total garis adalah 12 + 4 = 16 garis." },
  { answer: "C", explanation: "Jarak tempuh adalah 16 garis × 5 meter = 80 meter." },
  { answer: "B", explanation: "Perpindahan dihitung dengan teorema Pythagoras: √(15² + 20²) = 25 meter." },
  { answer: "B", explanation: "Jarak kedua jalur berbeda, tetapi titik awal dan akhir yang sama menghasilkan perpindahan sama 15 meter." },
  { answer: "C", explanation: "Waktu = jarak ÷ kelajuan = 30 m ÷ 0,6 m/s = 50 detik." },
  { answer: "A", explanation: "Kelajuan Rumah Sakit–Sekolah = 25 ÷ 25 = 1 m/s; Sekolah–Stasiun = 30 ÷ 50 = 0,6 m/s." },
  { answer: "A", explanation: "Rute langsung 35 meter lebih pendek daripada rute memutar 105 meter, sehingga waktunya lebih singkat." },
  { answer: "A", explanation: "Saat kembali ke titik awal, perpindahan adalah nol, sedangkan jarak tempuh tetap dihitung dari panjang lintasan." }
];
let submissionWriteQueue = Promise.resolve();

async function readSubmissions() {
  let submissions;
  try {
    submissions = JSON.parse(await readFile(submissionsFile, "utf8"));
  } catch (error) {
    if (error.code === "ENOENT") return [];
    throw error;
  }
  if (!Array.isArray(submissions)) throw new Error("Data pengumpulan bukan daftar yang valid.");
  return submissions;
}

function persistSubmission(submission) {
  const operation = submissionWriteQueue.then(async () => {
    const submissions = await readSubmissions();
    submissions.push(submission);
    await writeFile(submissionsFile, JSON.stringify(submissions, null, 2), "utf8");
  });
  submissionWriteQueue = operation.then(() => undefined, () => undefined);
  return operation;
}

async function serveSubmission(request, response) {
  if (request.method !== "POST") {
    response.setHeader("Allow", "POST");
    return sendJson(response, 405, { error: "Metode tidak diizinkan." });
  }
  let payload;
  try {
    payload = await readJson(request);
  } catch (error) {
    return sendJson(response, 400, { error: error.message === "Request body terlalu besar." ? error.message : "Format jawaban tidak valid." });
  }
  if (!Array.isArray(payload.answers) || payload.answers.length !== submissionAnswerKey.length) {
    return sendJson(response, 400, { error: "Jawaban harus berisi semua 10 soal." });
  }
  if (!payload.answers.every((answer) => typeof answer === "string" && /^[A-D]$/.test(answer))) {
    return sendJson(response, 400, { error: "Pilihan jawaban harus berupa A, B, C, atau D." });
  }
  const nickname = typeof payload.nickname === "string"
    ? payload.nickname.replace(/[\u0000-\u001f\u007f]/g, "").replace(/\s+/g, " ").trim().slice(0, 24)
    : "";
  if (!nickname) return sendJson(response, 400, { error: "Masukkan nama samaran sebelum mengirim jawaban." });
  const correctCount = payload.answers.reduce((total, answer, index) =>
    total + (answer === submissionAnswerKey[index].answer ? 1 : 0), 0);
  const knowledgeScore = Math.round((correctCount / submissionAnswerKey.length) * 100);
  const submission = {
    id: createHash("sha256").update(`${Date.now()}-${Math.random()}`).digest("hex").slice(0, 16),
    submittedAt: new Date().toISOString(),
    nickname,
    answers: payload.answers,
    correctCount,
    questionCount: submissionAnswerKey.length,
    knowledgeScore,
    answerKey: submissionAnswerKey.map((item, index) => ({
      number: index + 1,
      key: item.answer,
      explanation: item.explanation
    }))
  };
  try {
    await persistSubmission(submission);
  } catch (error) {
    console.error("Gagal menyimpan jawaban:", error);
    return sendJson(response, 500, { error: "Jawaban tidak dapat disimpan ke server." });
  }
  return sendJson(response, 201, submission);
}

async function serveLeaderboard(request, response) {
  if (request.method !== "GET") {
    response.setHeader("Allow", "GET");
    return sendJson(response, 405, { error: "Metode tidak diizinkan." });
  }
  await submissionWriteQueue;
  let submissions;
  try {
    submissions = await readSubmissions();
  } catch (error) {
    console.error("Gagal membaca papan skor:", error);
    return sendJson(response, 500, { error: "Papan skor tidak dapat dimuat." });
  }
  const bestByNickname = new Map();
  for (const submission of submissions) {
    if (typeof submission.nickname !== "string" || !submission.nickname.trim()) continue;
    const nicknameKey = submission.nickname.trim().toLowerCase();
    const previous = bestByNickname.get(nicknameKey);
    if (!previous) {
      bestByNickname.set(nicknameKey, {
        nickname: submission.nickname,
        bestScore: submission.knowledgeScore,
        correctCount: submission.correctCount,
        attempts: 1,
        latestSubmission: submission.submittedAt
      });
      continue;
    }
    previous.attempts += 1;
    if (submission.knowledgeScore > previous.bestScore) {
      previous.nickname = submission.nickname;
      previous.bestScore = submission.knowledgeScore;
      previous.correctCount = submission.correctCount;
    }
    if (submission.submittedAt > previous.latestSubmission) {
      previous.latestSubmission = submission.submittedAt;
    }
  }
  const leaderboard = Array.from(bestByNickname.values())
    .sort((left, right) => right.bestScore - left.bestScore || right.latestSubmission.localeCompare(left.latestSubmission))
    .map(({ nickname, bestScore, correctCount, attempts }, index) => ({
      rank: index + 1,
      nickname,
      bestScore,
      correctCount,
      attempts
    }));
  return sendJson(response, 200, { leaderboard });
}

const server = createServer(async (request, response) => {
  let pathname;
  try {
    pathname = new URL(request.url, `http://${request.headers.host || "localhost"}`).pathname;
  } catch {
    return sendJson(response, 400, { error: "Alamat permintaan tidak valid." });
  }
  if (pathname === "/api/audio") return serveAudio(request, response);
  if (pathname === "/api/submissions") return serveSubmission(request, response);
  if (pathname === "/api/leaderboard") return serveLeaderboard(request, response);
  if (pathname === "/submissions.json") return sendJson(response, 404, { error: "Berkas tidak ditemukan." });
  if (request.method !== "GET" && request.method !== "HEAD") {
    response.setHeader("Allow", "GET, HEAD");
    return sendJson(response, 405, { error: "Metode tidak diizinkan." });
  }
  let requestedPath;
  try {
    requestedPath = pathname === "/" ? "/index.html" : decodeURIComponent(pathname);
  } catch {
    return sendJson(response, 400, { error: "Alamat berkas tidak valid." });
  }
  const resolvedPath = path.resolve(root, `.${requestedPath}`);
  if (!resolvedPath.startsWith(`${root}${path.sep}`) && resolvedPath !== path.join(root, "index.html")) {
    return sendJson(response, 403, { error: "Akses ditolak." });
  }
  if (resolvedPath.toLowerCase() === submissionsFile.toLowerCase()) {
    return sendJson(response, 404, { error: "Berkas tidak ditemukan." });
  }
  if (resolvedPath === audioCache || resolvedPath.startsWith(`${audioCache}${path.sep}`)) {
    return sendJson(response, 404, { error: "Berkas tidak ditemukan." });
  }
  try {
    const content = await readFile(resolvedPath);
    response.writeHead(200, {
      "Content-Type": mimeTypes[path.extname(resolvedPath)] || "application/octet-stream",
      "X-Content-Type-Options": "nosniff",
      "Referrer-Policy": "no-referrer"
    });
    if (request.method === "HEAD") return response.end();
    return response.end(content);
  } catch (error) {
    if (error.code === "ENOENT" || error.code === "EISDIR") return sendJson(response, 404, { error: "Berkas tidak ditemukan." });
    console.error("Gagal menyajikan berkas:", error);
    return sendJson(response, 500, { error: "Terjadi kesalahan saat menyajikan berkas." });
  }
});

server.listen(port, host, () => {
  console.log(`Ruang Fisika tersedia di http://${host}:${port}`);
  if (!process.env.ELEVENLABS_API_KEY || !process.env.ELEVENLABS_VOICE_ID) {
    console.warn("Audio ElevenLabs belum dikonfigurasi; aplikasi akan menawarkan suara perangkat sebagai fallback.");
  }
});
