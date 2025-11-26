const express = require("express");
const app = express();
app.use(express.json());

let ultimoMensaje = "Sin mensajes aún";

// Recibir mensaje desde Internet (POST)
app.post("/mensaje", (req, res) => {
  ultimoMensaje = req.body.texto || "Mensaje vacío";
  res.json({ ok: true, recibido: ultimoMensaje });
});

// Mandar mensaje al ESP32 (GET)
app.get("/mensaje", (req, res) => {
  res.json({ mensaje: ultimoMensaje });
});

// Render usa process.env.PORT automáticamente
app.listen(process.env.PORT || 3000, () => {
  console.log("API corriendo...");
});
