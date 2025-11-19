
import mongoose from "mongoose";

const TaskSchema = new mongoose.Schema({
  // Título: texto obligatorio que describe la tarea
  titulo: {
    type: String,
    required: [true, "El título es obligatorio"],
    trim: true // elimina espacios en los extremos
  },

  // Descripción: texto opcional con más detalles
  descripcion: {
    type: String,
    default: ""
  },

   // Estado: control del flujo (pendiente/completada)
  estado: {
    type: String,
    enum: ["pendiente", "completada"], // solo estos valores permitidos
    default: "pendiente"
  },

   // Fecha límite opcional para la tarea
  fechaLimite: {
    type: Date,
    default: null
  },
 // Prioridad opcional: categorización de la tarea
  prioridad: {
    type: String,
    enum: ["baja", "normal", "alta"],
    default: "normal"
  },

 // Prioridad opcional: categorización de la tarea
  usuarioId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    default: null
  }
},
{
  timestamps: true // crea createdAt y updatedAt automáticamente
});

// Exportamos el modelo para usarlo en controladores y rutas
export default mongoose.model("Task", TaskSchema);