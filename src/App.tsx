import { DataTable } from './components/DataTable';
import { diferenciaEnDias } from './utils/fechas';

// Un tipo de ejemplo para probar la tabla genérica
interface Usuario {
  id: number;
  nombre: string;
  email: string;
}

const usuarios: Usuario[] = [
  { id: 1, nombre: "Ana García", email: "ana@mail.com" },
  { id: 2, nombre: "Luis Pérez", email: "luis@mail.com" },
  { id: 3, nombre: "Marta Ruiz", email: "marta@mail.com" },
];

// Probar la función de fechas (usa luxon)
const dias = diferenciaEnDias(new Date("2026-01-01"), new Date("2026-12-31"));

function App() {
  return (
    <div style={{ padding: 20 }}>
      <h1>Tabla de datos genérica (DataTable)</h1>
      <p>Haz clic en una fila para seleccionarla.</p>
      <DataTable<Usuario>
        datos={usuarios}
        columnas={[
          { clave: "id", encabezado: "ID" },
          { clave: "nombre", encabezado: "Nombre" },
          { clave: "email", encabezado: "Email" },
        ]}
      />
      <p>Días entre 01/01/2026 y 31/12/2026: <strong>{dias}</strong></p>
    </div>
  );
}

export default App;