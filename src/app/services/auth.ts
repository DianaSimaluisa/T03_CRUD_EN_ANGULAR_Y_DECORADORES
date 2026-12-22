import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { environment } from '../../environments/environment';
import { RolUsuario, Usuario, UsuarioLogin, UsuarioRegistro } from '../models/usuario';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  private readonly baseUrl = environment.apiUrl;
  private readonly storageKey = 'techstore_usuario';

  usuarioActual = signal<Usuario | null>(this.leerUsuarioGuardado());

  private leerUsuarioGuardado(): Usuario | null {
    const raw = localStorage.getItem(this.storageKey);
    if (!raw) return null;
    try {
      return JSON.parse(raw) as Usuario;
    } catch {
      return null;
    }
  }

  registro(datos: UsuarioRegistro): Observable<Usuario> {
    return this.http
      .post<Usuario>(`${this.baseUrl}/auth/registro`, datos)
      .pipe(tap((u) => this.guardarSesion(u)));
  }

  login(datos: UsuarioLogin): Observable<Usuario> {
    return this.http
      .post<Usuario>(`${this.baseUrl}/auth/login`, datos)
      .pipe(tap((u) => this.guardarSesion(u)));
  }

  guardarSesion(usuario: Usuario): void {
    localStorage.setItem(this.storageKey, JSON.stringify(usuario));
    this.usuarioActual.set(usuario);
  }

  logout(): void {
    localStorage.removeItem(this.storageKey);
    this.usuarioActual.set(null);
  }

  estaAutenticado(): boolean {
    return this.usuarioActual() !== null;
  }

  esAdmin(): boolean {
    return this.usuarioActual()?.rol === 1;
  }

  esCliente(): boolean {
    return this.usuarioActual()?.rol === 2;
  }

  listarUsuarios(): Observable<Usuario[]> {
    return this.http.get<Usuario[]>(`${this.baseUrl}/usuarios`);
  }

  cambiarRol(usuarioId: number, rol: RolUsuario): Observable<Usuario> {
    return this.http.put<Usuario>(`${this.baseUrl}/usuarios/${usuarioId}/rol`, { rol });
  }

  eliminarUsuario(usuarioId: number): Observable<{ eliminado: boolean; id: number }> {
    return this.http.delete<{ eliminado: boolean; id: number }>(`${this.baseUrl}/usuarios/${usuarioId}`);
  }
}
