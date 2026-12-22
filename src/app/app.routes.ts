/* 7. Se conecta cada componente de página de Angular a una ruta */
import { Routes } from '@angular/router';
import { adminGuard, authGuard } from './guards/rol.guard';
import { Login } from './pages/login/login';
import { Registro } from './pages/registro/registro';

import { Inicio } from './pages/inicio/inicio';
import { Productos } from './pages/productos/productos';
import { ProductoFormulario } from './pages/producto-formulario/producto-formulario';
import { ProductoDetalle } from './pages/producto-detalle/producto-detalle';
import { Estadisticas } from './pages/estadisticas/estadisticas';
import { Carrito } from './pages/carrito/carrito';
import { MisPedidos } from './pages/mis-pedidos/mis-pedidos';
import { AdminPedidos } from './pages/admin-pedidos/admin-pedidos';
import { AdminReportes } from './pages/admin-reportes/admin-reportes';

export const routes: Routes = [
  { path: '', redirectTo: 'tienda', pathMatch: 'full' },

  { path: 'login', component: Login },
  { path: 'registro', component: Registro },

  {
    path: 'tienda',
    children: [
      { path: '', redirectTo: 'catalogo', pathMatch: 'full' },
      { path: 'catalogo', component: Productos },
      { path: 'producto/:id', component: ProductoDetalle },
      { path: 'carrito', canActivate: [authGuard], component: Carrito },
      { path: 'mis-pedidos', canActivate: [authGuard], component: MisPedidos },
    ],
  },

  {
    path: 'admin',
    canActivate: [authGuard, adminGuard],
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: Inicio },
      { path: 'productos', component: Productos },
      { path: 'productos/nuevo', component: ProductoFormulario },
      { path: 'productos/editar/:id', component: ProductoFormulario },
      { path: 'productos/:id', component: ProductoDetalle },
      { path: 'estadisticas', component: Estadisticas },
      { path: 'pedidos', component: AdminPedidos },
      { path: 'reportes', component: AdminReportes },

    ],
  },

  { path: 'productos', redirectTo: 'admin/productos', pathMatch: 'full' },
  { path: 'estadisticas', redirectTo: 'admin/estadisticas', pathMatch: 'full' },

  { path: '**', redirectTo: 'tienda' },
];
