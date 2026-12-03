import reporte from "./calculos.js";
import { curso, estudiantes } from "./datos.js";

const nuevo = { ...estudiantes[0], nombre: "Ana María" };
const todos = [...estudiantes, nuevo];

const app = () => {
  console.log(`Curso: ${curso}`);
  todos.forEach((estudiante) => console.log(reporte(estudiante)));
};

app();