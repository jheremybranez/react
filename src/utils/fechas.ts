import { DateTime } from 'luxon';

/**
 * Calcula la diferencia en días entre dos fechas.
 * Usa la librería externa luxon.
 * Tipos estrictos: recibe dos Date y devuelve un number.
 *
 * @param fechaInicio - fecha de inicio
 * @param fechaFin - fecha de fin
 * @returns número de días de diferencia
 */
export function diferenciaEnDias(fechaInicio: Date, fechaFin: Date): number {
  const inicio = DateTime.fromJSDate(fechaInicio);
  const fin = DateTime.fromJSDate(fechaFin);
  const diferencia = fin.diff(inicio, 'days');
  return Math.round(diferencia.days);
}