import Task from "../models/Task.js"; // Importamos el modelo Task

// Controlador para crear una nueva tarea
export const createTask = async (req, res) => {
  try {
    // Obtenemos los datos del cuerpo de la petición
    const { titulo, descripcion, fechaLimite, prioridad, estado, usuarioId } = req.body;

    // Creamos una nueva instancia del modelo Task
    const nuevaTarea = new Task({
      titulo,
      descripcion,
      fechaLimite,
      prioridad,
      estado,
      usuarioId
    });

    // Guardamos en la base de datos
    const tareaGuardada = await nuevaTarea.save();

    // Devolvemos respuesta con la tarea creada
    res.status(201).json({
      mensaje: "✅ Tarea creada correctamente",
      tarea: tareaGuardada
    });
  } catch (error) {
    console.error(error);
    res.status(400).json({
      mensaje: "❌ Error al crear la tarea",
      error: error.message
    });
  }
};

// ================================
// Obtener todas las tareas (READ)
// ================================
// GET /api/tasks (con filtros)
export const getTasks = async (req, res) => {
  try {
    const { estado, prioridad, titulo, desde, hasta } = req.query;

    let filtros = {};

    // Filtrar por estado
    if (estado) {
      filtros.estado = estado;
    }

    // Filtrar por prioridad
    if (prioridad) {
      filtros.prioridad = prioridad;
    }

    // Buscar por título (coincidencia parcial)
    if (titulo) {
      filtros.titulo = { $regex: titulo, $options: "i" }; // insensible a may/min
    }

    // Filtrar por rango de fechas
    if (desde || hasta) {
      filtros.fechaLimite = {};

      if (desde) filtros.fechaLimite.$gte = new Date(desde);
      if (hasta) filtros.fechaLimite.$lte = new Date(hasta);
    }

    const tareas = await Task.find(filtros).sort({ fechaLimite: 1 });

    res.json({
      ok: true,
      total: tareas.length,
      filtrosAplicados: filtros,
      tareas
    });

  } catch (error) {
    res.status(500).json({
      ok: false,
      mensaje: "❌ Error al obtener tareas",
      error: error.message
    });
  }
};



// ======================================
// Obtener una tarea específica por ID
// ======================================
export const getTaskById = async (req, res) => {
  try {
    // Obtenemos el id enviado por URL
    const { id } = req.params;

    // Buscamos por id dentro de MongoDB
    const tarea = await Task.findById(id);

    // Si no existe la tarea
    if (!tarea) {
      return res.status(404).json({
        mensaje: "❌ Tarea no encontrada"
      });
    }

    // Si existe, la devolvemos
    res.json({
      mensaje: "📘 Tarea encontrada",
      tarea
    });

  } catch (error) {
    console.error(error);
    res.status(400).json({
      mensaje: "❌ Error al buscar la tarea",
      error: error.message
    });
  }
};

// =====================================
// Editar una tarea existente (UPDATE)
// =====================================
export const updateTask = async (req, res) => {
  try {
    const tareaActualizada = await Task.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!tareaActualizada) return res.status(404).json({ mensaje: "❌ No se encontró la tarea que intentas editar" });
    res.json({ mensaje: "✏️ Tarea actualizada correctamente", tarea: tareaActualizada });
  } catch (error) {
    if (error.name === "ValidationError") {
      return res.status(422).json({ mensaje: "❌ Error de validación", errors: error.errors });
    }
    console.error(error);
    res.status(400).json({ mensaje: "❌ Error al actualizar la tarea", error: error.message });
  }
};


// =====================================
// Eliminar tarea (DELETE) con restricción
// =====================================
export const deleteTask = async (req, res) => {
  try {
    const { id } = req.params;

    // Buscamos la tarea primero
    const tarea = await Task.findById(id);

    if (!tarea) {
      return res.status(404).json({
        mensaje: "❌ No se encontró la tarea que intentas eliminar"
      });
    }

    // Regla: solo eliminar si está completada
    if (tarea.estado !== "completada") {
      return res.status(400).json({
        mensaje: "⚠️ Solo puedes eliminar tareas completadas"
      });
    }

    await tarea.deleteOne();

    res.json({
      mensaje: "🗑️ Tarea eliminada correctamente"
    });

  } catch (error) {
    console.error(error);
    res.status(400).json({
      mensaje: "❌ Error al eliminar la tarea",
      error: error.message
    });
  }
};

