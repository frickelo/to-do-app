import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import taskRoutes from "./routes/taskRoutes.js"; // <-- ruta correcta si este archivo está en backend/

dotenv.config();

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Rutas
app.use("/api/tasks", taskRoutes);

// Ruta raíz opcional
app.get("/", (req, res) => res.json({ ok: true, mensaje: "API ToDo corriendo" }));

// Conexión a MongoDB y arranque del servidor
const MONGO_URL = process.env.MONGO_URL || "mongodb://127.0.0.1:27017/tarea";
const PORT = process.env.PORT || 8000;

mongoose.connect(MONGO_URL)
  .then(() => {
    console.log("✅ Conectado a MongoDB");
    app.listen(PORT, () => console.log(`🚀 Servidor corriendo en puerto ${PORT}`));
  })
  .catch(err => {
    console.error("❌ Error en conexión a MongoDB:", err.message);
    process.exit(1);
  });
