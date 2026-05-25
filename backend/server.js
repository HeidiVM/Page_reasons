const express = require('express');
const cors = require('cors');
const db = require('./db');

const app = express();
app.use(cors());
app.use(express.json());

/* LOGIN */
app.post('/api/login', async (req, res) => {
  console.log('Llamando al login');
  const { email, password } = req.body;

  const result = await db.query(
    'SELECT * FROM usuarios WHERE email=$1 AND password=$2',
    [email, password]
  );

  if (result.rows.length > 0) {
    const user = result.rows[0];
    res.json({ success: true, rol: user.rol });
  } else {
    res.json({ success: false });
  }
});

/* CREAR PROYECTO */
app.post('/api/proyectos', async (req, res) => {
  const { titulo, participantes, descripcion, objetivos, resultados } = req.body;

  await db.query(
    `INSERT INTO proyectos 
    (titulo, participantes, descripcion, objetivos, resultados)
    VALUES ($1,$2,$3,$4,$5)`,
    [titulo, participantes, descripcion, objetivos, resultados]
  );

  res.json({ message: 'Proyecto guardado' });
});

/* LISTAR PROYECTOS */
app.get('/api/proyectos', async (req, res) => {
  try {
    const result = await db.query('SELECT * FROM proyectos ORDER BY id DESC');
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener proyectos' });
  }
});


/* =========================
   ARTICULOS CIENTÍFICOS
========================= */

app.post('/api/articulos', async (req, res) => {
  const { titulo, autores, resumen, cita, portada } = req.body;

  await db.query(
    `INSERT INTO articulos (titulo, autores, resumen, cita, portada)
     VALUES ($1,$2,$3,$4,$5)`,
    [titulo, autores, resumen, cita, portada]
  );

  res.json({ message: 'Artículo guardado' });
});

app.get('/api/articulos', async (req, res) => {
  try {
    const result = await db.query('SELECT * FROM articulos ORDER BY id DESC');
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener artículos' });
  }
});

/* =========================
   CONTACTO
========================= */

app.post('/api/contacto', async (req, res) => {
  const { nombre, correo, mensaje } = req.body;

  await db.query(
    `INSERT INTO contactos (nombre, correo, mensaje)
     VALUES ($1,$2,$3)`,
    [nombre, correo, mensaje]
  );

  res.json({ message: 'Mensaje enviado' });
});

app.listen(3000, () => {
  console.log('Servidor en http://localhost:3000');
});