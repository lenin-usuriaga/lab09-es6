import estudiantes, { curso } from "./datos.js";
import reporte from "./calculos.js";

const nuevo = { ...estudiantes[0], nombre: "Ana María" };
const todos = [...estudiantes, nuevo];

document.querySelector("h1").textContent = `Curso: ${curso}`;
console.log(`Curso: ${curso}`);

const lista = document.querySelector("#reportes");
todos.forEach(estudiante => {
  const linea = reporte(estudiante);
  console.log(linea);
  lista.innerHTML += `<li>${linea}</li>`;
});