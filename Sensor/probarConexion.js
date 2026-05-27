// probarConexion.js
// Prueba: conectar a MongoDB Atlas e insertar un documento

import "dotenv/config";
console.log("URI cargada:", process.env.MONGODB_URI ? "Sí" : "No");

import dns from "dns";

// Fuerza DNS públicos para que el SRV de Atlas funcione
dns.setServers(["8.8.8.8", "8.8.4.4"]);

import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;
const dbName = "SensorDB";
const collectionName = "Lecturas";

if (!uri) {
  console.error("❌ Falta MONGODB_URI en el archivo .env");
  process.exit(1);
}

async function main() {
  const client = new MongoClient(uri);

  try {
    await client.connect();
    console.log("✅ Conectado a MongoDB Atlas");

    const db = client.db(dbName);
    const col = db.collection(collectionName);

    const doc = {
      idSensor: "SV-TEST-01",
      nivel_vibracion: "alto",
      fecha: "2026-03-22",
      hora: "14:30",
      latitud: 21.8853,
      longitud: -102.2916,
      estado_alerta: "encendida",
      valor: 85.7,
      createdAt: new Date()
    };

    const r = await col.insertOne(doc);
    console.log("✅ Documento insertado correctamente");
    console.log("🆔 _id:", r.insertedId);

  } catch (err) {
    console.error("❌ Error:", err.message);
  } finally {
    await client.close();
    console.log("🔌 Conexión cerrada");
  }
}

main();