//CRUD de productos: Create, Read, Update, Delete
import { Injectable } from '@angular/core';
import { Producto, ProductoEntrada } from '../models/producto';
import { environment } from '../../environments/environment';  //Para leer la storekey del environment.ts

@Injectable({ providedIn: 'root' }) //Angular cree una única instancia compartida del servicio para toda la aplicación
export class ProductosService {
  private readonly clave = environment.storageKey; //Guarda en una propiedad privada la storeKey del environment.ts

  private iniciales: Producto[] = [
    { id: 1, nombre: 'Laptop', categoria: 'Computadoras', precio: 750, stock: 10 },
    { id: 2, nombre: 'Mouse', categoria: 'Perifericos', precio: 18, stock: 3 },
    { id: 3, nombre: 'Teclado', categoria: 'Perifericos', precio: 30, stock: 15 },
    { id: 4, nombre: 'Monitor', categoria: 'Computadoras', precio: 190, stock: 4 },
    { id: 5, nombre: 'Router', categoria: 'Redes', precio: 65, stock: 8 },
    { id: 6, nombre: 'Desktop', categoria: 'Computadoras', precio: 620, stock: 6 },
    { id: 7, nombre: 'Webcam', categoria: 'Perifericos', precio: 45, stock: 2 },
    { id: 8, nombre: 'Switch', categoria: 'Redes', precio: 55, stock: 7 },
    { id: 9, nombre: 'Tablet', categoria: 'Computadoras', precio: 310, stock: 5 },
    { id: 10, nombre: 'Audifonos', categoria: 'Perifericos', precio: 35, stock: 12 },
    { id: 11, nombre: 'Access Point', categoria: 'Redes', precio: 85, stock: 3 },
    { id: 12, nombre: 'All in One', categoria: 'Computadoras', precio: 890, stock: 4 },
    { id: 13, nombre: 'Mousepad', categoria: 'Perifericos', precio: 12, stock: 20 },
    { id: 14, nombre: 'Cable UTP', categoria: 'Redes', precio: 15, stock: 25 },
    { id: 15, nombre: 'Mini PC', categoria: 'Computadoras', precio: 480, stock: 6 }
  ];

  constructor() {
    if (localStorage.getItem(this.clave) === null) {
      this.guardar(this.iniciales);
    }
  }

  private guardar(productos: Producto[]): void {
    localStorage.setItem(this.clave, JSON.stringify(productos)); //JSON.stringify convierte el arreglo de objetos Producto[] en texto JSON
  }
//METODOS CRUD
  listar(): Producto[] {
    const texto = localStorage.getItem(this.clave);
    return texto ? (JSON.parse(texto) as Producto[]) : []; //JSON.parse convierte el texto JSON en un arreglo de objetos Producto[]
  }

  buscar(id: number): Producto | undefined {
    return this.listar().find(p => p.id === id);
  }

  existeNombre(nombre: string, excluirId?: number): boolean {
    const limpio = nombre.trim().toLowerCase();
    return this.listar().some(
      p => p.nombre.trim().toLowerCase() === limpio && p.id !== excluirId
    );
  }
  
  crear(datos: ProductoEntrada): Producto {
    const productos = this.listar();
    const id = Math.max(0, ...productos.map(p => p.id)) + 1;
    const nuevo: Producto = { id, ...datos };
    productos.push(nuevo);
    this.guardar(productos);
    return nuevo;
  }

  actualizar(id: number, datos: ProductoEntrada): boolean {
    const productos = this.listar();
    const posicion = productos.findIndex(p => p.id === id);
    if (posicion === -1) return false;
    productos[posicion] = { id, ...datos };
    this.guardar(productos);
    return true;
  }

  eliminar(id: number): boolean {
    const productos = this.listar();
    const restantes = productos.filter(p => p.id !== id);
    if (restantes.length === productos.length) return false;
    this.guardar(restantes);
    return true;
  }
}