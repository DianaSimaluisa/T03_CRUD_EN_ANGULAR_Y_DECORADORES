import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth';
import { PedidosService } from '../../services/pedidos';
import { Pedido } from '../../models/pedido';

@Component({
  selector: 'app-mis-pedidos',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './mis-pedidos.html',
  styleUrl: './mis-pedidos.css',
})
export class MisPedidos implements OnInit {
  private auth = inject(AuthService);
  private pedidosService = inject(PedidosService);

  pedidos = signal<Pedido[]>([]);
  cargando = signal(true);
  error = signal('');

  ngOnInit(): void {
    const usuarioId = this.auth.usuarioActual()?.id;
    if (!usuarioId) {
      this.cargando.set(false);
      this.error.set('No se encontró tu sesión de usuario.');
      return;
    }

    this.pedidosService.listarPedidos(usuarioId).subscribe({
      next: (lista) => {
        this.pedidos.set(lista);
        this.cargando.set(false);
      },
      error: (err) => {
        this.error.set(err?.error?.detail ?? 'No se pudieron cargar tus pedidos.');
        this.cargando.set(false);
      },
    });
  }
}
