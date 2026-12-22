import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface ProductoTop {
  nombre: string;
  unidades: number;
}

export interface ReporteDashboard {
  total_usuarios: number;
  total_clientes: number;
  total_admins: number;
  total_pedidos: number;
  ingresos_totales: number;
  producto_mas_vendido: ProductoTop | null;
  top_productos_vendidos: ProductoTop[];
}

@Injectable({ providedIn: 'root' })
export class ReportesService {
  private http = inject(HttpClient);
  private readonly baseUrl = environment.apiUrl;

  obtenerDashboard(): Observable<ReporteDashboard> {
    return this.http.get<ReporteDashboard>(`${this.baseUrl}/reportes/dashboard`);
  }
}
