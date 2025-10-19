export interface Receta {
  id?: number;
  citaId: number;
  medicamentoId: number;
  dosis: string;
  indicaciones?: string;
  fechaCreacionRegistro?: string; // opcional, se genera automáticamente
}
