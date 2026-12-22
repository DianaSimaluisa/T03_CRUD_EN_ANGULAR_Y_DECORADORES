/* 8. Define el componente raiz (App / <app-root>),
que se monta dentro del <body> de index.html */
import { Component, computed, inject } from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { filter, map, startWith } from 'rxjs';
import { toSignal } from '@angular/core/rxjs-interop';
import { AuthService } from './services/auth';
import { CarritoService } from './services/carrito';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  private router = inject(Router);
  auth = inject(AuthService);
  carrito = inject(CarritoService);

  private urlActual = toSignal(
    this.router.events.pipe(
      filter((evento): evento is NavigationEnd => evento instanceof NavigationEnd),
      map((evento) => evento.urlAfterRedirects),
      startWith(this.router.url)
    ),
    { initialValue: this.router.url }
  );

  esRutaPublica = computed(() => {
    const url = this.urlActual();
    return url.startsWith('/login') || url.startsWith('/registro');
  });

  cerrarSesion(): void {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}
