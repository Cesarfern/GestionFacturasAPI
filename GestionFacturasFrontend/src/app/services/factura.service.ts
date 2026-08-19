import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Factura } from '../interfaces/api-models';

@Injectable({
  providedIn: 'root'
})
export class FacturaService {
  // Dirección URL exacta de tu endpoint de facturas en .NET
  private apiUrl = 'https://localhost:44380/api/facturas';

  constructor(private http: HttpClient) { }

  // GET: Traer todo el historial de facturas registradas
  getFacturas(): Observable<Factura[]> {
    return this.http.get<Factura[]>(this.apiUrl);
  }

  // POST: Mandar una nueva factura vinculada a un cliente hacia Railway
  crearFactura(factura: Factura): Observable<Factura> {
    return this.http.post<Factura>(this.apiUrl, factura);
  }

  actualizarFactura(id: number, factura: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/${id}`, factura);
  }

  eliminarFactura(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
