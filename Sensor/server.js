// server.js
import dns from "dns";
dns.setServers(["8.8.8.8", "8.8.4.4"]); // Evita fallas SRV por DNS local (127.0.0.1)

import express from "express";
import { MongoClient } from "mongodb";
import "dotenv/config";

const app = express();
const PORT = process.env.PORT || 3000;

const uri = process.env.MONGODB_URI;
const dbName = "sensores";
const colName = "Lecturas";

if (!uri) {
  throw new Error("Falta MONGODB_URI en .env");
}

const client = new MongoClient(uri);
let col;

// Middlewares
app.use(express.json());
app.use(express.static("public"));

async function init() {
  await client.connect();
  col = client.db(dbName).collection(colName);
  console.log("✅ MongoDB listo:", dbName, colName);

  app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 Servidor corriendo en puerto ${PORT}`);
});
}

app.post("/api/lecturas", async (req, res) => {
  try {
    const {
      idSensor,
      nivel_vibracion,
      fecha,
      hora,
      latitud,
      longitud,
      estado_alerta,
      valor
    } = req.body;

    // Validaciones
    if (!idSensor || typeof idSensor !== "string") {
      return res.status(400).json({ ok: false, msg: "idSensor es obligatorio." });
    }

    if (!nivel_vibracion || typeof nivel_vibracion !== "string") {
      return res.status(400).json({ ok: false, msg: "nivel_vibracion es obligatorio." });
    }

    if (!fecha || typeof fecha !== "string") {
      return res.status(400).json({ ok: false, msg: "fecha es obligatoria." });
    }

    if (!hora || typeof hora !== "string") {
      return res.status(400).json({ ok: false, msg: "hora es obligatoria." });
    }

    if (!estado_alerta || typeof estado_alerta !== "string") {
      return res.status(400).json({ ok: false, msg: "estado_alerta es obligatorio." });
    }

    const lat = Number(latitud);
    const lon = Number(longitud);
    const val = Number(valor);

    if (Number.isNaN(lat) || Number.isNaN(lon) || Number.isNaN(val)) {
      return res.status(400).json({
        ok: false,
        msg: "latitud, longitud y valor deben ser numéricos."
      });
    }

    const doc = {
      idSensor,
      nivel_vibracion,
      fecha,
      hora,
      latitud: lat,
      longitud: lon,
      estado_alerta,
      valor: val,
      createdAt: new Date()
    };

    const r = await col.insertOne(doc);

    res.status(201).json({
      ok: true,
      msg: "Lectura guardada correctamente",
      insertedId: r.insertedId
    });

  } catch (e) {
    res.status(500).json({ ok: false, msg: e.message });
  }
});

init().catch((e) => {
  console.error("❌ No se pudo iniciar:", e.message);
  process.exit(1);
});