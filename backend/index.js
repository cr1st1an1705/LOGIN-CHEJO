const express = require("express");
const cors = require("cors");
const sql = require("mssql");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

const cfg = {
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  server: process.env.DB_SERVER,
  database: process.env.DB_NAME,
  options: { trustServerCertificate: true }
};

async function pool() {
  return sql.connect(cfg);
}

// POST /auth/iniciar  -> login distinto
app.post("/auth/iniciar", async (req, res) => {
  try {
    const { usuario, clave } = req.body;
    const p = await pool();
    const q = await p.request()
      .input("usuario", sql.VarChar, usuario)
      .input("clave", sql.VarChar, clave)
      .query(`
        SELECT id FROM dbo.usuarios
        WHERE (nombre_usuario=@usuario OR correo=@usuario)
          AND contrasena=@clave
      `);
    if (q.recordset.length) return res.json({ ok: true, mensaje: "Acceso concedido" });
    return res.status(401).json({ ok: false, mensaje: "Credenciales no válidas" });
  } catch (e) {
    console.error("ERROR_LOGIN:", e);
    return res.status(500).json({ ok: false, mensaje: "Fallo interno" });
  }
});

// POST /usuarios/crear  -> registro sin género
app.post("/usuarios/crear", async (req, res) => {
  try {
    const {
      nombre, nombre_usuario, apellido, correo,
      contrasena, dpi, fecha_nacimiento
    } = req.body;

    const p = await pool();
    await p.request()
      .input("nombre", sql.VarChar, nombre)
      .input("nombre_usuario", sql.VarChar, nombre_usuario)
      .input("apellido", sql.VarChar, apellido)
      .input("correo", sql.VarChar, correo)
      .input("contrasena", sql.VarChar, contrasena)
      .input("dpi", sql.VarChar, dpi)
      .input("fecha_nacimiento", sql.Date, fecha_nacimiento)
      .query(`
        INSERT INTO dbo.usuarios
          (nombre, nombre_usuario, apellido, correo, contrasena, dpi, fecha_nacimiento)
        VALUES
          (@nombre, @nombre_usuario, @apellido, @correo, @contrasena, @dpi, @fecha_nacimiento)
      `);

    return res.status(201).json({ ok: true, mensaje: "Usuario creado" });
  } catch (e) {
    console.error("ERROR_REGISTRO:", e);
    if (e.number === 2627) {
      return res.status(400).json({ ok: false, mensaje: "Usuario o correo ya existen" });
    }
    return res.status(500).json({ ok: false, mensaje: "Fallo interno" });
  }
});

const PORT = process.env.PORT || 4010;
app.listen(PORT, () => console.log(`API Sergio en http://localhost:${PORT}`));
