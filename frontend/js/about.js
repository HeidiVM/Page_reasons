const datos = {
  1: {
    nombre: "Israel Naranjo Chiriboga",
    info: `Docente universitario en la carrera de Ingeniería Industrial en la Universidad Técnica de Ambato (UTA).
    Magíster en Gestión de Operaciones por la UTA y estudiante del Doctorado en la Universitat Politècnica de València.
    Director del Grupo de Investigación REASONS.
    Su investigación se centra en la toma de decisiones sostenibles en entornos productivos.`
  }
};

// Generar automáticamente miembros 2-12
for (let i = 2; i <= 12; i++) {
  datos[i] = {
    nombre: "Miembro " + i,
    info: "Investigador del grupo REASONS enfocado en sostenibilidad, optimización de procesos y desarrollo tecnológico."
  };
}

function mostrarInfo(id) {
  document.getElementById("modal").style.display = "block";
  document.getElementById("nombre").innerText = datos[id].nombre;
  document.getElementById("info").innerText = datos[id].info;
}

function cerrarModal() {
  document.getElementById("modal").style.display = "none";
}