import { Component, OnInit } from '@angular/core';
import { RecetaService } from '../../services/receta.service';
import { Receta } from '../../models/receta.model';

@Component({
  selector: 'app-receta',
  templateUrl: './receta.component.html',
  styleUrls: ['./receta.component.scss']
})
export class RecetaComponent implements OnInit {
  recetas: Receta[] = [];

  constructor(private recetaService: RecetaService) {}

  ngOnInit(): void {
    this.cargarRecetas();
  }

  cargarRecetas(): void {
    this.recetaService.listar().subscribe({
      next: (data) => this.recetas = data,
      error: (err) => console.error('Error cargando recetas', err)
    });
  }
}
