import { Routes } from '@angular/router';
import { InscripcionesComponent } from './vistas/inscripciones/inscripciones.component';
import { CajaComponent } from './vistas/caja/caja.component';
import { SociosComponent } from './vistas/socios/socios.component';

export const routes: Routes = [
    { path: 'inscripciones', component: InscripcionesComponent },
    { path: 'caja', component: CajaComponent },
    { path: 'socios', component: SociosComponent },
    // Ruta por defecto que redirige a inscripciones
    { path: '', redirectTo: '/inscripciones', pathMatch: 'full' }
];
