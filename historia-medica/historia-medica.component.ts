import { Component, OnInit } from '@angular/core';
import { HistoriaMedicaService } from '../../service/historia-medica.service';
import { HistoriaMedica } from '../../models/historia-medica.model';

@Component({
  selector: 'app-historia-medica',
  templateUrl: './historia-medica.component.html',
  styleUrls: ['./historia-medica.component.css']
})
export class HistoriaMedicaComponent implements OnInit {
  historias: HistoriaMedica[] = [];
  nuevaHistoria: HistoriaMedica = { pacienteId: 0 };

  constructor(private historiaService: HistoriaMedicaService) {}

  ngOnInit(): void {
    this.cargarHistorias();
  }

  cargarHistorias(): void {
    this.historiaService.listar().subscribe({
      next: (data) => (this.historias = data),
      error: (err) => console.error('Error al listar historias médicas', err)
    });
  }

  crear(): void {
    if (!this.nuevaHistoria.pacienteId) {
      alert('Debe seleccionar un paciente.');
      return;
    }
    this.historiaService.crear(this.nuevaHistoria).subscribe({
      next: () => {
        alert('Historia médica creada exitosamente.');
        this.nuevaHistoria = { pacienteId: 0 };
        this.cargarHistorias();
      },
      error: (err) => console.error('Error al crear historia médica', err)
    });
  }

  eliminar(id: number): void {
    if (confirm('¿Seguro que desea eliminar esta historia médica?')) {
      this.historiaService.eliminar(id).subscribe({
        next: () => this.cargarHistorias(),
        error: (err) => console.error('Error al eliminar historia médica', err)
      });
    }
  }
}
