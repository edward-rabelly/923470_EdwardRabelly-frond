import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Receta } from '../models/receta.model';
import { BackendService } from 'src/app/services/backend.service';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class RecetaService {
  private apiUrl = environment.apiUrl;
  private endpoint = 'receta';

  constructor(private backendService: BackendService) {}

  listar(): Observable<Receta[]> {
    return this.backendService.get(this.apiUrl, this.endpoint, 'listar');
  }

  obtenerPorId(id: number): Observable<Receta> {
    return this.backendService.get(this.apiUrl, this.endpoint, `${id}`);
  }

  crear(receta: Receta): Observable<Receta> {
    return this.backendService.post(this.apiUrl, this.endpoint, 'crear', receta);
  }

  actualizar(receta: Receta): Observable<Receta> {
    return this.backendService.put(this.apiUrl, this.endpoint, 'actualizar', receta);
  }

  eliminar(id: number): Observable<void> {
    return this.backendService.delete(this.apiUrl, this.endpoint, `eliminar/${id}`);
  }
}
