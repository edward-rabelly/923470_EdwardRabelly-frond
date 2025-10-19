import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MedicamentoService } from '../../services/medicamento.service';
import { Medicamento } from '../../models/medicamento.model';

@Component({
  selector: 'app-medicamento',
  templateUrl: './medicamento.component.html',
  styleUrls: ['./medicamento.component.css']
})
export class MedicamentoComponent implements OnInit {

  medicamentos: Medicamento[] = [];
  form: FormGroup;
  mostrarModal = false;
  editando = false;
  medicamentoSeleccionado: Medicamento | null = null;

  constructor(
    private fb: FormBuilder,
    private medicamentoService: MedicamentoService
  ) {
    this.form = this.fb.group({
      id: [null],
      nombre: ['', Validators.required],
      descripcion: [''],
      presentacion: [''],
      fecha_compra: ['', Validators.required],
      fecha_vence: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.listar();
  }

  listar(): void {
    this.medicamentoService.listar().subscribe({
      next: (data) => this.medicamentos = data,
      error: (err) => console.error('Error al listar medicamentos:', err)
    });
  }

  abrirModal(medicamento?: Medicamento): void {
    this.mostrarModal = true;
    if (medicamento) {
      this.editando = true;
      this.medicamentoSeleccionado = medicamento;
      this.form.patchValue(medicamento);
    } else {
      this.editando = false;
      this.form.reset();
    }
  }

  guardar(): void {
    if (this.form.invalid) return;

    const medicamento = this.form.value;

    if (this.editando && this.medicamentoSeleccionado) {
      this.medicamentoService.actualizar(medicamento).subscribe({
        next: () => {
          this.listar();
          this.cerrarModal();
        },
        error: (err) => console.error('Error al actualizar:', err)
      });
    } else {
      this.medicamentoService.crear(medicamento).subscribe({
        next: () => {
          this.listar();
          this.cerrarModal();
        },
        error: (err) => console.error('Error al crear:', err)
      });
    }
  }

  eliminar(id: number): void {
    if (confirm('¿Seguro que deseas eliminar este medicamento?')) {
      this.medicamentoService.eliminar(id).subscribe({
        next: () => this.listar(),
        error: (err) => console.error('Error al eliminar:', err)
      });
    }
  }

  cerrarModal(): void {
    this.mostrarModal = false;
    this.form.reset();
  }
}
