import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Producto } from '../../models/producto';
import { ProductosService } from '../../services/productos';
import { ProductoTarjeta } from '../../components/producto-tarjeta/producto-tarjeta';

@Component({
  selector: 'app-productos',
  standalone: true,
  imports: [FormsModule, RouterLink, ProductoTarjeta],
  templateUrl: './productos.html'
})
export class Productos {
  private servicio = inject(ProductosService);
  private router = inject(Router);
  productos: Producto[] = [];
  filtro = '';
  categoriaSeleccionada = '';

  constructor() {
    this.recargar();
  }

  recargar(): void {
    this.productos = this.servicio.listar();
  }

  get categorias(): string[] {
  return [...new Set(this.productos.map(p => p.categoria))];
  }

  ordenPrecio: 'ninguno' | 'asc' | 'desc' = 'ninguno';

  get visibles(): Producto[] {
    const texto = this.filtro.toLowerCase().trim();
    const filtrados = this.productos.filter(p => {
      const coincideNombre = p.nombre.toLowerCase().includes(texto);
      const coincideCategoria = !this.categoriaSeleccionada || p.categoria === this.categoriaSeleccionada;
      return coincideNombre && coincideCategoria;
    });

    if (this.ordenPrecio === 'asc') {
      return [...filtrados].sort((a, b) => a.precio - b.precio);
    }
    if (this.ordenPrecio === 'desc') {
      return [...filtrados].sort((a, b) => b.precio - a.precio);
    }
    return filtrados;
  }

  get valorTotal(): number {
    return this.productos.reduce((a, p) => a + p.precio * p.stock, 0);
  }
  
  get stockBajoCount(): number {
    return this.productos.filter(p => p.stock < 5).length;
  }

  irEditar(id: number): void {
    this.router.navigate(['/productos/editar', id]);
  }

  eliminar(id: number): void {
    if (!confirm('¿Eliminar este producto?')) return;
    this.servicio.eliminar(id);
    this.recargar();
  }
}