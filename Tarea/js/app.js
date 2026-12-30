import curso, { estudiantes } from "./datos.js";
import reporte from "./calculos.js";

const nuevo = { ...estudiantes[0], nombre: "Ana María" };
const todos = [...estudiantes, nuevo];

console.log(`Curso: ${curso}`);

const lista = document.querySelector("#reportes");
const encabezado = document.createElement("li");
encabezado.textContent = `Curso: ${curso}`;
lista.append(encabezado);

todos.forEach((estudiante) => {
  const resultado = reporte(estudiante);

  console.log(resultado);

  const item = document.createElement("li");
  item.textContent = resultado;
  lista.append(item);
});