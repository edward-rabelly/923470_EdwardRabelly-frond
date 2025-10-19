import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Especializacion } from '../models/especializacion.model';
import { BackendService } from 'src/app/services/backend.service';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class EspecializacionService {
  private apiUrl = environment.apiUrl;

  constructor(private backendService: BackendService) {}

  listar(): Observable<Especializacion[]> {
    return this.backendService.get<Especializacion[]>(`${this.apiUrl}/especializacion/listar`);
  }

  obtenerPorId(id: number): Observable<Especializacion> {
    return this.backendService.get<Especializacion>(`${this.apiUrl}/especializacion/${id}`);
  }

  crear(especializacion: Especializacion): Observable<Especializacion> {
    return this.backendService.post<Especializacion>(`${this.apiUrl}/especializacion/crear`, especializacion);
  }

  actualizar(especializacion: Especializacion): Observable<Especializacion> {
    return this.backendService.put<Especializacion>(`${this.apiUrl}/especializacion/actualizar`, especializacion);
  }

  eliminar(id: number): Observable<void> {
    return this.backendService.delete<void>(`${this.apiUrl}/especializacion/eliminar/${id}`);
  }
}
