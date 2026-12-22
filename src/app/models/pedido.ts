export interface ItemCarrito {
  productoId: number;
  nombre: string;
  categoria: string;
  precio: number;
  stockDisponible: number;
  imagen?: string;
  cantidad: number;
}

export type EstadoPedido = 'PAGADO' | 'ENVIADO' | 'ENTREGADO' | 'CANCELADO' | string;

export interface PedidoItemResumen {
  producto_id: number;
  nombre: string;
  precio_unitario: number;
  cantidad: number;
  subtotal: number;
}

export interface Pedido {
  id: number;
  usuario_id: number;
  items: PedidoItemResumen[];
  total: number;
  estado: EstadoPedido;
  fecha_iso: string;
}

export interface PedidoCrearPayload {
  usuario_id: number;
  items: {
    producto_id: number;
    cantidad: number;
  }[];
}
