// Un modelo describe la forma o propiedades de cada producto. También el tipo de datos que se envía al crear un producto (sin id).
export interface Producto {
  id: number;
  nombre: string;
  categoria: string;
  precio: number;
  stock: number;
}

// Al crear no se envía id: lo genera el servicio.
export type ProductoEntrada = Omit<Producto, 'id'>;