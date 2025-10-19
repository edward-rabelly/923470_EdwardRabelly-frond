import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Especializacion } from '../models/especializacion.model';
import { EspecializacionService } from '../services/especializacion.service';

@Component({
  selector: 'app-especializacion',
  templateUrl: './especializacion.component.html',
  styleUrls: ['./especializacion.component.css']
})
export class EspecializacionComponent implements OnInit {
  especializaciones: Especializacion[] = [];
  form: FormGroup;
  editando: boolean = false;

  constructor(
    private fb: FormBuilder,
    private especializacionService: EspecializacionService
  ) {}

  ngOnInit(): void {
    this.crearFormulario();
    this.cargarEspecializaciones();
  }

  crearFormulario() {
    this.form = this.fb.group({
      id: [''],
      nombre: ['', Validators.required],
      descripcion: [''],
      codigo_especializacion: ['', Validators.required]
    });
  }

  cargarEspecializaciones() {
    this.especializacionService.listar().subscribe(data => {
      this.especializaciones = data;
    });
  }

  guardar() {
    if (this.form.invalid) return;

    const esp: Especializacion = this.form.value;

    if (this.editando) {
      this.especializacionService.actualizar(esp).subscribe(() => {
        this.cargarEspecializaciones();
        this.form.reset();
        this.editando = false;
      });
    } else {
      this.especializacionService.crear(esp).subscribe(() => {
        this.cargarEspecializaciones();
        this.form.reset();
      });
    }
  }

  editar(esp: Especializacion) {
    this.form.patchValue(esp);
    this.editando = true;
  }

  eliminar(id: number) {
    if (!confirm('¿Desea eliminar esta especialización?')) return;
    this.especializacionService.eliminar(id).subscribe(() => {
      this.cargarEspecializaciones();
    });
  }

  cancelar() {
    this.form.reset();
    this.editando = false;
  }
}
