import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProductosService } from '../../services/productos';
import { Producto } from '../../models/producto';

interface ResumenCategoria {
  categoria: string;
  cantidad: number;
  valor: number;
  porcentajeValor: number;
}

@Component({
  selector: 'app-estadisticas',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './estadisticas.html',
  styleUrl: './estadisticas.css',
})
export class Estadisticas implements OnInit {
  private servicio = inject(ProductosService);
  private cdr = inject(ChangeDetectorRef);
  productos: Producto[] = [];

  ngOnInit(): void {
    this.servicio.listar().subscribe({
      next: (datos) => {
        this.productos = datos;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Error al cargar productos para estadísticas:', err);
      },
    });
  }

  get promedioPrecio(): number {
    if (this.productos.length === 0) return 0;
    const suma = this.productos.reduce((acc, p) => acc + p.precio, 0);
    return suma / this.productos.length;
  }

  get precioMaximo(): number {
    if (this.productos.length === 0) return 0;
    return Math.max(...this.productos.map((p) => p.precio));
  }

  get valorInventario(): number {
    return this.productos.reduce((acc, p) => acc + p.precio * p.stock, 0);
  }

  get productosStockBajo(): Producto[] {
    return this.productos.filter((p) => p.stock < 5);
  }

  get porCategoria(): ResumenCategoria[] {
    const mapa = new Map<string, { cantidad: number; valor: number }>();

    for (const p of this.productos) {
      const actual = mapa.get(p.categoria) ?? { cantidad: 0, valor: 0 };
      actual.cantidad += 1;
      actual.valor += p.precio * p.stock;
      mapa.set(p.categoria, actual);
    }

    const total = this.valorInventario || 1;

    return Array.from(mapa.entries())
      .map(([categoria, stats]) => ({
        categoria,
        cantidad: stats.cantidad,
        valor: stats.valor,
        porcentajeValor: Math.round((stats.valor / total) * 100),
      }))
      .sort((a, b) => b.valor - a.valor);
  }
}
