import { Routes } from '@angular/router';
import { ClientesComponent } from './components/clientes/clientes.component';
import { FacturasComponent } from './components/facturas/facturas.component';

export const routes: Routes = [
  // Si el usuario entra a la página raíz, lo mandamos directo a clientes
  { path: '', redirectTo: 'clientes', pathMatch: 'full' },

  // Definimos nuestras pantallas lógicas
  { path: 'clientes', component: ClientesComponent },
  { path: 'facturas', component: FacturasComponent },

  // Ruta comodín: por si escriben cualquier otra cosa, los regresa a clientes
  { path: '**', redirectTo: 'clientes' }
];
