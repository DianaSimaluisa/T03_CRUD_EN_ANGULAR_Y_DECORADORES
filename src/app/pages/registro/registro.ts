import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-registro',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './registro.html',
  styleUrl: './registro.css',
})
export class Registro {
  private auth = inject(AuthService);
  private router = inject(Router);

  nombre = '';
  apellido = '';
  email = '';
  edad = 18;
  password = '';
  error = signal('');
  cargando = signal(false);

  registrar(): void {
    this.error.set('');
    this.cargando.set(true);

    this.auth
      .registro({
        nombre: this.nombre,
        apellido: this.apellido,
        email: this.email,
        edad: Number(this.edad),
        password: this.password,
        rol: 2, // Por defecto Cliente
      })
      .subscribe({
        next: (usuario) => {
          this.cargando.set(false);
          if (usuario.rol === 1) {
            this.router.navigate(['/admin']);
          } else {
            this.router.navigate(['/tienda']);
          }
        },
        error: (err) => {
          this.cargando.set(false);
          this.error.set(err?.error?.detail ?? 'No se pudo completar el registro');
        },
      });
  }
}
