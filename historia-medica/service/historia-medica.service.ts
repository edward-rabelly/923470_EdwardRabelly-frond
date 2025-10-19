import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HistoriaMedica } from '../models/historia-medica.model';
import { BackendService } from 'src/app/services/backend.service';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class HistoriaMedicaService {
  private apiUrl = environment.apiUrl;
  private endpoint = 'historia-medica'; // debe coincidir con tu endpoint backend

  constructor(private backendService: BackendService) {}

  listar(): Observable<HistoriaMedica[]> {
    return this.backendService.get(this.apiUrl, this.endpoint, 'listar');
  }

  obtenerPorId(id: number): Observable<HistoriaMedica> {
    return this.backendService.get(this.apiUrl, this.endpoint, `${id}`);
  }

  crear(historia: HistoriaMedica): Observable<HistoriaMedica> {
    return this.backendService.post(this.apiUrl, this.endpoint, 'crear', historia);
  }

  actualizar(historia: HistoriaMedica): Observable<HistoriaMedica> {
    return this.backendService.put(this.apiUrl, this.endpoint, 'actualizar', historia);
  }

  eliminar(id: number): Observable<void> {
    return this.backendService.delete(this.apiUrl, this.endpoint, `eliminar/${id}`);
  }
}
