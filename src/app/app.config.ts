/*6. En este archivo vamos a configurar el cliente HTTP de Angular para que pueda 
comunicarse con FastAPI. Para ello, necesitamos importar provideHttpClient 
desde @angular/common/http y agregarlo dentro del arreglo providers en appConfig.
*/
import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
// 1. Importamos provideHttpClient desde @angular/common/http
import { provideHttpClient } from '@angular/common/http';

import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  // 2. Lo agregamos dentro del arreglo providers, separado por coma
  providers: [
    provideRouter(routes),
    provideHttpClient()
    /*
    registra el cliente HTTP de Angular para que tu servicio pueda hacer
    peticiones a FastAPI (GET, POST, PUT, DELETE).
    */
  ]
};
/*Primero se activa el cliente HTTP de Angular para que pueda comunicarse con FastAPI 
mediaante el ProductosService. */