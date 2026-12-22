import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ProductosService } from '../../services/productos';
import { AuthService } from '../../services/auth';
import { CarritoService } from '../../services/carrito';
import { Producto } from '../../models/producto';

@Component({
  selector: 'app-producto-detalle',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './producto-detalle.html',
  styleUrl: './producto-detalle.css',
})
export class ProductoDetalle implements OnInit {
  private ruta = inject(ActivatedRoute);
  private servicio = inject(ProductosService);
  private cdr = inject(ChangeDetectorRef);
  private carrito = inject(CarritoService);
  auth = inject(AuthService);

  id = Number(this.ruta.snapshot.paramMap.get('id'));
  producto?: Producto;
  imagenRota = false;
  mensajeCarrito = '';

  get urlImagen(): string {
    const img = this.producto?.imagen?.trim();
    return !this.imagenRota && img ? img : '';
  }

  ngOnInit(): void {
    this.servicio.buscar(this.id).subscribe({
      next: (datos) => {
        this.producto = datos;
        this.cdr.detectChanges();
      },
      error: () => {
        this.producto = undefined;
        this.cdr.detectChanges();
      },
    });
  }

  agregarAlCarrito(): void {
    if (!this.producto || this.producto.stock <= 0) return;
    this.carrito.agregar(this.producto, 1);
    this.mensajeCarrito = 'Producto agregado al carrito.';
  }
}
