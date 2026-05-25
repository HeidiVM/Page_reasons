const API = "http://localhost:3000/api";

// 🔹 Cargar proyectos
async function cargarProyectos() {
  const res = await fetch(`${API}/proyectos`);
  const data = await res.json();

  const contenedor = document.getElementById("proyectos");

  data.forEach(p => {
    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
      <span class="tipo">PROYECTO</span>
      <h3>${p.titulo}</h3>
      <p><strong>Participantes:</strong> ${p.participantes}</p>
      <p>${p.descripcion}</p>
      <p><strong>Objetivos:</strong> ${p.objetivos}</p>
      <p><strong>Resultados:</strong> ${p.resultados}</p>
    `;

    contenedor.appendChild(card);
  });
}

// 🔹 Cargar artículos
async function cargarArticulos() {
  const res = await fetch(`${API}/articulos`);
  const data = await res.json();

  const contenedor = document.getElementById("articulos");

  data.forEach(a => {
    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
      <span class="tipo">ARTÍCULO</span>
      <h3>${a.titulo}</h3>
      <p><strong>Autores:</strong> ${a.autores}</p>
      <p>${a.resumen}</p>
      <p><strong>Cita:</strong> ${a.cita}</p>
    `;

    if (a.portada) {
      const img = document.createElement("img");
      img.src = a.portada;
      img.style.width = "100%";
      img.style.borderRadius = "10px";
      card.prepend(img);
    }

    contenedor.appendChild(card);
  });
}

// 🔥 Ejecutar todo
cargarProyectos();
cargarArticulos();