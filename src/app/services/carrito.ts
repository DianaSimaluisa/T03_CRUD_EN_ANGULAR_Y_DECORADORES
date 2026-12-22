import { Injectable, computed, effect, inject, signal } from '@angular/core';
import { Producto } from '../models/producto';
import { ItemCarrito } from '../models/pedido';
import { AuthService } from './auth';

@Injectable({ providedIn: 'root' })
export class CarritoService {
  private auth = inject(AuthService);

  private itemsSignal = signal<ItemCarrito[]>([]);

  items = this.itemsSignal.asReadonly();

  totalCantidad = computed(() =>
    this.itemsSignal().reduce((acum, item) => acum + item.cantidad, 0)
  );

  subtotal = computed(() =>
    this.itemsSignal().reduce((acum, item) => acum + item.precio * item.cantidad, 0)
  );

  private ultimaClave = '';

  constructor() {
    effect(() => {
      const clave = this.obtenerClaveUsuario();

      if (clave !== this.ultimaClave) {
        this.ultimaClave = clave;
        this.itemsSignal.set(this.leerStorage(clave));
        return;
      }

      localStorage.setItem(clave, JSON.stringify(this.itemsSignal()));
    });
  }

  private obtenerClaveUsuario(): string {
    const usuario = this.auth.usuarioActual();
    if (!usuario) return 'techstore_carrito_invitado';
    const identificador = usuario.id ?? usuario.email ?? 'usuario';
    return `techstore_carrito_${identificador}`;
  }

  private leerStorage(clave: string): ItemCarrito[] {
    try {
      const raw = localStorage.getItem(clave);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? (parsed as ItemCarrito[]) : [];
    } catch {
      return [];
    }
  }

  agregar(producto: Producto, cantidad = 1): void {
    if (producto.stock <= 0 || cantidad <= 0) return;

    const actual = [...this.itemsSignal()];
    const indice = actual.findIndex((item) => item.productoId === producto.id);

    if (indice >= 0) {
      const nuevaCantidad = Math.min(actual[indice].cantidad + cantidad, producto.stock);
      actual[indice] = {
        ...actual[indice],
        cantidad: nuevaCantidad,
        stockDisponible: producto.stock,
      };
    } else {
      actual.push({
        productoId: producto.id,
        nombre: producto.nombre,
        categoria: producto.categoria,
        precio: producto.precio,
        stockDisponible: producto.stock,
        imagen: producto.imagen,
        cantidad: Math.min(cantidad, producto.stock),
      });
    }

    this.itemsSignal.set(actual);
  }

  cambiarCantidad(productoId: number, cantidad: number): void {
    if (cantidad <= 0) {
      this.quitar(productoId);
      return;
    }

    const actualizado = this.itemsSignal().map((item) =>
      item.productoId === productoId
        ? { ...item, cantidad: Math.min(cantidad, item.stockDisponible) }
        : item
    );

    this.itemsSignal.set(actualizado);
  }

  quitar(productoId: number): void {
    this.itemsSignal.set(
      this.itemsSignal().filter((item) => item.productoId !== productoId)
    );
  }

  limpiar(): void {
    this.itemsSignal.set([]);
  }
}
