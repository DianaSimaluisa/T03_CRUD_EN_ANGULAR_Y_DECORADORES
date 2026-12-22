import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Producto } from '../../models/producto';
import { ProductosService } from '../../services/productos';
import { ProductoTarjeta } from '../../components/producto-tarjeta/producto-tarjeta';
import { AuthService } from '../../services/auth';
import { PortadaTienda } from '../../components/portada-tienda/portada-tienda';

@Component({
  selector: 'app-productos',
  standalone: true,
  imports: [FormsModule, RouterLink, ProductoTarjeta, PortadaTienda],
  templateUrl: './productos.html',
  styleUrl: './productos.css'
})
export class Productos implements OnInit {
  private servicio = inject(ProductosService);
  private router = inject(Router);
  private cdr = inject(ChangeDetectorRef);
  auth = inject(AuthService);

  productos: Producto[] = [];
  filtro = '';
  categoriaSeleccionada = '';
  ordenPrecio: 'ninguno' | 'asc' | 'desc' = 'ninguno';

  ngOnInit(): void {
    this.recargar();
  }

  recargar(): void {
    this.servicio.listar().subscribe({
      next: (datos) => {
        this.productos = datos;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Error al cargar productos:', err);
      }
    });
  }

  desplazarACatalogo(): void {
    document.getElementById('catalogo-grid')?.scrollIntoView({ behavior: 'smooth' });
  }

  get categorias(): string[] {
    return [...new Set(this.productos.map(p => p.categoria))];
  }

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
    this.router.navigate(['/admin/productos/editar', id]);
  }

  eliminar(id: number): void {
    if (!confirm('¿Eliminar este producto?')) return;
    this.servicio.eliminar(id).subscribe({
      next: () => {
        this.recargar();
      },
      error: (err) => {
        console.error('Error al eliminar producto:', err);
      }
    });
  }
}
