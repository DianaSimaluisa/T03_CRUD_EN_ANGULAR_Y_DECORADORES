//5. Este archivo contiene la configuración del entorno de desarrollo para la aplicación Angular.
// Configuración usada durante ng serve.
export const environment = {
 production: false,
  //Clave usada para guardar los productos en el localStorage del navegador, ya no es necesario porque ahora se guardan en el backend.
 storageKey: 'p1_inventario_productos',
 apiUrl: 'http://127.0.0.1:8000' //Donde corre el FastAPI (backend) que sirve los productos
};
