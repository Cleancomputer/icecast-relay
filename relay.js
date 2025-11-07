import express from "express";
import http from "http";

const app = express();
const PORT = process.env.PORT || 3000;

// URL pública do seu Icecast (substitua se necessário)
const ICECAST_SOURCE = process.env.STREAM_URL || "http://177.136.186.4:8000/stream";

app.get("/stream", (req, res) => {
  res.set({
    "Content-Type": "audio/mpeg",
    "Cache-Control": "no-cache",
    "Connection": "keep-alive",
  });

  console.log("Novo ouvinte conectado ao relay...");

  const streamReq = http.get(ICECAST_SOURCE, (streamRes) => {
    // Propaga status e headers básicos
    res.statusCode = streamRes.statusCode || 200;
    res.setHeader("Content-Type", streamRes.headers["content-type"] || "audio/mpeg");
    streamRes.pipe(res);
  });

  streamReq.on("error", (err) => {
    console.error("Erro ao conectar ao Icecast:", err.message);
    try { res.end(); } catch(e) {}
  });

  req.on("close", () => {
    console.log("Ouvinte desconectado.");
    streamReq.destroy();
  });
});

app.get("/", (req, res) => {
  res.send("Icecast relay is running. Use /stream to listen.");
});

app.listen(PORT, () => {
  console.log(`Relay rodando na porta ${PORT}`);
});
