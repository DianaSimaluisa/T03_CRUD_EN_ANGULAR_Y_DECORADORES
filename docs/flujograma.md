# Flujograma del sistema TechStore

```mermaid
flowchart TD
    A["Usuario entra a TechStore"] --> B{"¿Tiene sesión?"}
    B -- No --> C["Ve /tienda/catalogo sin Cerrar sesión"]
    C --> D{"¿Intenta comprar o ruta privada?"}
    D -- Sí --> E["Redirige a /login o pide sesión"]
    B -- Sí --> F{"Rol del usuario"}
    F -- "Cliente rol 2" --> G["Catálogo + Portada Nexora + Detalle"]
    G --> H["CarritoService persiste items y stock máx."]
    H --> I["Confirmar pedido -> POST /pedidos en FastAPI"]
    I --> J["Descuenta stock en MongoDB y guarda pedido"]
    J --> K["/tienda/mis-pedidos con estado PAGADO/ENVIADO/ENTREGADO"]
    F -- "Admin rol 1" --> L["Panel Admin: Dashboard, CRUD, Estadísticas, Pedidos, Reportes"]
    L --> M["API FastAPI <--> MongoDB inventario-mongo"]
