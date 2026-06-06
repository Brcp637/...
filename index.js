require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { Pool } = require("pg");

const app = express();

app.use(cors());
app.use(express.json());

// conexión a PostgreSQL (Render)
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false
  }
});

// 🔍 PROBAR API
app.get("/", (req, res) => {
  res.send("API funcionando 🚀");
});

// ==============================
// OBTENER TAREAS
// ==============================
app.get("/tareas", async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT 
        t.id_tarea,
        t.titulo,
        t.descripcion,
        t.estado,
        t.fecha_creacion,
        u.nombre AS usuario
      FROM tareas t
      JOIN usuarios u ON t.id_usuario = u.id_usuario
      ORDER BY t.id_tarea DESC
    `);

    res.json({ data: result.rows });
  } catch (error) {
    res.status(500).json(error);
  }
});

// ==============================
// CREAR TAREA
// ==============================
app.post("/tareas", async (req, res) => {
  try {
    const { titulo, descripcion, estado, id_usuario } = req.body;

    await pool.query(
      `INSERT INTO tareas (titulo, descripcion, estado, id_usuario)
       VALUES ($1, $2, $3, $4)`,
      [titulo, descripcion, estado, id_usuario]
    );

    res.json({ ok: true });
  } catch (error) {
    res.status(500).json(error);
  }
});

// ==============================
// EDITAR TAREA
// ==============================
app.put("/tareas/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { titulo, descripcion, estado, id_usuario } = req.body;

    await pool.query(
      `UPDATE tareas 
       SET titulo=$1, descripcion=$2, estado=$3, id_usuario=$4
       WHERE id_tarea=$5`,
      [titulo, descripcion, estado, id_usuario, id]
    );

    res.json({ ok: true });
  } catch (error) {
    res.status(500).json(error);
  }
});

// ==============================
// ELIMINAR TAREA
// ==============================
app.delete("/tareas/:id", async (req, res) => {
  try {
    const { id } = req.params;

    await pool.query(
      `DELETE FROM tareas WHERE id_tarea=$1`,
      [id]
    );

    res.json({ ok: true });
  } catch (error) {
    res.status(500).json(error);
  }
});

// ==============================
// PUERTO
// ==============================
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Servidor corriendo en puerto", PORT);
});