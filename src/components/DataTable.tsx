import { useState } from 'react';

// Definición de una columna: qué clave de T mostrar y su encabezado.
interface Columna<T> {
  clave: keyof T;
  encabezado: string;
}

// Props del componente genérico.
interface DataTableProps<T> {
  datos: T[];
  columnas: Columna<T>[];
}

/**
 * Tabla de datos genérica. Funciona con CUALQUIER tipo T
 * gracias a los genéricos, sin perder la seguridad de tipos.
 */
export function DataTable<T>({ datos, columnas }: DataTableProps<T>) {
  // Estado de edición de una fila. Usa Partial<T> porque el usuario
  // podría no haber rellenado todos los campos todavía.
  const [filaEnEdicion, setFilaEnEdicion] = useState<Partial<T> | null>(null);

  return (
    <div>
      <table border={1} cellPadding={8} style={{ borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            {columnas.map((col) => (
              <th key={String(col.clave)}>{col.encabezado}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {datos.map((fila, indice) => (
            <tr
              key={indice}
              onClick={() => setFilaEnEdicion(fila)}
              style={{ cursor: 'pointer' }}
            >
              {columnas.map((col) => (
                <td key={String(col.clave)}>{String(fila[col.clave])}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      {filaEnEdicion && (
        <p>Fila seleccionada para editar: {JSON.stringify(filaEnEdicion)}</p>
      )}
    </div>
  );
}