import { Injectable } from '@angular/core';
import { BackendService } from 'src/app/services/backend.service';
import { environment } from 'src/environments/environment';
import { Paciente } from '../models/paciente';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PacienteService {
  private apiUrl = environment.apiUrl;
  private endpoint = 'pacientes'; // Asegúrate que coincida con tu backend

  constructor(private backendService: BackendService) {}

  listarPacientes(): Observable<Paciente[]> {
    return this.backendService.get(this.apiUrl, this.endpoint, '');
  }

  obtenerPorId(id: number): Observable<Paciente> {
    return this.backendService.get(this.apiUrl, this.endpoint, `${id}`);
  }

  crearPaciente(paciente: Paciente): Observable<Paciente> {
    return this.backendService.post(this.apiUrl, this.endpoint, '', paciente);
  }

  actualizarPaciente(id: number, paciente: Paciente): Observable<Paciente> {
    return this.backendService.put(this.apiUrl, this.endpoint, `${id}`, paciente);
  }

  eliminarPaciente(id: number): Observable<void> {
    return this.backendService.delete(this.apiUrl, this.endpoint, `${id}`);
  }
}
