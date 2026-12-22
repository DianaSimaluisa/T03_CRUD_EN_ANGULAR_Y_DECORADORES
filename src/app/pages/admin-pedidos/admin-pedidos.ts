import { Component, OnInit, inject, signal } from '@angular/core';
import { PedidosService } from '../../services/pedidos';
import { Pedido } from '../../models/pedido';

@Component({
  selector: 'app-admin-pedidos',
  standalone: true,
  template: `
    <section class="admin-pedidos">
      <h2>Gestión de pedidos</h2>

      @if (cargando()) {
        <p>Cargando pedidos...</p>
      } @else if (error()) {
        <p class="alerta">{{ error() }}</p>
      } @else if (pedidos().length === 0) {
        <p>No hay pedidos registrados.</p>
      } @else {
        @for (pedido of pedidos(); track pedido.id) {
          <article class="tarjeta">
            <div class="fila">
              <strong>Pedido #{{ pedido.id }}</strong>
              <span>Usuario #{{ pedido.usuario_id }}</span>
              <strong>Total: \${{ pedido.total }}</strong>
            </div>
            <p>Fecha: {{ pedido.fecha_iso }}</p>
            <ul>
              @for (item of pedido.items; track item.producto_id) {
                <li>{{ item.nombre }} × {{ item.cantidad }} (\${{ item.subtotal }})</li>
              }
            </ul>
            <label>
              Estado:
              <select
                [value]="pedido.estado"
                (change)="cambiarEstado(pedido.id, $any($event.target).value)"
              >
                <option value="PAGADO">PAGADO</option>
                <option value="ENVIADO">ENVIADO</option>
                <option value="ENTREGADO">ENTREGADO</option>
                <option value="CANCELADO">CANCELADO</option>
              </select>
            </label>
          </article>
        }
      }
    </section>
  `,
  styles: [`
    .admin-pedidos { display: flex; flex-direction: column; gap: 14px; }
    .tarjeta {
      background: var(--bg-surface);
      border: 1px solid var(--border-subtle);
      border-radius: var(--radius-card);
      padding: 18px 20px;
      box-shadow: 0 8px 22px rgba(24, 20, 37, 0.05);
    }
    .fila { display: flex; justify-content: space-between; align-items: center; gap: 12px; flex-wrap: wrap; }
    .alerta {
      background: #fef3f2;
      border: 1px solid #fecdca;
      color: #b42318;
      font-weight: 700;
      padding: 10px 14px;
      border-radius: 12px;
    }
    select {
      background: var(--bg-page);
      color: var(--ink-primary);
      border: 1.5px solid var(--border-subtle);
      border-radius: var(--radius-pill);
      padding: 6px 14px;
      font-weight: 700;
      cursor: pointer;
    }
    select:focus {
      outline: none;
      border-color: var(--lavender-accent);
    }
  `]
})
export class AdminPedidos implements OnInit {
  private pedidosService = inject(PedidosService);

  pedidos = signal<Pedido[]>([]);
  cargando = signal(true);
  error = signal('');

  ngOnInit(): void {
    this.cargar();
  }

  cargar(): void {
    this.cargando.set(true);
    this.pedidosService.listarPedidos().subscribe({
      next: (lista) => {
        this.pedidos.set(lista);
        this.cargando.set(false);
      },
      error: (err) => {
        this.error.set(err?.error?.detail ?? 'No se pudieron cargar los pedidos.');
        this.cargando.set(false);
      },
    });
  }

  cambiarEstado(pedidoId: number, estado: string): void {
    this.pedidosService.actualizarEstado(pedidoId, estado).subscribe({
      next: (actualizado) => {
        this.pedidos.set(
          this.pedidos().map((p) => (p.id === pedidoId ? actualizado : p))
        );
      },
      error: (err) => {
        this.error.set(err?.error?.detail ?? 'No se pudo actualizar el estado.');
      },
    });
  }
}
