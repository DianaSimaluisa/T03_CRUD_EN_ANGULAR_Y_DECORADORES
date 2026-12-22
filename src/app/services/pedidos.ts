import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Pedido, PedidoCrearPayload } from '../models/pedido';

@Injectable({ providedIn: 'root' })
export class PedidosService {
  private http = inject(HttpClient);
  private readonly baseUrl = environment.apiUrl;

  crearPedido(payload: PedidoCrearPayload): Observable<Pedido> {
    return this.http.post<Pedido>(`${this.baseUrl}/pedidos`, payload);
  }

  listarPedidos(usuarioId?: number): Observable<Pedido[]> {
    let params = new HttpParams();
    if (usuarioId !== undefined) {
      params = params.set('usuario_id', String(usuarioId));
    }
    return this.http.get<Pedido[]>(`${this.baseUrl}/pedidos`, { params });
  }

  actualizarEstado(pedidoId: number, estado: string): Observable<Pedido> {
    return this.http.put<Pedido>(`${this.baseUrl}/pedidos/${pedidoId}/estado`, {
      estado,
    });
  }
}
