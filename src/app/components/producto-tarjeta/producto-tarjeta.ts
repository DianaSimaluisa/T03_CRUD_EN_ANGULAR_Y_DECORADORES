import { Component, EventEmitter, Input, Output, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Producto } from '../../models/producto';
import { AuthService } from '../../services/auth';


@Component({
  selector: 'app-producto-tarjeta',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './producto-tarjeta.html',
  styleUrl: './producto-tarjeta.css'
})
export class ProductoTarjeta {
  auth = inject(AuthService);

  @Input({ required: true }) producto!: Producto;

  @Output() editar = new EventEmitter<number>();
  @Output() eliminar = new EventEmitter<number>();

  imagenRota = false;

  get urlImagen(): string {
    const prodConImagen = this.producto as Producto & { imagen?: string };
    return !this.imagenRota && prodConImagen.imagen ? prodConImagen.imagen.trim() : '';
  }

  onErrorImagen(): void {
    this.imagenRota = true;
  }
}