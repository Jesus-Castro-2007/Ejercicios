export interface iPlataforma {
  onNuevaSesion(callback: () => void): void;
  reportarSesion({codigo, materia, total, comision, gananciaTutor}: {
    codigo: string; materia: string; total: number; comision: number; gananciaTutor: number;}): void;
  
    reportar({totalComisiones, codigoMayorGanancia}: {
    totalComisiones: number; codigoMayorGanancia: string;}): void;
}
