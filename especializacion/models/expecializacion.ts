export interface Especializacion {
  id?: number;
  nombre: string;
  descripcion?: string;        // Es opcional porque en la BD puede ser NULL
  codigo_especializacion: string;
}
