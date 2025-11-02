import pool from "../config/db.js";

export const obtenerUsuarios = async (req, res) => {
  const [rows] = await pool.query("SELECT * FROM usuarios");
  res.json(rows);
};

export const crearUsuario = async (req, res) => {
  const { nombre, correo } = req.body;
  await pool.query("INSERT INTO usuarios (nombre, correo) VALUES (?, ?)", [
    nombre,
    correo,
  ]);
  res.json({ message: "Usuario creado" });
};

export const actualizarUsuario = async (req, res) => {
  const { id } = req.params;
  const { nombre, correo } = req.body;
  await pool.query(
    "UPDATE usuarios SET nombre = ?, correo = ? WHERE id = ?",
    [nombre, correo, id]
  );
  res.json({ message: "Usuario actualizado" });
};

export const eliminarUsuario = async (req, res) => {
  const { id } = req.params;
  await pool.query("DELETE FROM usuarios WHERE id = ?", [id]);
  res.json({ message: "Usuario eliminado" });
};