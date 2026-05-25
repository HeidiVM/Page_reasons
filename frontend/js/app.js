const API = "http://localhost:3000/api";

/* =========================
   LOGIN
========================= */

document.getElementById("loginForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  const res = await fetch(`${API}/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ email, password })
  });

  const data = await res.json();

  console.log(data);

  if (data.success) {
    alert("Login correcto");
    localStorage.setItem("rol", data.rol);

    if (data.rol === "admin") {
      window.location.href = "admin.html";
    } else {
      window.location.href = "index.html";
    }
  } else {
    alert("Credenciales incorrectas");
  }
});

/* =========================
   PROYECTOS
========================= */

const formProyecto = document.getElementById('formProyecto');

if (formProyecto) {
  formProyecto.addEventListener('submit', async (e) => {
    e.preventDefault();

    const proyecto = {
      titulo: document.getElementById('ptitulo').value,
      participantes: document.getElementById('pparticipantes').value,
      descripcion: document.getElementById('pdescripcion').value,
      objetivos: document.getElementById('pobjetivos').value,
      resultados: document.getElementById('presultados').value
    };

    await fetch(`${API}/proyectos`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(proyecto)
    });

    alert("Proyecto guardado");
    cargarProyectos();
  });
}

async function cargarProyectos() {
  const res = await fetch(`${API}/proyectos`);
  const data = await res.json();

  const lista = document.getElementById('listaProyectos');

  if (lista) {
    lista.innerHTML = data.map(p => `
      <div style="border:1px solid #aaa; margin:10px; padding:10px;">
        <h3>${p.titulo}</h3>
        <p><b>Participantes:</b> ${p.participantes}</p>
        <p>${p.descripcion}</p>
        <p><b>Objetivos:</b> ${p.objetivos}</p>
        <p><b>Resultados:</b> ${p.resultados}</p>
      </div>
    `).join('');
  }
}

/* =========================
   ARTICULOS
========================= */

const formArticulo = document.getElementById('formArticulo');

if (formArticulo) {
  formArticulo.addEventListener('submit', async (e) => {
    e.preventDefault();

    const articulo = {
      titulo: document.getElementById('atitulo').value,
      autores: document.getElementById('autores').value,
      resumen: document.getElementById('resumen').value,
      cita: document.getElementById('cita').value,
      portada: document.getElementById('portada').value
    };

    await fetch(`${API}/articulos`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(articulo)
    });

    alert("Artículo guardado");
    cargarArticulos();
  });
}

async function cargarArticulos() {
  const res = await fetch(`${API}/articulos`);
  const data = await res.json();

  const lista = document.getElementById('listaArticulos');

  if (lista) {
    lista.innerHTML = data.map(a => `
      <div style="border:1px solid #ccc; padding:10px; margin:10px;">
        <h3>${a.titulo}</h3>
        <p><b>Autores:</b> ${a.autores}</p>
        <p>${a.resumen}</p>
        <p><b>Cita:</b> ${a.cita}</p>
        <img src="${a.portada}" width="120"/>
      </div>
    `).join('');
  }
}

/* =========================
   CONTACTO
========================= */

const contactForm = document.getElementById('contactForm');

if (contactForm) {
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const contacto = {
      nombre: document.getElementById('nombre').value,
      correo: document.getElementById('correo').value,
      mensaje: document.getElementById('mensaje').value
    };

    await fetch(`${API}/contacto`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(contacto)
    });

    alert("Mensaje enviado correctamente");
    contactForm.reset();
  });
}

cargarProyectos();
cargarArticulos();