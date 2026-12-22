import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ProductosService } from '../../services/productos';

@Component({
  selector: 'app-producto-formulario',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './producto-formulario.html',
  styleUrl: './producto-formulario.css'
})
export class ProductoFormulario implements OnInit {
  private servicio = inject(ProductosService);
  private ruta = inject(ActivatedRoute);
  private router = inject(Router);
  private cdr = inject(ChangeDetectorRef);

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
    }),
    imagen: new FormControl('', {
      nonNullable: true
    }),
    descripcion: new FormControl('', {
      nonNullable: true
    })
  });

  ngOnInit(): void {
    if (this.editando) {
      this.servicio.buscar(this.id).subscribe({
        next: (producto) => {
          this.formulario.patchValue({
            nombre: producto.nombre,
            categoria: producto.categoria,
            precio: producto.precio,
            stock: producto.stock,
            imagen: producto.imagen ?? '',
            descripcion: producto.descripcion ?? ''
          });
          this.cdr.detectChanges();
        },
        error: () => {
          this.error = 'El producto no existe.';
          this.cdr.detectChanges();
        }
      });
    }
  }

  guardar(): void {
    this.error = '';
    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      return;
    }

    const datos = this.formulario.getRawValue();
    const nombreLimpio = datos.nombre.trim().toLowerCase();
    const imagenLimpia = datos.imagen.trim();
    const descripcionLimpia = datos.descripcion.trim();

    const datosLimpios = {
      nombre: datos.nombre.trim(),
      categoria: datos.categoria.trim(),
      precio: datos.precio,
      stock: datos.stock,
      imagen: imagenLimpia ? imagenLimpia : undefined,
      descripcion: descripcionLimpia ? descripcionLimpia : undefined
    };

    this.servicio.listar().subscribe({
      next: (productos) => {
        const duplicado = productos.some(
          (p) =>
            p.nombre.trim().toLowerCase() === nombreLimpio &&
            (!this.editando || p.id !== this.id)
        );

        if (duplicado) {
          this.error = 'Ya existe un producto con ese nombre.';
          this.cdr.detectChanges();
          return;
        }

        const peticion$ = this.editando
          ? this.servicio.actualizar(this.id, datosLimpios)
          : this.servicio.crear(datosLimpios);

        peticion$.subscribe({
          next: () => {
            this.router.navigate(['/admin/productos']);
          },
          error: (err) => {
            this.error = 'No se pudo guardar el producto.';
            this.cdr.detectChanges();
            console.error('Error al guardar producto:', err);
          }
        });
      },
      error: (err) => {
        this.error = 'No se pudo validar el nombre del producto.';
        this.cdr.detectChanges();
        console.error('Error al consultar productos:', err);
      }
    });
  }
}
