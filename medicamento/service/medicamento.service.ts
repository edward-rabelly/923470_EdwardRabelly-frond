import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Medicamento } from '../models/medicamento.model';
import { BackendService } from 'src/app/services/backend.service';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class MedicamentoService {
  private apiUrl = environment.apiUrl;
  private endpoint = 'medicamento';

  constructor(private backendService: BackendService) {}

  listar(): Observable<Medicamento[]> {
    return this.backendService.get(this.apiUrl, this.endpoint, 'listar');
  }

  obtenerPorId(id: number): Observable<Medicamento> {
    return this.backendService.get(this.apiUrl, this.endpoint, `${id}`);
  }

  crear(medicamento: Medicamento): Observable<Medicamento> {
    return this.backendService.post(this.apiUrl, this.endpoint, 'crear', medicamento);
  }

  actualizar(medicamento: Medicamento): Observable<Medicamento> {
    return this.backendService.put(this.apiUrl, this.endpoint, 'actualizar', medicamento);
  }

  eliminar(id: number): Observable<void> {
    return this.backendService.delete(this.apiUrl, this.endpoint, `eliminar/${id}`);
  }
}
