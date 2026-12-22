//CRUD de productos: Create, Read, Update, Delete
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Producto, ProductoEntrada } from '../models/producto';
import { environment } from '../../environments/environment';  //Para leer la storekey del environment.ts

@Injectable({ providedIn: 'root' }) //Angular cree una única instancia compartida del servicio para toda la aplicación
export class ProductosService {
  private http = inject(HttpClient);
  private readonly apiUrl = `${environment.apiUrl}/productos`;
// GET /productos
  listar(): Observable<Producto[]> {
    return this.http.get<Producto[]>(this.apiUrl);
  }
  // GET /productos/stock-bajo
  listarStockBajo(): Observable<Producto[]> {
    return this.http.get<Producto[]>(`${this.apiUrl}/stock-bajo`);
  }

// GET /inventario/valor
  obtenerValorInventario(): Observable<{ valor_total: number }> {
    return this.http.get<{ valor_total: number }>(`${environment.apiUrl}/inventario/valor`);
  }
  // GET /productos/{id}
  buscar(id: number): Observable<Producto> {
    return this.http.get<Producto>(`${this.apiUrl}/${id}`);
  }

  // GET /productos/buscar?nombre=...
  buscarPorNombre(nombre: string): Observable<Producto[]> {
    return this.http.get<Producto[]>(`${this.apiUrl}/buscar`, {
      params: { nombre }
    });
  }

  // POST /productos
  crear(datos: ProductoEntrada): Observable<Producto> {
    return this.http.post<Producto>(this.apiUrl, datos);
  }

  // PUT /productos/{id}
  actualizar(id: number, datos: ProductoEntrada): Observable<Producto> {
    return this.http.put<Producto>(`${this.apiUrl}/${id}`, datos);
  }

  // DELETE /productos/{id}
  eliminar(id: number): Observable<{ eliminado: boolean; id: number }> {
    return this.http.delete<{ eliminado: boolean; id: number }>(`${this.apiUrl}/${id}`);
  }
}