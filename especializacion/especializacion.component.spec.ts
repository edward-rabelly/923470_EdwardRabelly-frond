import { Component, OnInit } from '@angular/core';
import { EspecializacionService } from '../../services/especializacion.service';
import { Especializacion } from '../../models/especializacion.model';

@Component({
  selector: 'app-especializacion',
  templateUrl: './especializacion.component.html',
  styleUrls: ['./especializacion.component.css']
})
export class EspecializacionComponent implements OnInit {
  especializaciones: Especializacion[] = [];
  nuevaEspecializacion: Especializacion = { nombre: '', descripcion: '', codigo_especializacion: '' };
  editando: boolean = false;
  especializacionSeleccionada: Especializacion | null = null;

  constructor(private especializacionService: EspecializacionService) {}

  ngOnInit(): void {
    this.cargarEspecializaciones();
  }

  cargarEspecializaciones(): void {
    this.especializacionService.listar().subscribe({
      next: (data) => this.especializaciones = data,
      error: (err) => console.error('Error al cargar especializaciones:', err)
    });
  }

  guardar(): void {
    if (this.editando && this.especializacionSeleccionada) {
      this.especializacionService.actualizar(this.especializacionSeleccionada).subscribe({
        next: () => {
          this.cancelarEdicion();
          this.cargarEspecializaciones();
        },
        error: (err) => console.error('Error al actualizar:', err)
      });
    } else {
      this.especializacionService.crear(this.nuevaEspecializacion).subscribe({
        next: () => {
          this.nuevaEspecializacion = { nombre: '', descripcion: '', codigo_especializacion: '' };
          this.cargarEspecializaciones();
        },
        error: (err) => console.error('Error al crear:', err)
      });
    }
  }

  editar(especializacion: Especializacion): void {
    this.editando = true;
    this.especializacionSeleccionada = { ...especializacion };
  }

  cancelarEdicion(): void {
    this.editando = false;
    this.especializacionSeleccionada = null;
  }

  eliminar(id: number): void {
    if (confirm('¿Seguro que deseas eliminar esta especialización?')) {
      this.especializacionService.eliminar(id).subscribe({
        next: () => this.cargarEspecializaciones(),
        error: (err) => console.error('Error al eliminar:', err)
      });
    }
  }
}
