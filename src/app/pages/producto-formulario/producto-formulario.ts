import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ProductosService } from '../../services/productos';

@Component({
  selector: 'app-producto-formulario',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './producto-formulario.html'
})
export class ProductoFormulario {
  private servicio = inject(ProductosService);
  private ruta = inject(ActivatedRoute);
  private router = inject(Router);

  id = Number(this.ruta.snapshot.paramMap.get('id'));
  editando = this.id > 0;
  error = '';

  formulario = new FormGroup({
    nombre: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(2)]
    }),
    categoria: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required]
    }),
    precio: new FormControl(1, {
      nonNullable: true,
      validators: [Validators.required, Validators.min(0.01)]
    }),
    stock: new FormControl(0, {
      nonNullable: true,
      validators: [Validators.required, Validators.min(0)]
    })
  });

  constructor() {
    if (this.editando) {
      const producto = this.servicio.buscar(this.id);
      if (producto) this.formulario.patchValue(producto);
      else this.error = 'El producto no existe.';
    }
  }

  guardar(): void {
    this.error = '';
    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      return;
    }
    const datos = this.formulario.getRawValue();
    const nombreLimpio = datos.nombre.trim();
    if (this.servicio.existeNombre(nombreLimpio, this.editando ? this.id : undefined)) {
      this.error = 'Ya existe un producto con ese nombre.';
      return;
    }
    const datosLimpios = { ...datos, nombre: nombreLimpio };
    if (this.editando) this.servicio.actualizar(this.id, datosLimpios);
    else this.servicio.crear(datosLimpios);
    this.router.navigate(['/productos']);
  }
}