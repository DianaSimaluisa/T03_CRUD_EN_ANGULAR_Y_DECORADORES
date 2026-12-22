export type RolUsuario = 1 | 2; // 1 = Admin, 2 = Cliente

export interface Usuario {
  id: number;
  nombre: string;
  apellido: string;
  email: string;
  edad: number;
  rol: RolUsuario;
}

export interface UsuarioRegistro {
  nombre: string;
  apellido: string;
  email: string;
  password: string;
  edad: number;
  rol?: RolUsuario;
}

export interface UsuarioLogin {
  email: string;
  password: string;
}
