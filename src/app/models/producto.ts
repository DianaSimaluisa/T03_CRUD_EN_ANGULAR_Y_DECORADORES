// Un modelo describe la forma o propiedades de cada producto.
// También el tipo de datos que se envía al crear un producto (sin id).
// El models se usa para hacer el molde o ficha técnica de un producto
export interface Producto {
  id: number;
  nombre: string;
  categoria: string;
  precio: number;
  stock: number;
  imagen?: string
  descripcion?: string;

}

// Al crear no se envía id: lo genera el servicio.
export type ProductoEntrada = Omit<Producto, 'id'>;