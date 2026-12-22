import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth';
import { CarritoService } from '../../services/carrito';
import { PedidosService } from '../../services/pedidos';

@Component({
  selector: 'app-carrito',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './carrito.html',
  styleUrl: './carrito.css',
})
export class Carrito {
  carrito = inject(CarritoService);
  private auth = inject(AuthService);
  private pedidosService = inject(PedidosService);
  private router = inject(Router);

  enviando = signal(false);
  error = signal('');
  totalCarrito(): number {
    return this.carrito
      .items()
      .reduce((acc, item) => acc + item.precio * item.cantidad, 0);
  }

  sumar(productoId: number, actual: number, maxStock: number): void {
    if (actual < maxStock) {
      this.carrito.cambiarCantidad(productoId, actual + 1);
    }
  }

  restar(productoId: number, actual: number): void {
    this.carrito.cambiarCantidad(productoId, actual - 1);
  }

  confirmarPedido(): void {
    const items = this.carrito.items();
    const usuario = this.auth.usuarioActual();

    if (items.length === 0 || this.enviando()) return;

    if (!usuario?.id) {
      this.error.set('Debes iniciar sesión para confirmar el pedido.');
      return;
    }

    this.enviando.set(true);
    this.error.set('');

    this.pedidosService
      .crearPedido({
        usuario_id: usuario.id,
        items: items.map((item) => ({
          producto_id: item.productoId,
          cantidad: item.cantidad,
        })),
      })
      .subscribe({
        next: () => {
          this.carrito.limpiar();
          this.enviando.set(false);
          this.router.navigate(['/tienda/mis-pedidos']);
        },
        error: (err) => {
          this.enviando.set(false);
          this.error.set(
            err?.error?.detail ?? 'No se pudo confirmar el pedido. Revisa el stock.'
          );
        },
      });
  }
}
