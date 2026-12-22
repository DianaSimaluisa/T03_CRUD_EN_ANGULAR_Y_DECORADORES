import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  private auth = inject(AuthService);
  private router = inject(Router);

  email = '';
  password = '';
  error = signal('');
  cargando = signal(false);

  iniciarSesion(): void {
    this.error.set('');
    this.cargando.set(true);

    this.auth.login({ email: this.email, password: this.password }).subscribe({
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
        this.error.set(err?.error?.detail ?? 'Correo o contraseña incorrectos');
      },
    });
  }
}
