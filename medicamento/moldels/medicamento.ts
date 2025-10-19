export interface Medicamento {
  id?: number;
  nombre: string;
  descripcion?: string;
  presentacion?: string;
  fechaCompra: string;      // formato ISO 'YYYY-MM-DD'
  fechaVence: string;
  fechaCreacionRegistro?: string;
  fechaModificacionRegistro?: string;
}
