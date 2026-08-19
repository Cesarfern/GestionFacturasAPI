import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Cliente } from '../interfaces/api-models';

@Injectable({
  providedIn: 'root'
})
export class ClienteService {
  // Dirección URL exacta de tu API de .NET en IIS Express
  private apiUrl = 'https://localhost:44380/api/clientes';

  constructor(private http: HttpClient) { }

  // GET: Traer la lista de clientes desde la API
  getClientes(): Observable<Cliente[]> {
    return this.http.get<Cliente[]>(this.apiUrl);
  }

  // POST: Mandar un nuevo cliente para que se guarde en Railway
  crearCliente(cliente: Cliente): Observable<Cliente> {
    return this.http.post<Cliente>(this.apiUrl, cliente);
  }

  actualizarCliente(id: number, cliente: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/${id}`, cliente);
  }

  eliminarCliente(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
