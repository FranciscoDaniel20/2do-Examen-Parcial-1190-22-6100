// Cargar estudiantes guardados
window.onload = function() {
  mostrarEstudiantes();
};

document.getElementById("formEstudiante").addEventListener("submit", function(e) {
  e.preventDefault();

  let estudiante = {
    carne: document.getElementById("carne").value,
    nombre: document.getElementById("nombre").value,
    apellidos: document.getElementById("apellidos").value,
    email: document.getElementById("email").value,
    telefono: document.getElementById("telefono").value,
    facultad: document.getElementById("facultad").value
  };

  let estudiantes = JSON.parse(localStorage.getItem("estudiantes")) || [];
  estudiantes.push(estudiante);
  localStorage.setItem("estudiantes", JSON.stringify(estudiantes));

  document.getElementById("mensaje").textContent = "✅ Estudiante guardado localmente.";
  document.getElementById("mensaje").style.color = "green";

  document.getElementById("formEstudiante").reset();
  mostrarEstudiantes();
});

function mostrarEstudiantes() {
  let estudiantes = JSON.parse(localStorage.getItem("estudiantes")) || [];
  let tabla = document.getElementById("tablaEstudiantes");

  tabla.innerHTML = `
    <tr>
      <th>Carné</th>
      <th>Nombre</th>
      <th>Apellidos</th>
      <th>Email</th>
      <th>Teléfono</th>
      <th>Facultad</th>
    </tr>
  `;

  estudiantes.forEach(est => {
    let fila = `
      <tr>
        <td>${est.carne}</td>
        <td>${est.nombre}</td>
        <td>${est.apellidos}</td>
        <td>${est.email}</td>
        <td>${est.telefono}</td>
        <td>${est.facultad}</td>
      </tr>
    `;
    tabla.innerHTML += fila;
  });
}

// Exportar a PDF con jsPDF
function exportarPDF() {
  let estudiantes = JSON.parse(localStorage.getItem("estudiantes")) || [];
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();

  doc.setFontSize(16);
  doc.text("Universidad Mariano Gálvez", 20, 20);
  doc.setFontSize(12);
  doc.text("Lista de Estudiantes", 20, 30);

  let y = 40;
  estudiantes.forEach((est, i) => {
    doc.text(`${i+1}. ${est.carne} - ${est.nombre} ${est.apellidos} - ${est.facultad}`, 20, y);
    y += 10;
  });

  doc.save("estudiantes.pdf");
}